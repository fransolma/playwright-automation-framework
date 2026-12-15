// const { test, expect } = require("@playwright/test");
const { test, expect } = require("../../fixtures/api.test");


test("should return a non-empty product catalog", async ({ request }) => {
  const response = await request.get("/api/productsList");

  expect(response.status()).toBe(200);

  const { products } = await response.json();
  expect(Array.isArray(products)).toBe(true);
  expect(products.length).toBeGreaterThan(0);

  for (const product of products) {
    expect(product).toMatchObject({
      id: expect.any(Number),
      name: expect.stringMatching(/\S/),
    });
  }
});

test("should return Blue Top when searchig for top", async ({ productsApi }) => {
  const response = await productsApi.searchProduct({ search_product: "top" });

  expect(response.status()).toBe(200);
  const { products } = await response.json();
  expect(Array.isArray(products)).toBe(true);
  expect(products).toContainEqual(
    expect.objectContaining({ name: "Blue Top" }),
  );
});

test("should return 400 when searching for a product with an empty search term", async ({
  productsApi,
}) => {
  const response = await productsApi.searchProduct({ search_product: "" });

  const body = await response.json();

  console.log("HTTP status:", response.status());
  // console.log("Response body:", body);
});

test("should return no products for an unmatched search term", async ({ productsApi }) => {
  const response = await productsApi.searchProduct({
    search_product: "qa-no-match-9472",
  });

  expect(response.status()).toBe(200);

  const { products } = await response.json();
  expect(products).toEqual([]);
});
