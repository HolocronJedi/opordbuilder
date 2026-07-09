Type: task
Status: claimed

## Question

Set up GitHub Pages hosting for this repo with the user's custom domain. Needs the user's live participation: get the domain name from them, add the `CNAME` file to the repo, walk them through the DNS records their registrar needs (A/ALIAS or CNAME per GitHub's docs), and confirm HTTPS enforcement is turned on once DNS propagates. Also decide the Pages source: deploy from a branch, or via the GitHub Actions deployment flow — coordinate with [Design and implement CI/CD workflow](09-ci-cd-workflow.md) if that ticket resolves first, since Actions-based deploy is one path through it.

Once the domain is known, also add the URL-dependent head tags that [Add social/SEO meta tags and page polish](03-social-meta-tags.md) had to leave out: `<link rel="canonical">` and `og:url` pointing at the live URL.

## Answer

## Comments

**Progress (session of 2026-07-09):** Domain confirmed as `opordbuilder.com` (apex, registrar GoDaddy). Repo-side work done: `CNAME` file created at the repo root containing `opordbuilder.com`; `og:url` and `<link rel="canonical">` added to `index.html` pointing at `https://opordbuilder.com/` (verified in-browser). Pages-source decision made: **deploy from branch now** to get the site and HTTPS cert verified end-to-end immediately; [Design and implement CI/CD workflow](09-ci-cd-workflow.md) switches the source to GitHub Actions when it lands. Remaining before this ticket can resolve: user commits/pushes, sets GoDaddy DNS (four apex A records + www CNAME), enables Pages with the custom domain, and HTTPS is confirmed live.
