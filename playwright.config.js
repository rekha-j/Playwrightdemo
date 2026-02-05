import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: 'html',
projects: [
  { name: 'Chromium', use: { browserName: 'chromium', headless:false } }
  //{ name: 'Firefox', use: { browserName: 'firefox',headless:false } },
]
});

