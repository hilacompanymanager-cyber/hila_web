Playwright E2E test recordings

The E2E runs were executed with `video: 'on'` in `playwright.config.ts`. Video artifacts are available under `test-results/` for the last run:

- test-results/designer-intent-classifier-—-contact-becomes-WhatsApp-link/video.webm
- test-results/designer-designer-flow-end-94bd7-ackend-mock-and-file-upload/video.webm

How to reproduce and attach to a PR:
1. Run `npm run test:e2e` locally (videos will be produced automatically).
2. Inspect `test-results/` and find `video.webm` files per-test.
3. Attach the desired `video.webm` file(s) to your GitHub/GitLab PR for reviewers.

If you'd like, I can initialize a Git repo, create a branch, commit these changes, push to a remote, and open a PR — tell me which remote and repo name to use, or let me know if you want me to just prepare the local branch and commit.