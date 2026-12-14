const { expect } = require('@playwright/test');

class ProductDetailsAssertions {
    constructor(selectors, page) {
        this.selectors = selectors;
        this.page = page;
    }

    async shouldDisplayProductName(productName) {

        await expect(this.selectors.productNameHeading).toBeVisible();
        await expect(this.selectors.productNameHeading).toHaveText(productName);

    }

    ProductDetailsURLIsVisible(productDetailsURL) {
        expect(this.page.url()).toContain(productDetailsURL);
    }


}

module.exports = { ProductDetailsAssertions };