import { type Page, type Locator } from '@playwright/test';
export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';
export class InventoryPage {
readonly title: Locator;
readonly sortSelect: Locator;
readonly itemNames: Locator;
readonly itemPrices: Locator;
readonly cartBadge: Locator;
readonly cartLink: Locator;
constructor(private readonly page: Page) {
this.title = page.getByTestId('title');
this.sortSelect = page.getByTestId('product-sort-container');
this.itemNames = page.getByTestId('inventory-item-name');
this.itemPrices = page.getByTestId('inventory-item-price');
this.cartBadge = page.getByTestId('shopping-cart-badge');
this.cartLink = page.getByTestId('shopping-cart-link');
}
async goto() {
await this.page.goto('/inventory.html');
}
async sortBy(option: SortOption) {
await this.sortSelect.selectOption(option);
}
async getNames(): Promise<string[]> {return this.itemNames.allTextContents();
}
async getPrices(): Promise<number[]> {
const texts = await this.itemPrices.allTextContents();
return texts.map((t) => Number(t.replace('$', '')));
}
// 'Sauce Labs Backpack' -> 'sauce-labs-backpack'
private slug(name: string) {
return name.toLowerCase().replace(/\s+/g, '-');
}
async addToCart(name: string) {
await this.page.getByTestId(`add-to-cart-${this.slug(name)}`).click();
}
async removeFromCart(name: string) {
await this.page.getByTestId(`remove-${this.slug(name)}`).click();
}
async priceOf(name: string): Promise<number> {
const card = this.page.getByTestId('inventory-item').filter({ hasText:
name });
const text = await card.getByTestId('inventory-item-price').textContent();
if (!text) throw new Error(`Price not found for ${name}`);
return Number(text.replace('$', ''));
}
async openCart() {
await this.cartLink.click();
}
}
