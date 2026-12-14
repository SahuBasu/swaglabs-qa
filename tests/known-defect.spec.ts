import { test, expect } from '../fixtures/test';
test.use({ storageState: { cookies: [], origins: [] } });
// Known defect: see manual/bug-reports.md#bug-02
// problem_user: choosing "Name (Z to A)" does not re-order the products.
test('problem_user: sort Z to A reorders products', { tag: '@regression' },
async ({ loginPage, inventory }) => {
test.fail(); // Expected to fail until BUG-02 is fixed.
await loginPage.goto();
await loginPage.login(process.env.PROBLEM_USER!, process.env.PASSWORD!);
await expect(inventory.itemNames).toHaveCount(6);
await inventory.sortBy('za');
const names = await inventory.getNames();
expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
});