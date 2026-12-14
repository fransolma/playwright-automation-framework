const {CartSelectors} = require('./cart.selectors');
const {CartAssertions} = require('./cart.assertions');
const {CartInteractiveFunctions} = require('./cart.interactiveFunctions');

class CartPage {
    constructor(page) {
        this.selectors = new CartSelectors(page);
        this.assertions = new CartAssertions(this.selectors);
        this.interactiveFunctions = new CartInteractiveFunctions(this.selectors);
    }
}

module.exports = { CartPage };