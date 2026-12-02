class RegistrationSelectors {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.nameInput = page.locator('input[data-qa="signup-name"]');
    this.emailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');

    this.accountInformationHeading = page.getByRole("heading", {
      name: "Enter Account Information",
      exact: true,
    });

    this.passwordInput = page.locator('input[data-qa="password"]');
    this.firstNameInput = page.locator('input[data-qa="first_name"]');
    this.lastNameInput = page.locator('input[data-qa="last_name"]');
    this.addressInput = page.locator('input[data-qa="address"]');
    this.countryInput = page.locator('select[data-qa="country"]');
    this.stateInput = page.locator('input[data-qa="state"]');
    this.cityInput = page.locator('input[data-qa="city"]');
    this.zipCodeInput = page.locator('input[data-qa="zipcode"]');
    this.mobileNumberInput = page.locator('input[data-qa="mobile_number"]');
    this.createAccountButton = page.locator('button[data-qa="create-account"]');

    this.accountCreatedHeading = page.getByRole("heading", {
      name: "Account Created!",
      exact: true,
    });

    this.continueButton = page.getByRole("link", {
      name: "Continue",
      exact: true,
    });

    this.accountDeletedHeading = page.getByRole("heading", {
      name: "Account Deleted!",
      exact: true,
    });

    this.existingEmailError = page.getByText("Email Address already exist!", {
      exact: true,
    });
  }
}

module.exports = { RegistrationSelectors };
