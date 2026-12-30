// @ts-check
import { defineConfig, devices } from '@playwright/test';
/*export default defineConfig({
  testDir: './tests',
  
});
below is the example which explains why we ue export default defineConfig({})

*/

const config = {
  testDir: './tests',
  testMatch: '**/*.spec.js',
  retries :0,
  
  /* Maximum time one test can run for. */
  timeout: 30 * 1000,
  expect: {
  
    timeout: 5000
  },
  // HTML report
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {

    browserName : 'chromium',
     /*browserName : 'firefox'
     browserName : 'webkit' safari*/
     //instead of giving npx playwright test --headed in terminal, you can directly set in configuration file
    headless : false,

    //Need screenshot for every step
    screenshot: 'on',
    // detailed report
    trace: 'retain-on-failure'

    
    
    
  },


};

module.exports = config;

