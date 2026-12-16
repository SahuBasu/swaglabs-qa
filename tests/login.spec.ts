import { test, expect } from '../fixtures/test';
import cases from '../test-data/login-cases.json';
type LoginCase = {
name: string;
user?: string;
userEnv?: string;
pass?: string;
passEnv?: string;
expectSuccess?: boolean;
error?: string;
tag: string;
};
const resolve = (literal?: string, envKey?: string) => {
if (!envKey) return literal ?? '';
const value = process.env[envKey];
if (!value) throw new Error(`${envKey} must be set to run this login case`);
return value;
};
// Login tests must start logged out, so drop the saved session.
test.use({ storageState: { cookies: [], origins: [] } });
for (const c of cases as LoginCase[]) {
test(`login: ${c.name}`, { tag: c.tag }, async ({ page, loginPage,
inventory }) => {
await loginPage.goto();
await loginPage.login(resolve(c.user, c.userEnv), resolve(c.pass,
c.passEnv));
if (c.expectSuccess) {
await expect(page).toHaveURL(/inventory\.html/);
await expect(inventory.title).toHaveText('Products (intentional demo failure)');
} else {
await expect(loginPage.error).toHaveText(c.error!);
await expect(page).not.toHaveURL(/inventory\.html/);
}
});
}
