const { test: base } = require("@playwright/test");
const { LoginPage } = require("../pages/Login/login.page");
const { RegistrationPage } = require("../pages/Registration/registration.page");
const { HeaderComponent } = require("../components/Header/header.component");
const { ProductsPage } = require("../pages/Products/products.page");
const { ProductDetailsPage } = require("../pages/ProductDetails/productdetails.page");
const { CartPage } = require("../pages/Cart/cart.page");
const { CheckoutPage } = require("../pages/Checkout/checkout.page");

/**
 * @typedef {object} PageFixtures
 * @property {LoginPage} loginPage
 * @property {RegistrationPage} registrationPage
 * @property {HeaderComponent} headerComponent
 * @property {ProductsPage} productsPage
 * @property {ProductDetailsPage} productDetailsPage
 * @property {CartPage} cartPage
 * @property {CheckoutPage} checkoutPage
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

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  productDetailsPage: async ({ page }, use) => {
    await use(new ProductDetailsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
});

module.exports = { test };
