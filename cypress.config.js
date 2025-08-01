const { defineConfig } = require('cypress');
require('dotenv').config();

module.exports = defineConfig({
   projectId: "5dehgt",
  e2e: {
    baseUrl: process.env.login_url || 'https://opensource-demo.orangehrmlive.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    env: {
      login_url: '/login',
      dashboard_url: '/dashboard',
    },
    setupNodeEvents(on, config) {
      // Mochawesome Reporting Setup
      require('cypress-mochawesome-reporter/plugin')(on);

      return config; // This makes sure Cypress gets the updated configuration
    },
  },
  // retries: {
  //   runMode: 2,
  //   openMode: 1,
  // },
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'mochawesome-report',
    overwrite: false,
    html: true,
    json: true,
    charts: true,
  },
  video: true, //  Useful for Cypress Cloud insights
  screenshotsFolder: 'cypress/screenshots',
  videosFolder: 'cypress/videos',
});