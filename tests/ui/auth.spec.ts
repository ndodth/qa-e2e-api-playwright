import { expect, test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { USERS } from '../../fixtures/testData';

test.describe('Authentication (SauceDemo UI)', () => {
  test('TC-UI-01: standard user can log in and view inventory', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('TC-UI-02: locked out user sees locked-out error banner', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.lockedOut.username, USERS.lockedOut.password);
    await loginPage.expectErrorMessage('Sorry, this user has been locked out.');
  });

  test('TC-UI-03: invalid credentials show mismatch error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.invalid.username, USERS.invalid.password);
    await loginPage.expectErrorMessage('Username and password do not match');
  });

  test('TC-UI-04: empty username shows required field error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('', USERS.standard.password);
    await loginPage.expectErrorMessage('Username is required');
  });

  test('TC-UI-05: empty password shows required field error', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, '');
    await loginPage.expectErrorMessage('Password is required');
  });

  test('TC-UI-06: unauthenticated user is blocked from inventory route', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await page.goto('/inventory.html');
    await expect(page).toHaveURL(/\/$/);
    await loginPage.expectErrorMessage("You can only access '/inventory.html' when you are logged in.");
  });

  test('TC-UI-07: logged-in user can log out cleanly', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.expectLoaded();
    await inventoryPage.logout();

    await expect(page).toHaveURL(/\/$/);
    await expect(loginPage.loginButton).toBeVisible();
  });
});
