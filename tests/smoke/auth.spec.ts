import { test, expect } from '@fixtures/testFixtures';

test.describe('Authentication @smoke', () => {
  test('should sign in with valid standard user credentials', async ({ loginPage, page }) => {
    await loginPage.open();
    await loginPage.login('standard_user', 'secret_sauce');

    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test('should display error banner for locked out user', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login('locked_out_user', 'secret_sauce');

    await loginPage.expectErrorMessage('Sorry, this user has been locked out.');
  });
});
