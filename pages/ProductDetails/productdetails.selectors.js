class ProductDetailsSelectors {
    constructor(page) {
        this.page = page;

        this.productNameHeading = page.locator('.product-information').getByRole('heading', { level: 2 });

    }
}

module.exports = { ProductDetailsSelectors };