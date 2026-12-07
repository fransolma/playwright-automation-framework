class HeaderSelectors {
  constructor(page) {
    this.loggedInUser = page.getByText("Logged in as", { exact: false });
    this.logoutLink = page.locator('a[href="/logout"]');

    this.deleteAccountLink = page.locator('a[href="/delete_account"]');
    this.productsLink = page.locator('a[href="/products"]');
  }
}

module.exports = { HeaderSelectors };
