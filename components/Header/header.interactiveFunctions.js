class HeaderInteractiveFunctions {
  constructor(selectors) {
    this.selectors = selectors;
  }

  async logout() {
    await this.selectors.logoutLink.click();
  }

  deleteAccount() {
    return this.selectors.deleteAccountLink.click();
  }

  async openProducts() {
    await this.selectors.productsLink.click();
  }
}

module.exports = { HeaderInteractiveFunctions };
