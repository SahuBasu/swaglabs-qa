import { test, expect } from '../fixtures/test';
const products = ['Sauce Labs Backpack', 'Sauce Labs Bike Light', 'Sauce Labs Onesie'];
test('cart: add three, remove one', { tag: '@smoke' }, async ({ inventory,
cart }) => {
await inventory.goto();
for (const p of products) await inventory.addToCart(p);
await expect(inventory.cartBadge).toHaveText('3');
await inventory.openCart();
await expect(cart.itemNames).toHaveText(products);
await cart.remove(products[1]);
await expect(inventory.cartBadge).toHaveText('2');
await expect(cart.itemNames).toHaveText([products[0], products[2]]);
});
