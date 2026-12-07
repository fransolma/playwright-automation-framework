const {ProductsSelectors} = require('./products.selectors');
const {ProductsInteractiveFunctions} = require('./products.interactiveFunctions');
const {ProductsAssertions} = require('./products.assertions');

class ProductsPage {
    constructor(page) {
        this.selectors =  new ProductsSelectors(page);
        this.interactiveFunctions = new ProductsInteractiveFunctions(this.selectors);
        this.assertions = new ProductsAssertions(this.selectors);
    }

    }

module.exports = { ProductsPage };