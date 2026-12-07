class ProductsInteractiveFunctions {
  constructor(selectors) {
    this.selectors = selectors;
  }

    async searchProduct(productName) {
        await this.selectors.searchInput.fill(productName);
        await this.selectors.searchButton.click();
    }

    async viewProduct(productName) {
        await this.selectors.viewProductLink(productName).click();
    }
}
module.exports = { ProductsInteractiveFunctions };