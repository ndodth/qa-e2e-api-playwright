import { expect, test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { CUSTOMER, PRODUCTS, USERS } from '../../fixtures/testData';

test.describe('Cart & Checkout E2E Flow (SauceDemo UI)', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('TC-UI-12: complete end-to-end checkout verifies subtotal + tax = total', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await inventoryPage.addToCartByName(PRODUCTS.backpack);
    await inventoryPage.addToCartByName(PRODUCTS.bikeLight);
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await cartPage.expectLoaded();
    expect(await cartPage.getItemNames()).toEqual([PRODUCTS.backpack, PRODUCTS.bikeLight]);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo(CUSTOMER);
    await checkoutPage.continue();

    const subtotal = await checkoutPage.getAmount(checkoutPage.subtotalLabel);
    const tax = await checkoutPage.getAmount(checkoutPage.taxLabel);
    const total = await checkoutPage.getAmount(checkoutPage.totalLabel);

    expect(subtotal).toBeCloseTo(39.98, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });

  test('TC-UI-13: removing an item updates cart badge and items list', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addToCartByName(PRODUCTS.backpack);
    await inventoryPage.addToCartByName(PRODUCTS.boltTShirt);
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await cartPage.expectLoaded();
    await cartPage.removeItemByName(PRODUCTS.backpack);

    await expect(inventoryPage.cartBadge).toHaveText('1');
    expect(await cartPage.getItemNames()).toEqual([PRODUCTS.boltTShirt]);
  });

  test('TC-UI-14: checkout step one validates required customer fields', async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await inventoryPage.addToCartByName(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.continue();
    await expect(checkoutPage.errorBanner).toContainText('First Name is required');

    await checkoutPage.fillCustomerInfo({ firstName: CUSTOMER.firstName, lastName: '', postalCode: '' });
    await checkoutPage.continue();
    await expect(checkoutPage.errorBanner).toContainText('Last Name is required');

    await checkoutPage.fillCustomerInfo({
      firstName: CUSTOMER.firstName,
      lastName: CUSTOMER.lastName,
      postalCode: '',
    });
    await checkoutPage.continue();
    await expect(checkoutPage.errorBanner).toContainText('Postal Code is required');
  });
});
