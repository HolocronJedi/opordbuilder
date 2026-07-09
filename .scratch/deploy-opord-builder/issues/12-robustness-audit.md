Type: research
Status: open

## Question

Catalog and fix robustness gaps for edge cases a public audience will actually hit: `localStorage` writes in `saveAutosaveNow`/`scheduleAutosave` have no quota-exceeded or private-browsing-mode handling; PDF/DOCX export on an empty section list; very long single-line content in PDF export; unusual characters in section titles feeding into export filenames. Produce a findings summary and fix what's reasonable within this ticket.

## Answer
