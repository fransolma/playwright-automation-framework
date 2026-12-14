const{ProductDetailsSelectors} = require('./productdetails.selectors');
const {ProductDetailsAssertions} = require('./productdetails.assertions');
const {ProductDetailsInteractiveFunctions} = require('./productdetails.interactiveFunction');

class ProductDetailsPage {
    constructor(page) {
        this.selectors = new ProductDetailsSelectors(page);
        this.assertions = new ProductDetailsAssertions(this.selectors,page);
        this.interactiveFunctions = new ProductDetailsInteractiveFunctions(this.selectors);
    }

}

module.exports = { ProductDetailsPage };