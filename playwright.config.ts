
import { defineConfig } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  fullyParallel: false,

  retries: 0,

  reporter: 'html',

  use: {

    baseURL: 'https://the-internet.herokuapp.com',

    browserName: 'chromium',

    headless: true,

    acceptDownloads: true,

    screenshot: 'only-on-failure',

    trace: 'retain-on-failure'

  }

});
