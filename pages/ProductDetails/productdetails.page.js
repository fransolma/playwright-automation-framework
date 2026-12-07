const{ProductDetailsSelectors} = require('./productdetails.selectors');
const {ProductDetailsAssertions} = require('./productdetails.assertions');

class ProductDetailsPage {
    constructor(page) {
        this.selectors = new ProductDetailsSelectors(page);
        this.assertions = new ProductDetailsAssertions(this.selectors);
    }

}

module.exports = { ProductDetailsPage };