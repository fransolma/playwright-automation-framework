const { expect } = require('@playwright/test');

class ProductsAssertions {
  constructor(selectors) {
    this.selectors = selectors;
  }

  async shouldDisplayProduct(productName) {
    await expect(this.selectors.productCard(productName)).toBeVisible();
  }
}

module.exports = { ProductsAssertions };