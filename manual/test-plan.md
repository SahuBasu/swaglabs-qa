# Swag Labs release test plan

## Scope

Test login and lockout, product inventory and all four sort options, product details, cart count/content/removal, checkout field validation and purchase totals, and side-menu logout/reset. Defer API, payment-provider integration, load/stress, and deep accessibility certification: this is a shared demo and those services are outside the UI assessment.

## Approach

Use data-driven scripted smoke tests for valid/invalid login, cart, and checkout. Run the tagged regression suite for sorting and validation. Explore standard and non-standard accounts manually for account-specific behavior, then run a small negative/boundary set. Cross-browser coverage is Chromium and Firefox on desktop; spot-check a narrow viewport and keyboard navigation manually.

## Main risks

1. Incorrect product images or prices can mislead buyers.
2. Sorting can prevent customers from finding products.
3. Cart state/count can disagree with cart contents.
4. Checkout validation or totals can block or mischarge an order.
5. Login/account defects can prevent access or expose inconsistent account behavior.

## Entry and exit

Start when the demo is reachable, test accounts are available, and the current test data is understood. Finish when smoke coverage is green, all P1/P2 defects are fixed or explicitly accepted, regression results are recorded, and remaining issues have owners and evidence. The shared demo's availability and test accounts must be noted in any release recommendation.

## Browsers and devices

Automated desktop Chromium and Firefox cover the configured CI targets. Manual checks should include a 1280x800 desktop and a narrow mobile viewport; only the desktop account comparison documented in `session-notes.md` was performed for this repair.
