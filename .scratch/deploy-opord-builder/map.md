Type: map
Status: open

## Destination

OPORD Builder is live on GitHub Pages at the user's custom domain, reworked as needed to hold up for a public audience: usable on touch/mobile, covered by automated tests and linting, deployed via CI, and audited for accessibility, security, and robustness.

## Notes

- Domain: single-context static web app — vanilla HTML/CSS/JS, no backend, no build step today. Third-party libs (jsPDF 2.5.1, docx.js 8.5.0) are loaded from CDN as globals, not npm-managed.
- **This effort overrides "Plan, don't do."** The destination is a shipped, deployed app, not a spec — tickets implement changes directly (code edits, config files, workflows) rather than only recording a decision. Where a ticket is genuinely just a decision with no immediate code to write, that's fine too.
- Standing preference: keep the app free of a build step/bundler unless a ticket concludes it's unavoidable. The explicit call already made was SRI-hardened CDN `<script>` tags over vendoring/bundling (see [Harden CDN script tags with SRI](issues/01-harden-cdn-sri.md)).
- Consult the `security-review` skill for [Security review of user input and export code](issues/11-security-review.md). Consult `verify` after implementing any ticket with a user-visible effect — drive the change in a real browser before closing the ticket.
- Pre-existing uncommitted changes to `app.js`/`index.html`/`styles.css` (an echelon-based template rework) are already in the working tree. That's the user's own in-progress work, not part of this map — leave it alone unless a ticket's changes directly touch the same code.

## Decisions so far

- [Harden CDN script tags with SRI](issues/01-harden-cdn-sri.md) — both CDN scripts now pinned with SHA-384 integrity hashes + crossorigin; verified loading in-browser. Hashes must be recomputed on any version bump.
- [Choose an open-source license](issues/02-choose-license.md) — MIT; LICENSE file added, README links to it.
- [Add social/SEO meta tags and page polish](issues/03-social-meta-tags.md) — description + Open Graph + Twitter card tags added; no OG image (summary card suffices); og:url/canonical deferred to the Pages/domain ticket.

## Not yet specified

- Whether any audit ticket's findings (accessibility, security, robustness) turn out too large to fix within that ticket's own session, and need to be split into dedicated follow-up tickets.
- Whether any public-facing polish beyond the current feature set (e.g. an in-app help/about note, a prefilled example draft) belongs in "production ready" or is a nice-to-have outside this map's destination.
- Whether GitHub Pages' custom-domain HTTPS provisioning needs a follow-up verification step once DNS is live — depends on how [Set up GitHub Pages hosting and custom domain](issues/04-github-pages-domain.md) resolves.

## Out of scope
