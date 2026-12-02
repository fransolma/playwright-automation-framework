const { test: base } = require('@playwright/test');
const { LoginPage } = require('../pages/Login/login.page');
const { HeaderComponent } = require('../components/Header/header.component');
const { RegistrationPage } = require('../pages/Registration/registration.page');

const test = base.extend({
  
  loginPage: async ({ page }, use) => {
  const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  headerComponent: async ({ page }, use) => {
    const headerComponent = new HeaderComponent(page);
    await use(headerComponent);
  },

  registrationPage: async ({ page }, use) => {
    const registrationPage = new RegistrationPage(page);
    await use(registrationPage);
  }

});

module.exports = { test };