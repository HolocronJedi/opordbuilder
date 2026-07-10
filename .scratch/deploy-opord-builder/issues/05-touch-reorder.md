Type: prototype
Status: resolved

## Question

Section reordering (`app.js`) is built entirely on the HTML5 Drag and Drop API (`dragstart`/`dragover`/`drop`), which doesn't fire on touch devices at all — public mobile visitors have no way to reorder sections. Prototype a touch- and keyboard-compatible reordering mechanism (candidates: explicit move-up/move-down buttons on each section card, a touch-aware drag library, or long-press drag) for the user to react to, then implement the one they pick alongside the existing desktop drag-and-drop.

## Answer

A three-variant prototype (up/down buttons; SortableJS drag handle; both) was built on real template content and the user picked **C — both**: a ☰ drag handle per card (SortableJS 1.15.6, touch + mouse) plus ▲/▼ move buttons (also the keyboard/screen-reader path). Implemented in the real app; the prototype file was deleted after the decision.

Implementation notes:

- The old HTML5 drag-and-drop was **removed entirely** (the ticket said "alongside", but SortableJS covers mouse drag too, and two drag systems on the same cards conflict). SortableJS is loaded from jsdelivr with an SRI hash, same pattern as the other CDN libs; if it ever fails to load, the app degrades gracefully — buttons still work.
- Move buttons step among *visible* cards, so a move next to a collapsed group lands where the eye expects.
- **Bug found and fixed during verification** (pre-existing in the old drag code too): moving a collapsed major section moved only its header, orphaning its hidden subsections onto the previous major. Now the hidden children travel with the header as a block, for both button moves and drag (`collapsedChildrenOf` in app.js).
- Verified in-browser: button round-trips restore exact order, collapsed-group moves keep children attached, no console errors.
