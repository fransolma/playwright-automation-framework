
const { test: base, expect } = require("@playwright/test");
const ProductApi = require("../api/product.api");
const VerifyLoginApi = require("../api/verifyLogin.api");

const test = base.extend({
  productsApi: async ({ request }, use) => {
    await use(new ProductApi(request));
  },

  verifyLoginApi: async ({ request }, use) => {
    await use(new VerifyLoginApi(request));
  }
});

module.exports = { test, expect };