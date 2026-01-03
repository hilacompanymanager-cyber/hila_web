Summary: Remove temporary debug logs from `designerFlow` and tests, enable Playwright video recording, and add CI-friendly artifacts for test verification.

Files changed:
- assets/js/main.js: removed development console logs added for E2E debugging.
- tests/designer.spec.js: removed DOM dump debug prints and cleaned waits.
- playwright.config.ts: enabled `video: 'on'` so test runs produce video artifacts in test-results.

Why:
- The debug logs were useful during debugging but are noisy in PRs and production.
- Enabling video helps reviewers inspect failing E2E flows and attach short recordings to PRs.

How to reproduce the test video locally:
1. Run `npm run test:e2e`.
2. After the tests finish, inspect `test-results/` for `playwright-video` artifacts per test run.

Notes:
- If you prefer not to record videos by default, change `video: 'on'` to `video: 'retain-on-failure'` in `playwright.config.ts`.
- Consider adding a short CI job step to upload `test-results/playwright-video` artifacts to the PR for reviews.