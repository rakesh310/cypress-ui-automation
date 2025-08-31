const { defineConfig } = require("cypress");
require("dotenv").config({ path: `.env.${process.env.ENV || 'qa'}` });

module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL,
    env: {
      username: process.env.USERNAME,
      password: process.env.PASSWORD
    },
    setupNodeEvents(on, config) {
      // Custom event listeners can be added here
    }
  }
});
