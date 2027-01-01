# Sample Bug Report (Jira Format)

> Demonstrated using an intentionally documented defect behavior in SauceDemo's `problem_user` test account — formatted to match real-world QA defect reporting standards.

---

## **BUG-001: Incorrect product thumbnail images rendered for `problem_user` on Inventory page**

| Field | Value |
|---|---|
| **Project** | SauceDemo Web Application |
| **Issue Type** | Bug |
| **Severity** | Major (Visual / Content Integrity) |
| **Priority** | High |
| **Status** | Open (Sample Report) |
| **Environment** | Desktop Chrome (Playwright Chromium), `https://www.saucedemo.com` |
| **Account Used** | `problem_user` (Password: `secret_sauce`) |

### Description
When logging in as `problem_user`, all 6 product cards on `/inventory.html` render the wrong placeholder dog image instead of each product's unique thumbnail (`Sauce Labs Backpack`, `Bike Light`, etc.), misleading shoppers during product selection.

### Steps to Reproduce
1. Navigate to `https://www.saucedemo.com/`.
2. Enter username `problem_user` and password `secret_sauce`.
3. Click **Login**.
4. Observe the product images on `/inventory.html`.

### Expected Result
Each product displays its own distinct product image matching the product title and detail page (as seen when logged in with `standard_user`).

### Actual Result
Every product card displays the identical `sl-404` dog image (`img[src*="sl-404"]`).

### Impact
Users cannot visually distinguish products on the listing page, reducing trust and increasing wrong-item additions to cart.

### Suggested Next Steps / Dev Notes
- Verify the user-role conditional mapping in the inventory image resolver component.
- Add a visual/attribute regression assertion verifying unique `img[src]` values across product cards.
