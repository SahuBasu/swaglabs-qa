import { type Page, type Locator } from '@playwright/test';
export class CheckoutPage {
readonly firstName: Locator;
readonly lastName: Locator;
readonly postalCode: Locator;
readonly continueButton: Locator;
readonly finishButton: Locator;
readonly error: Locator;
readonly itemPrices: Locator;
readonly subtotal: Locator;
readonly tax: Locator;
readonly total: Locator;
readonly completeHeader: Locator;
constructor(private readonly page: Page) {
this.firstName = page.getByTestId('firstName');this.lastName = page.getByTestId('lastName');
this.postalCode = page.getByTestId('postalCode');
this.continueButton = page.getByTestId('continue');
this.finishButton = page.getByTestId('finish');
this.error = page.getByTestId('error');
this.itemPrices = page.getByTestId('inventory-item-price');
this.subtotal = page.getByTestId('subtotal-label');
this.tax = page.getByTestId('tax-label');
this.total = page.getByTestId('total-label');
this.completeHeader = page.getByTestId('complete-header');
}
async fillInfo(first: string, last: string, zip: string) {
await this.firstName.fill(first);
await this.lastName.fill(last);
await this.postalCode.fill(zip);
await this.continueButton.click();
}
// 'Item total: $39.98' -> 39.98
static money(text: string | null): number {
const match = text?.match(/\$([\d.]+)/);
if (!match) throw new Error(`No amount found in: ${text}`);
return Number(match[1]);
}
}
