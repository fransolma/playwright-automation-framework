const { test: base } = require("@playwright/test");
const { LoginPage } = require("../pages/Login/login.page");
const { RegistrationPage } = require("../pages/Registration/registration.page");
const { HeaderComponent } = require("../components/Header/header.component");

/**
 * @typedef {object} PageFixtures
 * @property {LoginPage} loginPage
 * @property {RegistrationPage} registrationPage
 * @property {HeaderComponent} headerComponent
 */

/**
 * @type {import('@playwright/test').TestType<
 *   import('@playwright/test').PlaywrightTestArgs &
 *   import('@playwright/test').PlaywrightTestOptions &
 *   PageFixtures,
 *   import('@playwright/test').PlaywrightWorkerArgs &
 *   import('@playwright/test').PlaywrightWorkerOptions
 * >}
 */

const test = base.extend({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },

  headerComponent: async ({ page }, use) => {
    await use(new HeaderComponent(page));
  },
});

module.exports = { test };
