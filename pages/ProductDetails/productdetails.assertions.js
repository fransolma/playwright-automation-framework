const { expect } = require('@playwright/test');

class ProductDetailsAssertions {
    constructor(selectors) {
        this.selectors = selectors;
    }

    async shouldDisplayProductName(productName) {

        await expect(this.selectors.productNameHeading).toBeVisible();
        await expect(this.selectors.productNameHeading).toHaveText(productName);

    }
}

module.exports = { ProductDetailsAssertions };