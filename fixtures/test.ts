import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage.ts';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
type Pages = {
loginPage: LoginPage;
inventory: InventoryPage;
cart: CartPage;
checkout: CheckoutPage;
};
export const test = base.extend<Pages>({
loginPage: async ({ page }, use) => use(new LoginPage(page)),
inventory: async ({ page }, use) => use(new InventoryPage(page)),
cart: async ({ page }, use) => use(new CartPage(page)),
checkout: async ({ page }, use) => use(new CheckoutPage(page)),
});
export { expect };