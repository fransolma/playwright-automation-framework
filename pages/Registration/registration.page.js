const {RegistrationSelectors} = require('./registration.selectors');
const {RegistrationInteractiveFunctions} = require('./registration.InteractiveFunctions');
const {RegistrationAssertions} = require('./registration.assertions');

class RegistrationPage {
    constructor(page) {
        this.selectors =  new RegistrationSelectors(page);
        this.interactiveFunctions = new RegistrationInteractiveFunctions(this.selectors);
        this.assertions = new RegistrationAssertions(this.selectors);
    }
}

module.exports = { RegistrationPage };