const {test} = require('../../fixtures/test');

test('should display the searched product', async ({ page, productsPage, headerComponent, productDetailsPage }) => {

    const productName = 'Blue Top';

    await page.goto('/');
    await headerComponent.interactiveFunctions.openProducts();
    await productsPage.interactiveFunctions.searchProduct(productName);
    await productsPage.assertions.shouldDisplayProduct(productName);
    await productsPage.interactiveFunctions.viewProduct(productName);
    await productDetailsPage.assertions.shouldDisplayProductName(productName);
});