const { expect } = require('@playwright/test');

class RegistrationAssertions {
  /**
   * @param {import('./registration.selectors').RegistrationSelectors} selectors
   */
  constructor(selectors) {
    this.selectors = selectors;
  }

  async shouldDisplayAccountInformationHeading() {
    await expect(this.selectors.accountInformationHeading).toBeVisible();
  }

  async shouldDisplayAccountCreatedHeading(){
    await expect(this.selectors.accountCreatedHeading).toBeVisible();
  }

  async shouldDisplayAccountDeletedHeading(){
    await expect(this.selectors.accountDeletedHeading).toBeVisible();
  }

  async shouldDisplayExistingEmailError() {
    await expect(this.selectors.existingEmailError).toBeVisible();
  }

}

module.exports = { RegistrationAssertions };