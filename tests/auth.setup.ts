import { test as setup, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { LoginPage } from '../pages/loginpage.ts';
import { AUTH_FILE } from '../playwright.config';
setup('authenticate as standard_user', { tag: ['@smoke', '@regression'] }, async ({ page }) => {
const user = process.env.STANDARD_USER;
const pass = process.env.PASSWORD;
if (!user || !pass) throw new Error('STANDARD_USER and PASSWORD must be set');
const login = new LoginPage(page);
await login.goto();
await login.login(user, pass);
await expect(page).toHaveURL(/inventory\.html/);
// Saves cookies + localStorage so other tests start logged in.
await mkdir(dirname(AUTH_FILE), { recursive: true });
await page.context().storageState({ path: AUTH_FILE });
});
