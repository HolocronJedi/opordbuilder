Type: task
Status: resolved

## Question

`index.html`'s `<head>` has only a title and favicon — no meta description, Open Graph, or Twitter Card tags. For a public link that may get shared, add a meta description and basic Open Graph tags (title, description, type) so shared links render sensibly. Decide whether an OG image is worth producing or whether text-only tags are sufficient for this tool.

## Answer

Added to `index.html`'s `<head>`: a `meta name="description"`, `og:title`, `og:description`, `og:type=website`, and `twitter:card=summary`. Verified in-browser that the tags are present and the app still renders.

Decisions made:

- **No OG image for now** — a `summary` card renders fine with title + description alone, and producing a good preview image is polish that can be added any time without blocking deploy.
- **`og:url` and `<link rel="canonical">` deferred** to [Set up GitHub Pages hosting and custom domain](04-github-pages-domain.md), since they need the final live URL; that ticket's body now includes adding them.
