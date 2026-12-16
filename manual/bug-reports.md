# Exploratory bug reports

Observed on 2026-12-16 against the public demo. Environment for all reports: Chromium 160.0.8195.19, Playwright 1.66.0, Windows (`win32 10.0.26300`), viewport 1280x800. Each account comparison used an isolated browser context. Screenshots and the redacted observation summary are in [`evidence/`](evidence/).

## BUG-01 - problem_user shows the same broken image for every product

- **Account and environment:** `problem_user`; environment above.
- **Steps:** 1. Start on login. 2. Log in as `problem_user`. 3. View all six inventory products.
- **Test data:** `problem_user`; no password recorded here.
- **Expected:** Each product card shows its corresponding product image.
- **Actual:** All six cards render the same pug/fallback asset (`sl-404-Cq1a9k9X.jpg`), unrelated to the product names.
- **Severity / priority / type:** Major / P2 / Visual-data defect.
- **Evidence:** [problem-user inventory screenshot](evidence/problem_user-inventory.png), [observations](evidence/exploratory-observations.json).

## BUG-02 problem_user name Z to A sort does not reorder

- **Account and environment:** `problem_user`; environment above.
- **Steps:** 1. Start on login. 2. Log in as `problem_user`. 3. Select Name (Z to A). 4. Compare product names with a descending sorted copy.
- **Test data:** Six inventory products.
- **Expected:** The displayed order is descending by product name.
- **Actual:** The list remains in its original A-to-Z order. This defect is represented by `tests/known-defect.spec.ts` using `test.fail()`.
- **Severity / priority / type:** Major / P2 / Functional.
- **Evidence:** [problem-user inventory screenshot](evidence/problem_user-inventory.png), [before/after order](evidence/exploratory-observations.json).

## BUG-03 - visual_user backpack card shows an unrelated image

- **Account and environment:** `visual_user`; environment above.
- **Steps:** 1. Start on login. 2. Log in as `visual_user`. 3. View the Sauce Labs Backpack card.
- **Test data:** `visual_user`, Sauce Labs Backpack.
- **Expected:** The backpack product image is displayed.
- **Actual:** The card shows the same pug/fallback image used by the problem account instead of a backpack.
- **Severity / priority / type:** Minor / P3 / Visual-data defect.
- **Evidence:** [visual-user inventory screenshot](evidence/visual_user-inventory.png), [observations](evidence/exploratory-observations.json).

## BUG-04 - visual_user displays inconsistent product prices

- **Account and environment:** `visual_user`, compared with `standard_user`; environment above.
- **Steps:** 1. Log in as `standard_user` and record inventory prices. 2. Log out. 3. Log in as `visual_user` and compare the same product names.
- **Test data:** Sauce Labs Backpack and the other five inventory products.
- **Expected:** A product has the same catalog price across accounts.
- **Actual:** In the captured comparison, the Backpack displayed $29.99 for `standard_user` and $54.93 for `visual_user`; the remaining five products also had different prices.
- **Severity / priority / type:** Major / P2 / Data and pricing.
- **Evidence:** [standard-user inventory](evidence/standard_user-inventory.png), [visual-user inventory](evidence/visual_user-inventory.png), [observations](evidence/exploratory-observations.json).

## BUG-05 - performance_glitch_user takes substantially longer to reach inventory

- **Account and environment:** `performance_glitch_user`, compared with `standard_user`; environment above.
- **Steps:** 1. Start from a fresh browser context on login. 2. Log in with each account in a separate context. 3. Measure from navigation to login through the first visible inventory card.
- **Test data:** `standard_user` and `performance_glitch_user`.
- **Expected:** Inventory appears without a pronounced account-specific delay. No product SLO was supplied, so this expectation and priority require confirmation.
- **Actual:** The evidence summary measured 1,525 ms for `standard_user` and 6,045 ms for `performance_glitch_user` (about 4.0x slower). A previous run showed a different ratio; treat this as a measured observation, not a stable service-level result.
- **Severity / priority / type:** Minor / P3 / Performance observation; confirm with repeated runs and an agreed threshold.
- **Evidence:** [performance-user inventory](evidence/performance_glitch_user-inventory.png), [timings](evidence/exploratory-observations.json).
