import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Load .env locally. In CI the values come from GitHub secrets/env.
dotenv.config();
export const AUTH_FILE = 'playwright/.auth/standard_user.json';
export default defineConfig({
testDir: './tests',
fullyParallel: true,
forbidOnly: !!process.env.CI,
retries: process.env.CI ? 2 : 0,
workers: process.env.CI ? 2 : undefined,
reporter: process.env.CI
? [['html', { open: 'never' }], ['github'], ['list']]
: [['html', { open: 'never' }], ['list']],
use: {
baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
testIdAttribute: 'data-test',
trace: 'retain-on-failure',
screenshot: 'only-on-failure',
},
projects: [
{ name: 'setup', testMatch: /.*\.setup\.ts/ },
{
name: 'chromium',
use: { ...devices['Desktop Chrome'], storageState: AUTH_FILE },
dependencies: ['setup'],
},
// {
// name: 'firefox',
// use: { ...devices['Desktop Firefox'], storageState: AUTH_FILE },
// dependencies: ['setup'],
// },
],
})