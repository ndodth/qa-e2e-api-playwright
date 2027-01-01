import { expect, test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { PRODUCTS, USERS } from '../../fixtures/testData';

test.describe('Inventory & Sorting (SauceDemo UI)', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('TC-UI-08: products sort alphabetically Z to A', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortBy('za');
    const actual = await inventoryPage.getProductNames();
    const expected = [...actual].sort((a, b) => b.localeCompare(a));

    expect(actual).toEqual(expected);
  });

  test('TC-UI-09: products sort by price low to high', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortBy('lohi');
    const actual = await inventoryPage.getProductPrices();
    const expected = [...actual].sort((a, b) => a - b);

    expect(actual).toEqual(expected);
  });

  test('TC-UI-10: products sort by price high to low', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.sortBy('hilo');
    const actual = await inventoryPage.getProductPrices();
    const expected = [...actual].sort((a, b) => b - a);

    expect(actual).toEqual(expected);
  });

  test('TC-UI-11: product detail page displays matching item name and price', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.openProductByName(PRODUCTS.backpack);
    await expect(page).toHaveURL(/.*inventory-item\.html\?id=/);
    await expect(page.locator('[data-test="back-to-products"]')).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(PRODUCTS.backpack);
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText('$29.99');
  });
});
