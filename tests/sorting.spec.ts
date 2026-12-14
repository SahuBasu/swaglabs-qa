import { test, expect } from '../fixtures/test';
import type { SortOption } from '../pages/InventoryPage';
const byName = (a: string, b: string) => a.localeCompare(b);
test.describe('product sorting', { tag: '@regression' }, () => {
    test.beforeEach(async ({ inventory }) => {
await inventory.goto();
await expect(inventory.itemNames).toHaveCount(6);
});
const nameCases: { option: SortOption; desc: boolean }[] = [
{ option: 'az', desc: false },
{ option: 'za', desc: true },
];
for (const { option, desc } of nameCases) {
test(`sort by name: ${option}`, async ({ inventory }) => {
await inventory.sortBy(option);
const names = await inventory.getNames();
const expected = [...names].sort(byName);
if (desc) expected.reverse();
expect(names).toEqual(expected);
});
}
const priceCases: { option: SortOption; desc: boolean }[] = [
{ option: 'lohi', desc: false },
{ option: 'hilo', desc: true },
];
for (const { option, desc } of priceCases) {
test(`sort by price: ${option}`, async ({ inventory }) => {
await inventory.sortBy(option);
const prices = await inventory.getPrices();
const expected = [...prices].sort((a, b) => (desc ? b - a : a - b));
expect(prices).toEqual(expected);
});
}
});
