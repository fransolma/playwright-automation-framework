const {CheckoutSelectors} = require('./checkout.selectors');
const {CheckoutAssertions} = require('./checkout.assertions');

class CheckoutPage {
  constructor(page) {
    this.selectors = new CheckoutSelectors(page);
    this.assertions = new CheckoutAssertions(this.selectors);
  }
}

module.exports = { CheckoutPage };