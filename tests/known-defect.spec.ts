import { test, expect } from '../fixtures/test';
test.use({ storageState: { cookies: [], origins: [] } });
// Known defect BUG-02: see [manual/bug-reports.md#bug-02-problem_user-name-z-to-a-sort-does-not-reorder](../manual/bug-reports.md#bug-02-problem_user-name-z-to-a-sort-does-not-reorder).
test('problem_user: sort Z to A reorders products', { tag: '@regression' },
async ({ page, loginPage, inventory }) => {
const user = process.env.PROBLEM_USER;
const pass = process.env.PASSWORD;
if (!user || !pass) throw new Error('PROBLEM_USER and PASSWORD must be set');
await loginPage.goto();
await loginPage.login(user, pass);
await expect(page).toHaveURL(/inventory\.html/);
await expect(inventory.title).toHaveText('Products');
await inventory.goto();
await expect(inventory.itemNames).toHaveCount(6);
await inventory.sortBy('za');
const names = await inventory.getNames();
test.fail(); // Only the known sorting comparison is expected to fail.
expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
});
