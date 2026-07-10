Type: grilling
Status: open

## Question

Design and implement the GitHub Actions workflow that runs lint + tests on push/PR and deploys to GitHub Pages on push to `main`. Needs [Choose test framework and write core logic tests](07-test-framework.md) and [Add linting](08-linting.md) resolved first, since the workflow's steps depend on which commands those set up. Decide: deploy via the native `actions/deploy-pages` flow vs a branch-push action, whether PRs get a preview/check-only run, and whether the workflow blocks deploy on lint/test failure (should).

Current state from [Set up GitHub Pages hosting and custom domain](04-github-pages-domain.md): the site is already live at https://opordbuilder.com, with Pages source set to **Deploy from a branch** (`main`/root) as an interim measure — this ticket is expected to switch the source to GitHub Actions so deploys gate on checks.

Blocked by: 07, 08

## Answer
