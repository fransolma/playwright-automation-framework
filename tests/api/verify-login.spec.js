const {test, expect} = require('../../fixtures/api.test');

test("should return 200 when verifying login with valid credentials", async ({ verifyLoginApi }) => {
    const email = process.env.TEST_USER_EMAIL;
    const password = process.env.TEST_USER_PASSWORD;

    const response = await verifyLoginApi.verifyLogin(email, password);
    expect(response.status()).toBe(200);

    expect(await response.json()).toMatchObject({
        responseCode: 200,
        message: "User exists!",})
})

test("should return a 404 when virifying with invalid credentials", async ({verifyLoginApi})=>{
    const email = "qa-nonexistent-9472@example.com"
    const password = "qa_wrong_pass"

    const response = await verifyLoginApi.verifyLogin(email,password)
    const body = await response.json()

    expect(await body).toMatchObject({
        responseCode: 404,
        message: "User not found!",})
});

test("shoudl return 400 verifying without email parameter", async ({verifyLoginApi})=>{
    const email = ""
    const password = process.env.TEST_USER_PASSWORD

    const response = await verifyLoginApi.verifyLogin(email,password)
    const body = await response.json()

    expect(body).toMatchObject({
        responseCode:404,
        message:"User not found!",
    })
})