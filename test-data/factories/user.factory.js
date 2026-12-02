const { randomUUID } = require('node:crypto');

/**The createUser() factory generates a unique email for each test run to avoid conflicts
 * with existing accounts. The test fills in the required fields and checks that the account
 * was created successfully. At the end, it deletes the account it created
 * to keep the test environment clean.
 *
 * createUser() is a factory function. Generates a UUID, embeds it in the mail,
 * and returns the user object, which then receives fillAccountInformation(user).
 *  */

function createUser() {
  const uniqueId = randomUUID();

  return {
    name: 'QA Test User',
    email: `qa-${uniqueId}@example.com`,
    password: `Test-${uniqueId}-A1!`,
    firstName:'Alex',
    lastName:'Morgan',
    address:'123 Test Street',
    country:'Canada',
    state:'Ontario',
    city:'Toronto',
    zipCode:'M5H 2N2',
    mobileNumber:'+1-416-555-1234'
  };
}

module.exports = { createUser };