const { expect } = require("@playwright/test");

class CheckoutAssertions {
  constructor(selectors) {
    this.selectors = selectors;
  }

  async shouldDisplayOrderReview(productName) {
    await expect(this.selectors.reviewOrderHeading).toBeVisible();
    await expect(this.selectors.productLink(productName)).toBeVisible({ timeout: 5000 });
  }
}

module.exports = { CheckoutAssertions };
