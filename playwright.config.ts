import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/api',

  fullyParallel: true,

  reporter: 'html',

  use: {
    baseURL: 'https://jsonplaceholder.typicode.com',
    extraHTTPHeaders: {
      Accept: 'application/json',
    },
  },
});