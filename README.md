# Swag Labs QA Assessment

Playwright UI checks and manual QA notes for the public [Swag Labs demo](https://www.saucedemo.com/). This repository uses TypeScript tests, Page Objects, a shared login setup, and a GitHub Actions browser matrix.

## 1. Install, configure, run, and view the report

Use Node.js 20 or newer. The lockfile pins `@playwright/test` 1.66.0, which was the latest npm release checked on 2026-12-16. From a fresh clone:

```powershell
npm ci
npx playwright install chromium firefox
Copy-Item .env.example .env
```

Set the demo credentials in `.env` (the password is shown on the site's login page). `.env` is ignored by Git. Then run:

```powershell
npm test
npm run test:smoke
npm run test:regression
npm run report
```

`npm run report` opens the most recent HTML report. `BASE_URL` can override the default site URL. Never put real credentials in source files or commit `.env`.

## 2. Project structure

- `tests/` contains login, sorting, cart, checkout, validation, and known-defect specs; `tests/auth.setup.ts` saves the shared authenticated state.
- `pages/` contains the login, inventory, cart, and checkout Page Objects; `fixtures/test.ts` constructs them for each test.
- `test-data/login-cases.json` supplies data-driven login cases.
- `.github/workflows/playwright.yml` runs smoke tests on pull requests and the full suite on pushes to `main`, nightly, or manual dispatch.
- `manual/` contains the plan, test cases, exploratory defect reports, release call, session notes, and evidence.

## 3. Key design decisions and trade-offs

The suite uses Page Objects and custom fixtures to keep selectors and repeated setup in one place. The setup project creates the standard-user session, then browser tests load its ignored `playwright/.auth/` state. Login specs and the BUG-02 known-defect test explicitly clear that state because they log in with their own credentials. Credentials and `BASE_URL` come from environment variables; login case data is separate JSON.

Only Chromium and Firefox are configured, matching the brief. CI uses a two-browser job matrix, so browser jobs can run in parallel. Each job uses one Playwright worker: parallel local runs against the shared demo produced Firefox navigation timeouts, while the one-worker full run completed without unexpected failures. CI retries are enabled only in CI; local retries are zero. A known problem-user sorting defect is marked with `test.fail()` and linked to [BUG-02](manual/bug-reports.md#bug-02-problem_user-name-z-to-a-sort-does-not-reorder). That one test logs in as `problem_user` and verifies the inventory before calling `test.fail()` immediately before the sorting comparison, so authentication and setup errors remain ordinary failures.

## 4. Test results: passes and intentional failures

Local full-suite run on 2026-12-16, Playwright 1.66.0, Chromium and Firefox, one worker:

- 31 passing tests, including the setup project
- 2 expected failures: the problem-user Z-to-A sort demonstration, once per browser
- 0 unexpected failures, skipped tests, or flaky results in the final run

The CLI summary reported 33 passing outcomes because `test.fail()` marks the two defect demonstrations as expected. The progress output marked both with `x`. An earlier parallel run had 12 Firefox timeouts; the final serial run and sequential Firefox smoke/regression reruns did not reproduce them.

### Red-Green CI Demonstration

The assessment red-green demonstration was conducted in PR 5(https://github.com/SahuBasu/swaglabs-qa/pull/5) on branch assessment/red-green-demo. PR #5 was subsequently merged into main on December 17, 2026.

Commits:

- `f825e8d` — Intentional smoke-test failure.
- `9408d37` — Restore the valid-login assertion.
- `5ea5022` — Install both browsers in CI matrix jobs.

**RED phase:** [Workflow run 49794523217](https://github.com/SahuBasu/swaglabs-qa/actions/runs/49794523217) used the deliberately incorrect expected title `Products (intentional demo failure)` in `tests/login.spec.ts`. The application showed `Products`, so the valid-login smoke test failed in both Chromium and Firefox.

**Intermediate CI issue:** [Workflow run 49795408726](https://github.com/SahuBasu/swaglabs-qa/actions/runs/49795408726) followed restoration of the correct assertion. Chromium passed, but Firefox failed during shared authentication setup because that setup project uses Chromium by default while the Firefox job had installed only Firefox. Its required Chromium executable was missing. The workflow was corrected to install both browsers in each matrix job with `npx playwright install --with-deps chromium firefox`; the Chromium/Firefox matrix and smoke commands were preserved.

**GREEN phase:** [Workflow run 49798018715](https://github.com/SahuBasu/swaglabs-qa/actions/runs/49798018715) completed successfully: Chromium passed, Firefox passed, and both matrix jobs succeeded (2/2). The workflow took 54 seconds and uploaded two artifacts.

The earlier deliberately broken cart test in [PR 1](https://github.com/SahuBasu/swaglabs-qa/pull/1) and its revert in [PR 4](https://github.com/SahuBasu/swaglabs-qa/pull/4) were separate historical attempts. PR 5 is the single-PR red-green demonstration for this assessment.

## 5. What to automate next and what to keep manual

Next automation candidates are side-menu logout/reset, product detail navigation, and repeatable visual assertions for the standard and visual accounts. Keep exploratory checks, broad visual review, and subjective layout/accessibility review manual; they need human judgment and change more often than critical purchase flows. A future visual baseline should be reviewed before acceptance rather than blindly updated.

## 6. Testing through a two-week sprint

Agree acceptance criteria and risk areas with product and developers during refinement. Add test data and API/component checks while a story is being built; review selectors and testability with the developer. Run focused checks in each pull request, smoke tests on every pull request, and regression coverage nightly and before release. Review failures together during the sprint, attach traces/screenshots to defects, and reserve time for exploratory testing before the sprint ends.

For a suspected flaky test, compare its run history and failure step, inspect the trace and screenshot, and rerun that test in isolation. Separate application defects from shared-demo/network contention, remove race conditions and fixed sleeps, and only quarantine a test with an owner and follow-up date. Retries help diagnose intermittency; they do not make an unreliable test acceptable.

## 7. Known limitations and next improvements

- The demo is shared and public; its account-specific defects and response times can vary. The measured performance comparison in the manual report is one observation, not an agreed service-level threshold.
- The latest documented full-suite results are local; PR 5 documents the smoke-workflow red-and-green demonstration across Chromium and Firefox. The PR remains open intentionally and has not been merged.
- The suggested 45-minute exploratory session was not completed. Side-menu/reset, mobile layouts, product details, and broader non-standard-account paths remain to explore.
- The current configuration uses one worker to avoid concurrent pressure on the live demo. This favors repeatability over local speed. WebKit, API coverage, accessibility automation, and linting are not included.
- Original assessment implementation time was not recorded; the time section below reports that limitation instead of estimating it.

## 8. Time spent and AI use

Original time spent was not tracked, so these are not estimates:

| Assessment part | Original time | Repair-session time |
|---|---|---|
| Manual testing | Not recorded | About 7 minutes of limited account exploration; less than the suggested 45 minutes |
| Playwright automation | Not recorded | Not separately timed |
| CI pipeline | Not recorded | Not separately timed |
| README and reflection | Not recorded | Not separately timed |

Codex (ChatGPT) was used to audit and repair the Playwright configuration, tests, and workflow; extract the supplied assessment requirements; perform browser-based account comparisons; and draft the README and manual deliverables. The author should review every assertion and be prepared to explain and modify the code in the follow-up interview. No claims are made here about work completed before this repair session unless backed by repository or run evidence.
