import { test, expect } from '../fixtures/test';
import { CheckoutPage } from '../pages/CheckoutPage';
test('checkout: two products, totals add up', { tag: '@smoke' }, async ({
inventory, cart, checkout }) => {
const picks = ['Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'];
await inventory.goto();
let expectedItemTotal = 0;
for (const p of picks) {
expectedItemTotal += await inventory.priceOf(p);
await inventory.addToCart(p);
}
await inventory.openCart();
await cart.checkout();
await checkout.fillInfo('Test', 'User', '110001');
const itemTotal = CheckoutPage.money(await
checkout.subtotal.textContent());
const tax = CheckoutPage.money(await checkout.tax.textContent());
const total = CheckoutPage.money(await checkout.total.textContent());
// toBeCloseTo avoids floating point issues like 0.1 + 0.2.
expect(itemTotal).toBeCloseTo(expectedItemTotal, 2);
expect(total).toBeCloseTo(itemTotal + tax, 2);
await checkout.finishButton.click();
await expect(checkout.completeHeader).toHaveText('Thank you for your order!');
});
