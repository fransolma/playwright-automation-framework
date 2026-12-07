class ProductsSelectors {
  constructor(page) {
    this.page = page;
    this.searchInput = page.getByPlaceholder('Search Product', { exact: true });
    this.searchButton = page.locator('#submit_search');
    this.productCards = page.locator('.product-image-wrapper');
  }

  productCard(productName) {
    const productTitle = this.page.locator('.productinfo').getByText(productName, { exact: true });

    return this.productCards.filter({ has: productTitle });
  }

  viewProductLink(productName) {
    return this.productCard(productName).getByRole('link', {
      name: /View Product/i,
    });
  }
}

module.exports = { ProductsSelectors };