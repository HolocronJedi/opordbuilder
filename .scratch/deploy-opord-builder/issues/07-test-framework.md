Type: grilling
Status: open

## Question

Decide how OPORD Builder gets automated test coverage. `app.js` is a single non-module script with no exports, driven entirely through DOM globals — so the framework choice isn't obvious: a DOM-testing approach (Vitest + jsdom, requiring app.js to be refactored into testable modules) versus a true-to-production headless-browser approach (Playwright, driving the real index.html with no code restructuring). Weigh that trade-off with the user, pick one, set it up, and write an initial suite covering the core logic (echelon template generation, section outline/numbering parsing, draft JSON validation, autosave round-trip).

## Answer
