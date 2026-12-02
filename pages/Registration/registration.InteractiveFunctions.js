class RegistrationInteractiveFunctions {
    constructor(selectors) {
        this.selectors = selectors;
    }

    async startRegistration(user) {
        await this.selectors.nameInput.fill(user.name);
        await this.selectors.emailInput.fill(user.email);
        await this.selectors.signupButton.click();
    }

    async fillAccountInformation(user) {
        await this.selectors.passwordInput.fill(user.password);
        await this.selectors.firstNameInput.fill(user.firstName);
        await this.selectors.lastNameInput.fill(user.lastName);
        await this.selectors.addressInput.fill(user.address);
        await this.selectors.countryInput.selectOption({ label: user.country });
        await this.selectors.stateInput.fill(user.state);
        await this.selectors.cityInput.fill(user.city);
        await this.selectors.zipCodeInput.fill(user.zipCode);
        await this.selectors.mobileNumberInput.fill(user.mobileNumber);


    }
    async submitAccountInformation() {
        await this.selectors.createAccountButton.click();
    }

    async continueAfterAccountCreation() {
        await this.selectors.continueButton.click();
    }


}

module.exports = { RegistrationInteractiveFunctions };