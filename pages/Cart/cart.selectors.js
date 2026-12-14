class CartSelectors {
  constructor(page) {
    this.page = page;

    this.cartTable = page.locator("#cart_info_table");

    this.productLink = (productName) => {
      return this.cartTable.getByRole("link", {
        name: productName,
        exact: true,
      });
    };

    this.viewCartLink = page.locator("#cartModal").getByRole("link", {
      name: "View Cart",
      exact: true,
    });

    this.proceedToCheckoutControl = page.getByText("Proceed To Checkout", {
      exact: true,
    });
  }
}

module.exports = { CartSelectors };
