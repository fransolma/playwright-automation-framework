class CartInteractiveFunctions {
    constructor(selectors) {
        this.selectors = selectors;
    }

    async clickOnViewCartButton() {
        await this.selectors.viewCartLink.click();
    }

    async clickOnProceedToCheckoutButton() {
        await this.selectors.proceedToCheckoutControl.click();
    }
}

module.exports = { CartInteractiveFunctions };