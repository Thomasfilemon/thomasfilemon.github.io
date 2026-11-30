import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir:'./tests',
  use:{ launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ? {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {}, baseURL:'http://127.0.0.1:4321' },
  projects:[{name:'desktop',use:{...devices['Desktop Chrome']}},{name:'mobile',use:{...devices['iPhone 13'],defaultBrowserType:'chromium'}}],
  webServer:{ command:'python3 -m http.server 4321 --bind 127.0.0.1 --directory dist', url:'http://127.0.0.1:4321', reuseExistingServer:false },
});
