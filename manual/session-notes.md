# Exploratory session notes

- **Date:** 2026-12-16.
- **Duration:** About 7 minutes of account comparison and follow-up. This did not meet the assessment's suggested 45-minute exploratory period.
- **Environment:** Chromium 160.0.8195.19, Playwright 1.66.0, Windows (`win32 10.0.26300`), 1280x800.
- **Accounts explored:** `standard_user`, `problem_user`, `error_user`, `visual_user`, and `performance_glitch_user`, in isolated contexts for the final comparison.
- **Explored:** Inventory image and price consistency, problem-user name sorting, adding a Backpack to cart, one error-user checkout through the overview step, and comparative inventory response time.
- **Findings:** See BUG-01 through BUG-05 in `bug-reports.md`. The error-user path reached checkout overview with the Finish button visible; completion was not verified in this exploratory session.
- **Not reached:** Side-menu logout/reset, product detail flows, narrow/mobile viewport, keyboard-only use, longer performance sampling, or deeper checkout exploration for non-standard accounts.
- **Evidence:** Account screenshots and a structured observation summary are in `evidence/`. A first comparison reused browser state across accounts and was discarded; the final evidence was captured with separate contexts.
