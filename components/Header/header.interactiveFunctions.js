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

}

module.exports = { HeaderInteractiveFunctions };
