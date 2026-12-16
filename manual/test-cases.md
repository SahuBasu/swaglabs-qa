# Manual and automated test cases

The table contains 20 cases across the requested flows. Automation status refers to the current suite; manual cases are planned coverage and were not all executed during the short exploratory session. Priority uses P1 (urgent) through P4 (low). Test types: Positive, Negative, Boundary, or Exploratory.

Automate repeatable, high-value flows and boundary checks such as login, sorting, cart, and checkout because they have clear expected results and provide consistent regression feedback. Keep exploratory account comparisons, keyboard/usability review, and less-frequent navigation or reset checks manual because they benefit from human observation and judgment.

| ID | Title | Preconditions | Steps | Test data | Expected result | Priority | Type | Coverage |
|---|---|---|---|---|---|---|---|---|
| TC-01 | Valid login | Logged out | Enter credentials; select Login | `standard_user` | Products inventory opens | P1 | Positive | Automated, smoke |
| TC-02 | Wrong password | Login page | Enter valid username and invalid password; submit | `standard_user` / invalid password | Exact mismatch error; remain on login | P2 | Negative | Automated |
| TC-03 | Empty username | Login page | Leave username blank; enter password; submit | blank / configured password | Exact username-required error | P2 | Boundary | Automated |
| TC-04 | Empty password | Login page | Enter username; leave password blank; submit | `standard_user` / blank | Exact password-required error | P2 | Boundary | Automated |
| TC-05 | Both fields empty | Login page | Submit without entering either field | blank / blank | Exact username-required error | P2 | Boundary | Automated |
| TC-06 | Locked account | Login page | Enter the locked account and submit | `locked_out_user` | Exact locked-out error; remain on login | P1 | Negative | Automated, smoke |
| TC-07 | Sort names A to Z | Logged in | Select Name (A to Z); compare displayed names to ascending copy | `standard_user` | Names are ascending | P2 | Positive | Automated, regression |
| TC-08 | Sort names Z to A | Logged in | Select Name (Z to A); compare displayed names to descending copy | `problem_user` | Names reorder descending; known defect is tracked as BUG-02 | P2 | Positive | Automated expected failure |
| TC-09 | Sort prices low to high | Logged in | Select Price (low to high); compare prices to ascending copy | `standard_user` | Prices are ascending | P2 | Positive | Automated, regression |
| TC-10 | Sort prices high to low | Logged in | Select Price (high to low); compare prices to descending copy | `standard_user` | Prices are descending | P2 | Positive | Automated, regression |
| TC-11 | Open product detail | Logged in | Select a product name/image; return to inventory | Backpack | Correct product detail opens and return navigation works | P3 | Positive | Manual |
| TC-12 | Add and remove three products | Logged in, empty cart | Add three distinct products; open cart; remove one | Backpack, Bike Light, Onesie | Badge and cart contain three, then two correct items | P1 | Positive | Automated, smoke |
| TC-13 | Checkout two products | Logged in, empty cart | Add two products; checkout; enter valid info; finish | Backpack, Fleece Jacket | Item total equals prices; total equals item total plus tax; confirmation appears | P1 | Positive | Automated, smoke |
| TC-14 | Missing first name | Cart has an item; checkout form open | Leave first name blank; submit | Last name and postal code valid | Exact first-name error; remain on form | P2 | Boundary | Automated, regression |
| TC-15 | Missing last name | Cart has an item; checkout form open | Leave last name blank; submit | First name and postal code valid | Exact last-name error; remain on form | P2 | Boundary | Automated, regression |
| TC-16 | Missing postal code | Cart has an item; checkout form open | Leave postal code blank; submit | First and last names valid | Exact postal-code error; remain on form | P2 | Boundary | Automated, regression |
| TC-17 | Logout from side menu | Logged in | Open menu; choose Logout; try inventory URL | `standard_user` | Login page returns; protected inventory requires authentication | P2 | Positive | Manual |
| TC-18 | Reset app state | Logged in with cart item | Add item; open menu; choose Reset App State | Backpack | Cart badge and item selection clear | P3 | Positive | Manual |
| TC-19 | Menu close and keyboard access | Logged in | Open menu; move focus by keyboard; close with Escape | `standard_user` | Focus is visible; menu closes without navigation | P3 | Exploratory | Manual |
| TC-20 | Verify account-specific product data | Logged in | Compare product names, images, and prices across standard and visual/problem accounts | `standard_user`, `problem_user`, `visual_user` | Each product's image and displayed price match its product data | P2 | Exploratory | Manual |
