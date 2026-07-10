const ECHELON_LABELS = { platoon: "Platoon", company: "Company", battalion: "Battalion", brigade: "Brigade" };
const ALL_ECHELONS = ["platoon", "company", "battalion", "brigade"];
const ONE_LEVEL_UP = { platoon: "company", company: "battalion", battalion: "brigade", brigade: "division" };
const TWO_LEVELS_UP = { platoon: "battalion", company: "brigade", battalion: "division", brigade: "corps" };
const SUBORDINATE_PLURAL = {
  platoon: "squads and fire teams",
  company: "platoons",
  battalion: "companies",
  brigade: "battalions"
};
const SUBORDINATE_LEADER = {
  platoon: "squad leader",
  company: "platoon leader",
  battalion: "company commander",
  brigade: "battalion commander"
};

// Master list of doctrinal OPORD sections. `echelons` gates which organizational
// levels include the section; numbering (1./a./(1)) is regenerated per echelon
// after filtering so paragraphs stay sequential regardless of what's included.
const OPORD_MASTER_SECTIONS = [
  { depth: 0, echelons: ALL_ECHELONS, title: "Situation",
    body: (label) => `Operational environment and factors impacting the ${label} operation.` },
  { depth: 1, echelons: ["company", "battalion", "brigade"], title: "Area of Interest",
    body: "Describe the area of interest and its impact on the mission." },
  { depth: 1, echelons: ALL_ECHELONS, title: "Assigned Area",
    body: "Describe the assigned area of operations, including key boundaries and control measures." },
  { depth: 2, echelons: ALL_ECHELONS, title: "Terrain",
    body: (label, level) => level === "platoon"
      ? "Key terrain, observation/fields of fire, cover/concealment, obstacles, and avenues of approach (OAKOC) as briefed to squads."
      : "Describe terrain effects on friendly and enemy operations using OAKOC." },
  { depth: 2, echelons: ALL_ECHELONS, title: "Weather",
    body: "Describe weather impacts on visibility, mobility, and sustainment operations." },
  { depth: 1, echelons: ALL_ECHELONS, title: "Enemy Forces",
    body: (label, level) => level === "platoon"
      ? "Known or templated enemy composition, disposition, strength, and most likely/most dangerous course of action facing the platoon."
      : "Composition, disposition, strength, and probable courses of action." },
  { depth: 1, echelons: ALL_ECHELONS, title: "Friendly Forces",
    body: (label, level) => `Mission and intent of the ${ONE_LEVEL_UP[level]} headquarters, and locations/tasks of adjacent and supporting units.` },
  { depth: 2, echelons: ["battalion", "brigade"], title: "Higher Headquarters Two Levels Up",
    body: (label, level) => `Mission and intent of the ${TWO_LEVELS_UP[level]} headquarters, two echelons above.` },
  { depth: 2, echelons: ALL_ECHELONS, title: "Higher Headquarters One Level Up",
    body: (label, level) => `Mission, intent, and concept of the ${ONE_LEVEL_UP[level]} headquarters, one echelon above.` },
  { depth: 2, echelons: ALL_ECHELONS, title: "Missions of Adjacent Units",
    body: "Missions of adjacent and supporting units with significant impact on this operation." },
  { depth: 1, echelons: ["battalion", "brigade"], title: "Interagency, Intergovernmental, and Nongovernmental Organizations",
    body: "Organizations with a significant role in the assigned area and coordination requirements." },
  { depth: 1, echelons: ["company", "battalion", "brigade"], title: "Civil Considerations",
    body: "Critical civil considerations (ASCOPE) impacting operations in the area." },
  { depth: 1, echelons: ["battalion", "brigade"], title: "Assumptions",
    body: "Planning assumptions used for this order." },
  { depth: 0, echelons: ALL_ECHELONS, title: "Mission",
    body: (label) => `${label} mission statement: who, what (task), when, where, and why (purpose).` },
  { depth: 0, echelons: ALL_ECHELONS, title: "Execution",
    body: "How the commander intends to accomplish the mission from start to end state." },
  { depth: 1, echelons: ALL_ECHELONS, title: "Commander's Intent",
    body: "Expanded purpose, key tasks, and end state." },
  { depth: 1, echelons: ALL_ECHELONS, title: "Concept of Operations",
    body: "Sequence of actions and phasing to achieve the end state." },
  { depth: 2, echelons: ALL_ECHELONS, title: "Scheme of Maneuver",
    body: (label, level) => `Employment of ${SUBORDINATE_PLURAL[level]} and the purpose of each element's actions.` },
  { depth: 2, echelons: ["battalion", "brigade"], title: "Scheme of Intelligence",
    body: "How intelligence collection and analysis supports operations by priority." },
  { depth: 2, echelons: ["company", "battalion", "brigade"], title: "Scheme of Information Collection",
    body: "Reconnaissance and surveillance support, named areas of interest, and collection objectives." },
  { depth: 2, echelons: ALL_ECHELONS, title: "Scheme of Fires",
    body: (label, level) => level === "platoon"
      ? "Organic and supporting indirect fire priorities (mortars, close air support requests) and triggers."
      : "Fires priorities, allocation, and restrictions across the operation." },
  { depth: 2, echelons: ["company", "battalion", "brigade"], title: "Scheme of Protection",
    body: "Protection priorities by unit or area and critical protection measures." },
  { depth: 2, echelons: ["battalion", "brigade"], title: "Scheme of Engineering",
    body: "Mobility, countermobility, survivability, and geospatial engineer support." },
  { depth: 2, echelons: ["brigade"], title: "Scheme of Air and Missile Defense",
    body: "Air and missile defense priorities, coverage, and control measures." },
  { depth: 1, echelons: ALL_ECHELONS, title: "Tasks to Subordinate Units",
    body: (label, level) => `Task each ${SUBORDINATE_PLURAL[level]} with who, what, when, where, and why.` },
  { depth: 1, echelons: ALL_ECHELONS, title: "Coordinating Instructions",
    body: "Instructions that apply to two or more subordinate units." },
  { depth: 2, echelons: ALL_ECHELONS, title: "Operational Timeline",
    body: "Effective time and key event timings (rehearsals, inspections, movement, LD time)." },
  { depth: 2, echelons: ALL_ECHELONS, title: "Commander's Critical Information Requirements",
    body: "CCIR to include PIR and FFIR." },
  { depth: 2, echelons: ["battalion", "brigade"], title: "Essential Elements of Friendly Information",
    body: "EEFI requirements to protect from enemy collection." },
  { depth: 2, echelons: ["company", "battalion", "brigade"], title: "Fire Support Coordination Measures",
    body: "Critical FSCMs and controls." },
  { depth: 2, echelons: ["battalion", "brigade"], title: "Airspace Coordinating Measures",
    body: "Critical ACMs and controls." },
  { depth: 2, echelons: ALL_ECHELONS, title: "Rules of Engagement",
    body: "ROE (or RUF for domestic operations)." },
  { depth: 2, echelons: ALL_ECHELONS, title: "Risk Reduction Control Measures",
    body: "Mission-specific risk controls and fratricide prevention." },
  { depth: 2, echelons: ["battalion", "brigade"], title: "Personnel Recovery Coordination Measures",
    body: "Recovery guidance and special coordination measures." },
  { depth: 2, echelons: ["brigade"], title: "Themes and Messages",
    body: "Themes/messages to emphasize and to avoid in support of information operations." },
  { depth: 2, echelons: ALL_ECHELONS, title: "Other Coordinating Instructions",
    body: "Additional instructions applicable to multiple units." },
  { depth: 0, echelons: ALL_ECHELONS, title: "Sustainment",
    body: "Scheme of sustainment and priorities by unit/area." },
  { depth: 1, echelons: ALL_ECHELONS, title: "Logistics",
    body: (label, level) => level === "platoon"
      ? "Ammunition, water, and resupply triggers/locations; casualty and equipment evacuation."
      : "Classes of supply, distribution, maintenance, and movement support." },
  { depth: 1, echelons: ["company", "battalion", "brigade"], title: "Personnel",
    body: "Personnel services support and unit-strength maintenance." },
  { depth: 1, echelons: ALL_ECHELONS, title: "Health Service Support",
    body: (label, level) => level === "platoon"
      ? "Casualty evacuation plan, combat lifesaver coverage, and 9-line medevac procedures."
      : "Treatment, evacuation, and medical logistics support." },
  { depth: 1, echelons: ["brigade"], title: "Financial Management",
    body: "Funding responsibilities, contracting authority, and unique financial procedures." },
  { depth: 0, echelons: ALL_ECHELONS, title: "Command and Signal",
    body: "Command relationships and the communications concept supporting the operation." },
  { depth: 1, echelons: ALL_ECHELONS, title: "Command",
    body: (label, level) => `Commander's location during the operation and succession of command down to ${SUBORDINATE_LEADER[level]}.` },
  { depth: 1, echelons: ["company", "battalion", "brigade"], title: "Command Posts",
    body: "Command post locations, functions, and control responsibilities." },
  { depth: 1, echelons: ALL_ECHELONS, title: "Signal",
    body: (label, level) => level === "platoon"
      ? "Platoon net frequency, call signs, challenge and password, and lost-comms plan."
      : "PACE communications plan and critical signal guidance." }
];

function labelForDepth(depth, counters) {
  if (depth === 0) {
    return `${counters[0]}.`;
  }
  if (depth === 1) {
    return `${toAlphabet(counters[1])}.`;
  }
  return `(${counters[2]})`;
}

function buildEchelonTemplate(level) {
  const label = ECHELON_LABELS[level];
  const counters = [0, 0, 0];
  const sections = [];

  OPORD_MASTER_SECTIONS.forEach((section) => {
    if (!section.echelons.includes(level)) {
      return;
    }
    counters[section.depth] += 1;
    for (let d = section.depth + 1; d < counters.length; d += 1) {
      counters[d] = 0;
    }
    const prefix = labelForDepth(section.depth, counters);
    const body = typeof section.body === "function" ? section.body(label, level) : section.body;
    sections.push({ title: `${prefix} ${section.title}`, body });
  });

  return sections;
}

const templatesByLevel = {
  platoon: buildEchelonTemplate("platoon"),
  company: buildEchelonTemplate("company"),
  battalion: buildEchelonTemplate("battalion"),
  brigade: buildEchelonTemplate("brigade")
};

const sectionsContainer = document.getElementById("sectionsContainer");
const orgLevelSelect = document.getElementById("orgLevel");
const loadTemplateBtn = document.getElementById("loadTemplateBtn");
const sectionTemplate = document.getElementById("sectionTemplate");
const saveDraftBtn = document.getElementById("saveDraftBtn");
const loadDraftBtn = document.getElementById("loadDraftBtn");
const clearAutosaveBtn = document.getElementById("clearAutosaveBtn");
const exportPdfBtn = document.getElementById("exportPdfBtn");
const exportDocxBtn = document.getElementById("exportDocxBtn");
const expandAllBtn = document.getElementById("expandAllBtn");
const collapseAllBtn = document.getElementById("collapseAllBtn");
const jumpToMajorSelect = document.getElementById("jumpToMajorSelect");
const jumpToMajorBtn = document.getElementById("jumpToMajorBtn");
const scrollTopBtn = document.getElementById("scrollTopBtn");
const loadDraftInput = document.getElementById("loadDraftInput");
const draftStatus = document.getElementById("draftStatus");
const AUTOSAVE_KEY = "opordbuilder.autosave.v1";
let autosaveTimer = null;
const collapsedMajors = { 1: false, 2: false, 3: false, 4: false, 5: false };

function createSectionCard(section) {
  const node = sectionTemplate.content.firstElementChild.cloneNode(true);
  const titleInput = node.querySelector(".section-title");
  const bodyInput = node.querySelector(".section-body");
  const deleteBtn = node.querySelector(".delete-btn");

  titleInput.value = section.title || "New Section";
  bodyInput.value = section.body || "";

  deleteBtn.addEventListener("click", () => {
    node.remove();
    applyMajorSectionView();
    scheduleAutosave();
  });

  node.querySelector(".move-up-btn").addEventListener("click", () => moveSection(node, -1));
  node.querySelector(".move-down-btn").addEventListener("click", () => moveSection(node, 1));
  return node;
}

// A collapsed major's hidden subsections sit directly after it in the DOM;
// they must travel with the header or they get orphaned onto another major.
function collapsedChildrenOf(card) {
  const children = [];
  let next = card.nextElementSibling;
  while (next) {
    if (next.classList.contains("section-card")) {
      if (!next.classList.contains("hidden-by-collapse")) {
        break;
      }
      children.push(next);
    }
    next = next.nextElementSibling;
  }
  return children;
}

// Moves one step among *visible* cards so a collapsed group's hidden
// subsections are skipped rather than swapped with invisibly.
function moveSection(card, direction) {
  const visibleCards = [...sectionsContainer.querySelectorAll(".section-card:not(.hidden-by-collapse)")];
  const target = visibleCards[visibleCards.indexOf(card) + direction];
  if (!target) {
    return;
  }
  const group = [card, ...collapsedChildrenOf(card)];
  if (direction < 0) {
    group.forEach((el) => target.before(el));
  } else {
    const targetGroup = collapsedChildrenOf(target);
    const anchor = targetGroup.length > 0 ? targetGroup[targetGroup.length - 1] : target;
    group.reverse().forEach((el) => anchor.after(el));
  }
  applyMajorSectionView();
  scheduleAutosave();
  card.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function createInsertSlot(referenceCard) {
  const slot = document.createElement("div");
  slot.className = "insert-slot";
  slot.setAttribute("aria-label", "Insert section here");

  const lineLeft = document.createElement("div");
  lineLeft.className = "insert-slot-line";
  const lineRight = document.createElement("div");
  lineRight.className = "insert-slot-line";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "insert-slot-btn";
  button.textContent = "+";
  button.setAttribute("aria-label", "Add section here");

  const hint = document.createElement("span");
  hint.className = "insert-slot-hint";
  hint.textContent = "Add section here";

  button.addEventListener("click", () => {
    const userTitle = window.prompt("Section title", "New Custom Section");
    if (userTitle === null) {
      return;
    }
    const title = userTitle.trim() || "New Custom Section";
    const parentMajor = getMajorForInsertion(referenceCard);
    if (parentMajor) {
      collapsedMajors[parentMajor] = false;
    }
    const card = createSectionCard({ title, body: "" });
    if (referenceCard && referenceCard.parentElement === sectionsContainer) {
      sectionsContainer.insertBefore(card, referenceCard);
    } else {
      sectionsContainer.appendChild(card);
    }
    applyMajorSectionView();
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.querySelector(".section-title").focus();
    setDraftStatus(`Section "${title}" added.`);
    scheduleAutosave();
  });

  slot.append(lineLeft, button, hint, lineRight);
  return slot;
}

function refreshInsertSlots() {
  sectionsContainer.querySelectorAll(".insert-slot").forEach((slot) => slot.remove());
  const cards = [...sectionsContainer.querySelectorAll(".section-card:not(.hidden-by-collapse)")];
  cards.forEach((card) => {
    sectionsContainer.insertBefore(createInsertSlot(card), card);
  });
  sectionsContainer.appendChild(createInsertSlot(null));
}

function getMajorForInsertion(referenceCard) {
  const allCards = [...sectionsContainer.querySelectorAll(".section-card")];
  const refIndex = referenceCard ? allCards.indexOf(referenceCard) : allCards.length;
  for (let i = refIndex - 1; i >= 0; i -= 1) {
    const titleInput = allCards[i].querySelector(".section-title");
    const major = parseMajorNumberFromTitle(titleInput.value);
    if (major) {
      return major;
    }
  }
  return null;
}

function parseMajorNumberFromTitle(title) {
  const match = String(title || "").trim().match(/^([1-5])\.\s+/);
  return match ? Number(match[1]) : null;
}

function applyMajorSectionView() {
  const cards = [...sectionsContainer.querySelectorAll(".section-card")];
  const cardMajors = [];
  const hiddenCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let activeMajor = null;

  cards.forEach((card, index) => {
    const titleInput = card.querySelector(".section-title");
    const major = parseMajorNumberFromTitle(titleInput.value);
    if (major) {
      activeMajor = major;
    }
    cardMajors[index] = major || activeMajor;
  });

  cards.forEach((card, index) => {
    const titleInput = card.querySelector(".section-title");
    const major = parseMajorNumberFromTitle(titleInput.value);
    const cardMajor = cardMajors[index];
    const existingToggle = card.querySelector(".major-toggle");
    const existingHint = card.querySelector(".major-collapsed-hint");

    card.classList.remove(
      "major-section",
      "major-1",
      "major-2",
      "major-3",
      "major-4",
      "major-5",
      "hidden-by-collapse"
    );
    delete card.dataset.majorNumber;

    if (major) {
      card.classList.add("major-section", `major-${major}`);
      card.dataset.majorNumber = String(major);

      if (!existingToggle) {
        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "major-toggle";
        toggleBtn.addEventListener("click", () => {
          collapsedMajors[major] = !collapsedMajors[major];
          applyMajorSectionView();
        });
        card.appendChild(toggleBtn);
      }
    } else if (existingToggle) {
      existingToggle.remove();
    }

    if (!major && cardMajor && collapsedMajors[cardMajor]) {
      card.classList.add("hidden-by-collapse");
      hiddenCounts[cardMajor] += 1;
    }

    if (major) {
      if (!existingHint) {
        const hint = document.createElement("p");
        hint.className = "major-collapsed-hint";
        card.appendChild(hint);
      }
    } else if (existingHint) {
      existingHint.remove();
    }
  });

  cards.forEach((card) => {
    const major = Number(card.dataset.majorNumber);
    if (!major) {
      return;
    }
    const toggleBtn = card.querySelector(".major-toggle");
    const hint = card.querySelector(".major-collapsed-hint");
    const collapsed = collapsedMajors[major];
    const hiddenCount = hiddenCounts[major];

    toggleBtn.textContent = collapsed ? ">" : "v";
    toggleBtn.setAttribute("aria-label", collapsed ? "Expand section" : "Collapse section");

    hint.textContent = hiddenCount > 0 ? `${hiddenCount} subsections hidden` : "";
    hint.style.display = collapsed && hiddenCount > 0 ? "block" : "none";
  });
  refreshInsertSlots();
}

function loadTemplate(level) {
  const templateSections = templatesByLevel[level] || [];
  sectionsContainer.innerHTML = "";
  templateSections.forEach((section) => {
    sectionsContainer.appendChild(createSectionCard(section));
  });
  applyMajorSectionView();
}

function setDraftStatus(message, isError = false) {
  draftStatus.textContent = message;
  draftStatus.style.color = isError ? "var(--danger)" : "var(--muted)";
}

function getCurrentSections() {
  const cards = [...sectionsContainer.querySelectorAll(".section-card")];
  return cards.map((card) => ({
    title: card.querySelector(".section-title").value.trim(),
    body: card.querySelector(".section-body").value
  }));
}

function loadSectionsFromDraft(sections) {
  sectionsContainer.innerHTML = "";
  sections.forEach((section) => {
    sectionsContainer.appendChild(createSectionCard(section));
  });
  applyMajorSectionView();
}

function buildDraftPayload() {
  return {
    app: "opordbuilder",
    version: 1,
    orgLevel: orgLevelSelect.value,
    savedAt: new Date().toISOString(),
    sections: getCurrentSections()
  };
}

function getExportFileBase() {
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
  return `opord-${orgLevelSelect.value}-${stamp}`;
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function toAlphabet(value) {
  let n = value;
  let result = "";
  while (n > 0) {
    const rem = (n - 1) % 26;
    result = String.fromCharCode(97 + rem) + result;
    n = Math.floor((n - 1) / 26);
  }
  return result || "a";
}

function makeGeneratedLabel(depth, counters) {
  const value = counters[depth];
  if (depth === 0 || depth === 4) {
    return `${value}.`;
  }
  if (depth === 1 || depth === 5) {
    return `${toAlphabet(value)}.`;
  }
  if (depth === 2) {
    return `(${value})`;
  }
  return `(${toAlphabet(value)})`;
}

function parseSectionForOutline(section, index, counters) {
  const rawTitle = String(section.title || "").trim();
  let rest = rawTitle;
  const tokens = [];
  const tokenPattern = /^(\d+\.|[a-z]\.|\(\d+\)|\([a-z]\))\s*/i;

  while (tokenPattern.test(rest)) {
    const match = rest.match(tokenPattern);
    if (!match) {
      break;
    }
    tokens.push(match[1].toLowerCase());
    rest = rest.slice(match[0].length);
  }

  const depth = Math.max(0, tokens.length - 1);
  counters[depth] += 1;
  for (let i = depth + 1; i < counters.length; i += 1) {
    counters[i] = 0;
  }

  const label = tokens.length > 0 ? tokens[tokens.length - 1] : makeGeneratedLabel(depth, counters);
  const titleText = rest.replace(/^[\s.-]+/, "").trim() || `Section ${index + 1}`;
  return {
    depth,
    label,
    titleText,
    bodyText: String(section.body || "")
  };
}

function buildOutlineSections() {
  const counters = [0, 0, 0, 0, 0, 0];
  return getCurrentSections().map((section, index) => parseSectionForOutline(section, index, counters));
}

function saveAutosaveNow() {
  const payload = buildDraftPayload();
  localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(payload));
  setDraftStatus("Autosaved locally.");
}

function scheduleAutosave() {
  if (autosaveTimer) {
    clearTimeout(autosaveTimer);
  }
  autosaveTimer = setTimeout(() => {
    saveAutosaveNow();
    autosaveTimer = null;
  }, 350);
}

function loadAutosave() {
  const raw = localStorage.getItem(AUTOSAVE_KEY);
  if (!raw) {
    return false;
  }

  try {
    const draft = JSON.parse(raw);
    if (!isValidDraftPayload(draft)) {
      localStorage.removeItem(AUTOSAVE_KEY);
      return false;
    }

    if (typeof draft.orgLevel === "string" && templatesByLevel[draft.orgLevel]) {
      orgLevelSelect.value = draft.orgLevel;
    }
    loadSectionsFromDraft(draft.sections);
    setDraftStatus("Restored autosaved draft from this browser.");
    return true;
  } catch (_error) {
    localStorage.removeItem(AUTOSAVE_KEY);
    return false;
  }
}

function clearAutosave() {
  localStorage.removeItem(AUTOSAVE_KEY);
  setDraftStatus("Local autosave cleared.");
}

function downloadDraftJson() {
  const payload = buildDraftPayload();
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], { type: "application/json" });
  downloadBlob(blob, `${getExportFileBase()}-draft.json`);
  setDraftStatus("Draft saved to JSON file.");
}

function downloadPdf() {
  const jsPdfApi = window.jspdf && window.jspdf.jsPDF;
  if (!jsPdfApi) {
    setDraftStatus("PDF export library is unavailable. Refresh and try again.", true);
    return;
  }

  const sections = buildOutlineSections();
  const doc = new jsPdfApi({ unit: "pt", format: "letter" });
  const marginX = 54;
  const marginTop = 54;
  const lineHeight = 16;
  const maxWidth = 504;
  const pageHeight = doc.internal.pageSize.getHeight();
  const indentStep = 22;
  let y = marginTop;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Army OPORD", marginX, y);
  y += lineHeight + 4;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`Organization Level: ${orgLevelSelect.value}`, marginX, y);
  y += lineHeight + 6;

  const writeWrapped = (text, leftX, maxLineWidth, isHeading = false) => {
    const lines = doc.splitTextToSize(text || "", maxLineWidth);
    doc.setFont("helvetica", isHeading ? "bold" : "normal");
    lines.forEach((line) => {
      if (y > pageHeight - marginTop) {
        doc.addPage();
        y = marginTop;
      }
      doc.text(line, leftX, y);
      y += lineHeight;
    });
  };

  const writeStyledLeadLine = (segments, leftX, maxLineWidth) => {
    const tokens = [];
    segments.forEach((segment) => {
      const parts = String(segment.text || "").split(/(\s+)/);
      parts.forEach((part) => {
        if (part.length > 0) {
          tokens.push({ text: part, style: segment.style });
        }
      });
    });

    const measureToken = (token) => {
      doc.setFont("helvetica", token.style === "title" ? "bold" : "normal");
      return doc.getTextWidth(token.text);
    };

    const lines = [];
    let currentLine = [];
    let currentWidth = 0;

    tokens.forEach((token) => {
      const tokenWidth = measureToken(token);
      if (currentLine.length > 0 && currentWidth + tokenWidth > maxLineWidth) {
        lines.push(currentLine);
        currentLine = [];
        currentWidth = 0;
      }
      currentLine.push(token);
      currentWidth += tokenWidth;
    });
    if (currentLine.length > 0) {
      lines.push(currentLine);
    }

    lines.forEach((lineTokens) => {
      if (y > pageHeight - marginTop) {
        doc.addPage();
        y = marginTop;
      }
      let cursorX = leftX;
      const underlineRuns = [];
      let activeRunStart = null;

      lineTokens.forEach((token) => {
        const isTitle = token.style === "title";
        doc.setFont("helvetica", isTitle ? "bold" : "normal");
        doc.text(token.text, cursorX, y);
        const tokenWidth = doc.getTextWidth(token.text);

        if (isTitle) {
          if (activeRunStart === null) {
            activeRunStart = cursorX;
          }
        } else if (activeRunStart !== null) {
          underlineRuns.push({ start: activeRunStart, end: cursorX });
          activeRunStart = null;
        }

        cursorX += tokenWidth;
      });

      if (activeRunStart !== null) {
        underlineRuns.push({ start: activeRunStart, end: cursorX });
      }

      doc.setLineWidth(0.9);
      underlineRuns.forEach((run) => {
        if (run.end > run.start) {
          doc.line(run.start, y + 2, run.end, y + 2);
        }
      });

      y += lineHeight;
    });
  };

  sections.forEach((section) => {
    const leftX = marginX + section.depth * indentStep;
    const width = maxWidth - section.depth * indentStep;
    const bodyLines = section.bodyText.split("\n");
    const firstBody = bodyLines.shift() || "Text.";
    writeStyledLeadLine(
      [
        { text: `${section.label} `, style: "normal" },
        { text: section.titleText, style: "title" },
        { text: `. ${firstBody}`, style: "normal" }
      ],
      leftX,
      width
    );
    bodyLines.forEach((line) => writeWrapped(line, leftX + 18, width - 18, false));
    y += 8;
  });

  doc.save(`${getExportFileBase()}.pdf`);
  setDraftStatus("PDF downloaded.");
}

async function downloadDocx() {
  if (!window.docx) {
    setDraftStatus("DOCX export library is unavailable. Refresh and try again.", true);
    return;
  }

  const {
    Document,
    HeadingLevel,
    Packer,
    Paragraph,
    TextRun
  } = window.docx;
  const sections = buildOutlineSections();
  const docParagraphs = [
    new Paragraph({
      text: "Army OPORD",
      heading: HeadingLevel.TITLE
    }),
    new Paragraph({
      children: [new TextRun(`Organization Level: ${orgLevelSelect.value}`)]
    }),
    new Paragraph({ text: "" })
  ];

  sections.forEach((section) => {
    const leftIndent = section.depth * 360;
    const bodyLines = section.bodyText.split("\n");
    const firstBody = bodyLines.shift() || "Text.";

    docParagraphs.push(
      new Paragraph({
        indent: {
          left: leftIndent
        },
        children: [
          new TextRun({
            text: `${section.label} `,
            bold: false
          }),
          new TextRun({
            text: section.titleText,
            bold: true,
            underline: {}
          }),
          new TextRun({
            text: `. ${firstBody}`,
            bold: false
          })
        ]
      })
    );

    bodyLines.forEach((line) => {
      docParagraphs.push(
        new Paragraph({
          indent: {
            left: leftIndent + 300
          },
          children: [new TextRun(line)]
        })
      );
    });
  });

  const doc = new Document({
    sections: [
      {
        properties: {},
        children: docParagraphs
      }
    ]
  });

  const blob = await Packer.toBlob(doc);
  downloadBlob(
    blob,
    `${getExportFileBase()}.docx`
  );
  setDraftStatus("DOCX downloaded.");
}

function isValidDraftPayload(draft) {
  if (!draft || typeof draft !== "object") {
    return false;
  }
  if (!Array.isArray(draft.sections)) {
    return false;
  }

  return draft.sections.every(
    (section) =>
      section &&
      typeof section === "object" &&
      typeof section.title === "string" &&
      typeof section.body === "string"
  );
}

function loadDraftFromFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const draft = JSON.parse(String(reader.result));
      if (!isValidDraftPayload(draft)) {
        setDraftStatus("Invalid draft format. Expected an OPORD draft JSON file.", true);
        return;
      }

      if (typeof draft.orgLevel === "string" && templatesByLevel[draft.orgLevel]) {
        orgLevelSelect.value = draft.orgLevel;
      }

      loadSectionsFromDraft(draft.sections);
      setDraftStatus("Draft loaded successfully.");
      scheduleAutosave();
    } catch (_error) {
      setDraftStatus("Could not read JSON file. Check file contents and try again.", true);
    } finally {
      loadDraftInput.value = "";
    }
  };

  reader.onerror = () => {
    setDraftStatus("Failed to read selected file.", true);
    loadDraftInput.value = "";
  };

  reader.readAsText(file);
}

if (window.Sortable) {
  let draggedCollapsedChildren = [];
  new Sortable(sectionsContainer, {
    handle: ".drag-handle",
    draggable: ".section-card",
    animation: 150,
    ghostClass: "sortable-ghost",
    chosenClass: "sortable-chosen",
    onStart: (event) => {
      draggedCollapsedChildren = collapsedChildrenOf(event.item);
    },
    onEnd: (event) => {
      draggedCollapsedChildren.reverse().forEach((el) => event.item.after(el));
      draggedCollapsedChildren = [];
      applyMajorSectionView();
      scheduleAutosave();
    }
  });
}

loadTemplateBtn.addEventListener("click", () => {
  loadTemplate(orgLevelSelect.value);
  scheduleAutosave();
});

saveDraftBtn.addEventListener("click", downloadDraftJson);

loadDraftBtn.addEventListener("click", () => {
  loadDraftInput.click();
});

loadDraftInput.addEventListener("change", () => {
  const [file] = loadDraftInput.files || [];
  if (!file) {
    return;
  }
  loadDraftFromFile(file);
});

clearAutosaveBtn.addEventListener("click", clearAutosave);
exportPdfBtn.addEventListener("click", downloadPdf);
exportDocxBtn.addEventListener("click", () => {
  downloadDocx().catch(() => {
    setDraftStatus("DOCX export failed. Please try again.", true);
  });
});
expandAllBtn.addEventListener("click", () => {
  Object.keys(collapsedMajors).forEach((key) => {
    collapsedMajors[key] = false;
  });
  applyMajorSectionView();
});

collapseAllBtn.addEventListener("click", () => {
  Object.keys(collapsedMajors).forEach((key) => {
    collapsedMajors[key] = true;
  });
  applyMajorSectionView();
});

jumpToMajorBtn.addEventListener("click", () => {
  const major = jumpToMajorSelect.value;
  const target = sectionsContainer.querySelector(`.section-card.major-section[data-major-number="${major}"]`);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 280) {
    scrollTopBtn.classList.add("visible");
  } else {
    scrollTopBtn.classList.remove("visible");
  }
});

sectionsContainer.addEventListener("input", (event) => {
  if (event.target.closest(".section-card")) {
    if (event.target.classList.contains("section-title")) {
      applyMajorSectionView();
    }
    scheduleAutosave();
  }
});

if (!loadAutosave()) {
  loadTemplate(orgLevelSelect.value);
}
