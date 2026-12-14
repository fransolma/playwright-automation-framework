class CheckoutSelectors {
  constructor(page) {
    this.page = page;
    this.reviewOrderHeading = page.getByRole("heading", {
      name: "Review Your Order",
      level: 2,
      exact: true,
    });
  }

  productLink(productName) {
    return this.page.getByRole("link", {
      name: productName,
      exact: true,
    });
  }
}

module.exports = { CheckoutSelectors };
