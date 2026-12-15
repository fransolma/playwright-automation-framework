
const { test: base, expect } = require("@playwright/test");
const ProductApi = require("../api/product.api");

const test = base.extend({
  productsApi: async ({ request }, use) => {
    await use(new ProductApi(request));
  },
});

module.exports = { test, expect };