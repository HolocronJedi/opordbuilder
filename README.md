# OPORD Builder

A lightweight web app for drafting Army Operational Orders (OPORDs).

## Features

- Select organizational level (`Platoon`, `Company`, `Battalion`, `Brigade`).
- Load an FM 5-0-aligned OPORD starter template for that level, including doctrinal sub-sections.
- Edit section titles and contents directly.
- Add custom sections.
- Delete sections.
- Reorder sections with drag and drop.
- Save current draft to a local JSON file.
- Load a previously saved JSON draft and restore section order/content.
- Autosave draft data locally in the browser and restore it on refresh.
- Download the current OPORD as PDF.
- Download the current OPORD as DOCX.
- Collapse or expand major OPORD sections for easier long-document navigation.
- Jump directly to major sections (Situation, Mission, Execution, Sustainment, Command and Signal).
- Visual color accents and larger headers for the five major OPORD paragraphs.

## Run locally

Open `index.html` in your browser.

Optional (with Python installed):

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Files

- `index.html` - page structure and controls
- `styles.css` - layout and visual styles
- `app.js` - templates and interactive behavior

## License

MIT — see [LICENSE](LICENSE).
