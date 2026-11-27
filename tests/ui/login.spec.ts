import { test, expect } from '../../fixtures/pages';
import { PASSWORD, invalidLogins, users } from '../../data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user lands on the products page @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard, PASSWORD);
    await inventoryPage.expectLoaded();
    await expect(inventoryPage.items).toHaveCount(6);
  });

  // Data-driven negative tests: one test per row, named after the case
  for (const row of invalidLogins) {
    test(`rejects ${row.case}`, async ({ loginPage, page }) => {
      await loginPage.login(row.username, row.password);
      await loginPage.expectError(row.error);
      await expect(page).not.toHaveURL(/inventory/);
    });
  }

  test('protected page redirects to login when not signed in', async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page.getByTestId('error')).toContainText("You can only access '/inventory.html' when you are logged in");
  });
});
