Type: task
Status: resolved

## Question

`index.html` loads jsPDF (2.5.1) and docx.js (8.5.0) from jsdelivr with no Subresource Integrity check — a compromised CDN could silently inject code into a public-facing page. Add `integrity` and `crossorigin="anonymous"` attributes to both `<script>` tags, pinned to the exact versions already in use.

## Answer

Both CDN `<script>` tags in `index.html` now carry `integrity` (SHA-384) and `crossorigin="anonymous"` attributes:

- `jspdf@2.5.1/dist/jspdf.umd.min.js` — `sha384-JcnsjUPPylna1s1fvi1u12X5qjY5OL56iySh75FdtrwhO/SWXgMjoVqcKyIIWOLk`
- `docx@8.5.0/build/index.umd.js` — `sha384-4xaIisuLEy2lo2HkB2C4rEf7v8jbTb2kuogX6TkuEt9feTWKBSFSOzsqNNbV+sKh`

Hashes were computed from two independent downloads of each file (identical both times) and verified in a live browser session: both `window.jspdf` and `window.docx` globals load with no console errors, so the pinned hashes match what jsdelivr serves.

Note for future maintenance: if either library version is ever bumped, the corresponding hash must be recomputed or the script will be blocked by the browser.
