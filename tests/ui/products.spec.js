const { test } = require("../../fixtures/test");

test("should add a searched product to the cart", async ({
  page,
  productsPage,
  headerComponent,
  productDetailsPage,
  cartPage,
}) => {
  const productName = "Blue Top";

  await page.goto("/");
  await headerComponent.interactiveFunctions.openProducts();
  await productsPage.interactiveFunctions.searchProduct(productName);
  await productsPage.assertions.shouldDisplayProduct(productName);
  await productsPage.interactiveFunctions.viewProduct(productName);

  productDetailsPage.assertions.ProductDetailsURLIsVisible("product_details");
  await productDetailsPage.assertions.shouldDisplayProductName(productName);

  await productDetailsPage.interactiveFunctions.addToCart();
  await cartPage.interactiveFunctions.clickOnViewCartButton();
  await cartPage.assertions.shouldDisplayProductInCart(productName);

  // Checkout coverage deferred. Add the checkoutPage fixture when resuming.
  // await cartPage.interactiveFunctions.clickOnProceedToCheckoutButton();
  // await checkoutPage.assertions.shouldDisplayOrderReview(productName);
});
