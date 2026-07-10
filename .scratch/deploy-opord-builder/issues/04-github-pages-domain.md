Type: task
Status: resolved

## Question

Set up GitHub Pages hosting for this repo with the user's custom domain. Needs the user's live participation: get the domain name from them, add the `CNAME` file to the repo, walk them through the DNS records their registrar needs (A/ALIAS or CNAME per GitHub's docs), and confirm HTTPS enforcement is turned on once DNS propagates. Also decide the Pages source: deploy from a branch, or via the GitHub Actions deployment flow — coordinate with [Design and implement CI/CD workflow](09-ci-cd-workflow.md) if that ticket resolves first, since Actions-based deploy is one path through it.

Once the domain is known, also add the URL-dependent head tags that [Add social/SEO meta tags and page polish](03-social-meta-tags.md) had to leave out: `<link rel="canonical">` and `og:url` pointing at the live URL.

## Answer

**The site is live at https://opordbuilder.com with HTTPS enforced.** Facts later tickets depend on:

- **Domain**: `opordbuilder.com` (apex), registrar GoDaddy. DNS: four A records on `@` → GitHub Pages IPs (185.199.108/109/110/111.153); `www` CNAME → `holocronjedi.github.io` (301-redirects to the apex). No GoDaddy forwarding configured.
- **Pages config**: source is **Deploy from a branch** (`main` / root), custom domain `opordbuilder.com`, Enforce HTTPS **on** (verified: HTTP 301 → HTTPS, HTTPS 200, cert valid). [Design and implement CI/CD workflow](09-ci-cd-workflow.md) is expected to switch the source to GitHub Actions so deploys gate on lint/tests.
- **Repo**: `CNAME` file at root (GitHub also auto-committed one when the domain was saved in settings — rebased together); `og:url` and `<link rel="canonical">` in `index.html` point at `https://opordbuilder.com/`. All work pushed to `main` (`dc60a26`).
- Repo-local git identity was configured (Alexander Carlisle / alexander.j.carlisle@gmail.com) since none existed on this machine.
- Gotcha worth remembering: NordVPN's DNS resolver cached the old parking records for up to an hour after the switch — that's client-side only and resolved itself.

## Comments

**Progress (session of 2026-07-09):** Domain confirmed as `opordbuilder.com` (apex, registrar GoDaddy). Repo-side work done: `CNAME` file created at the repo root containing `opordbuilder.com`; `og:url` and `<link rel="canonical">` added to `index.html` pointing at `https://opordbuilder.com/` (verified in-browser). Pages-source decision made: **deploy from branch now** to get the site and HTTPS cert verified end-to-end immediately; [Design and implement CI/CD workflow](09-ci-cd-workflow.md) switches the source to GitHub Actions when it lands. Remaining before this ticket can resolve: user commits/pushes, sets GoDaddy DNS (four apex A records + www CNAME), enables Pages with the custom domain, and HTTPS is confirmed live.

**Progress (later same session):** Everything committed and pushed to `main` (`dc60a26`, rebased over GitHub's auto-generated `Create CNAME` commit — which confirms the user already enabled Pages and entered the custom domain in repo settings). Verified live: `https://holocronjedi.github.io/opordbuilder/` returns a 301 to `opordbuilder.com`, so GitHub's side is fully configured and serving. `https://opordbuilder.com` still serves GoDaddy's parked page (Server: DPS, GoDaddy CSP headers) — the GoDaddy DNS records have not been changed yet. Sole remaining step: user replaces GoDaddy's apex A records with GitHub's four (185.199.108.153 / .109. / .110. / .111.), adds `www` CNAME → `holocronjedi.github.io`, then ticks Enforce HTTPS once GitHub's DNS check passes.
