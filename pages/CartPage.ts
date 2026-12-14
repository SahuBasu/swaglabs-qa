import { type Page, type Locator } from '@playwright/test';
export class CartPage {
readonly itemNames: Locator;
readonly checkoutButton: Locator;
constructor(private readonly page: Page) {
this.itemNames = page.getByTestId('inventory-item-name');
this.checkoutButton = page.getByTestId('checkout');
}
async remove(name: string) {
const slug = name.toLowerCase().replace(/\s+/g, '-');
await this.page.getByTestId(`remove-${slug}`).click();
}
async checkout() {
await this.checkoutButton.click();
}
}