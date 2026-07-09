Type: grilling
Status: open

## Question

Design and implement the GitHub Actions workflow that runs lint + tests on push/PR and deploys to GitHub Pages on push to `main`. Needs [Choose test framework and write core logic tests](07-test-framework.md) and [Add linting](08-linting.md) resolved first, since the workflow's steps depend on which commands those set up. Decide: deploy via the native `actions/deploy-pages` flow vs a branch-push action, whether PRs get a preview/check-only run, and whether the workflow blocks deploy on lint/test failure (should).

Blocked by: 07, 08

## Answer
