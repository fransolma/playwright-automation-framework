

const { test } = require("../../fixtures/test");
const { createUser } = require("../../test-data/factories/user.factory");

test("should create and delete a new user account", async ({
  loginPage,
  registrationPage,
  headerComponent,
}) => {
  
  const user = createUser();
  
  await loginPage.interactiveFunctions.navigateToLogin();

  await registrationPage.interactiveFunctions.startRegistration(user);

  await registrationPage.assertions.shouldDisplayAccountInformationHeading();
  await registrationPage.interactiveFunctions.fillAccountInformation(user);
  await registrationPage.interactiveFunctions.submitAccountInformation();

  await registrationPage.assertions.shouldDisplayAccountCreatedHeading();

  await registrationPage.interactiveFunctions.continueAfterAccountCreation();

  await headerComponent.assertions.shouldDisplayLoggedInUser(user.name);
  await headerComponent.interactiveFunctions.deleteAccount();

  await registrationPage.assertions.shouldDisplayAccountDeletedHeading();
});

test("should reject registration with an existing email address", async ({
  loginPage,
  registrationPage,
  headerComponent,
}) => {
  const user = createUser();

  await loginPage.interactiveFunctions.navigateToLogin();

  await registrationPage.interactiveFunctions.startRegistration(user);

  await registrationPage.assertions.shouldDisplayAccountInformationHeading();
  await registrationPage.interactiveFunctions.fillAccountInformation(user);
  await registrationPage.interactiveFunctions.submitAccountInformation();

  await registrationPage.assertions.shouldDisplayAccountCreatedHeading();

  await registrationPage.interactiveFunctions.continueAfterAccountCreation();
  await headerComponent.assertions.shouldDisplayLoggedInUser(user.name);
  await headerComponent.interactiveFunctions.logout();

  try {
    await loginPage.interactiveFunctions.navigateToLogin();
    await registrationPage.interactiveFunctions.startRegistration(user);
    await registrationPage.assertions.shouldDisplayExistingEmailError();
  } finally {
    await loginPage.interactiveFunctions.navigateToLogin();
    await loginPage.interactiveFunctions.login(user.email, user.password);
    await headerComponent.assertions.shouldDisplayLoggedInUser(user.name);
    await headerComponent.interactiveFunctions.deleteAccount();
    await registrationPage.assertions.shouldDisplayAccountDeletedHeading();
  }
});
