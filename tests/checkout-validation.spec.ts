import { test, expect } from '../fixtures/test';
const cases = [
{ name: 'missing first name', first: '', last: 'User', zip: '110001',
error: 'Error: First Name is required' },
{ name: 'missing last name', first: 'Test', last: '', zip: '110001', error:
'Error: Last Name is required' },
{ name: 'missing postal code', first: 'Test', last: 'User', zip: '', error:
'Error: Postal Code is required' },
];
test.describe('checkout validation', { tag: '@regression' }, () => {
test.beforeEach(async ({ inventory, cart }) => {
await inventory.goto();
await inventory.addToCart('Sauce Labs Backpack');
await inventory.openCart();
await cart.checkout();
});
for (const c of cases) {
test(c.name, async ({ page, checkout }) => {
await checkout.fillInfo(c.first, c.last, c.zip);
await expect(checkout.error).toHaveText(c.error);
await expect(page).toHaveURL(/checkout-step-one/);
});
}
});
