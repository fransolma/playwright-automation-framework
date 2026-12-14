const {expect} = require('@playwright/test');

class CartAssertions {
    constructor(selectors) {
        this.selectors = selectors;
    }

    async shouldDisplayProductInCart(productName) {
        await expect(this.selectors.productLink(productName)).toBeVisible();
        await expect(this.selectors.productLink(productName)).toHaveText(productName);
    }
}

module.exports = { CartAssertions };