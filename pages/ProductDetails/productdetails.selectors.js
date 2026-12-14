class ProductDetailsSelectors {
  constructor(page) {
    this.page = page;

    this.productNameHeading = page
      .locator(".product-information")
      .getByRole("heading", { level: 2 });

    this.addToCartButton = page
      .locator(".product-information")
      .getByRole("button", { name: /Add to cart/i });

    this.viewCartDetailsLink = page.locator("#cartModal").getByRole("link", {
      name: "View Cart",
      exact: true,
    });
  }
}

module.exports = { ProductDetailsSelectors };
