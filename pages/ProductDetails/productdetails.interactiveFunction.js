class ProductDetailsInteractiveFunctions {
  constructor(selectors) {
    this.selectors = selectors;
  }

  async addToCart() {
    await this.selectors.addToCartButton.click();
  }

  async viewCartDetails() {
    await this.selectors.viewCartDetailsLink.click();
  }
}

module.exports = { ProductDetailsInteractiveFunctions };
