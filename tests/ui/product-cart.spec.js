const { test, expect } = require('../../src/fixtures/testFixtures');
const { ProductPage } = require('../../src/pages/productPage');
const { HomePage } = require('../../src/pages/homePage');

test.describe('UI product and cart', () => {
  test('FR-PROD-01 open Combination Pliers @p1', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.openProductByName('Combination Pliers');
    const product = new ProductPage(page);
    await expect(product.name()).toHaveText('Combination Pliers');
    await expect(product.price()).toContainText('14.15');
  });

  test('FR-PROD-02 brand and description @p1', async ({ page, pliers }) => {
    const product = new ProductPage(page);
    await product.open(pliers.id);
    await expect(page.getByText('ForgeFlex Tools')).toBeVisible();
    await expect(product.byTest('product-description')).toContainText('combination pliers');
  });

  test('FR-PROD-05 quantity starts at 1 @p1', async ({ page, pliers }) => {
    const product = new ProductPage(page);
    await product.open(pliers.id);
    await expect(product.quantity()).toHaveValue('1');
  });

  test('FR-PROD-03 specifications visible @p2', async ({ page, pliers }) => {
    const product = new ProductPage(page);
    await product.open(pliers.id);
    await expect(page.getByText('Handle Material')).toBeVisible();
    await expect(page.getByText('Weight')).toBeVisible();
  });

  test('FR-PROD-04 related products @p2', async ({ page, pliers }) => {
    const product = new ProductPage(page);
    await product.open(pliers.id);
    await expect(page.getByText('Related products')).toBeVisible();
    await expect(page.getByRole('link', { name: /Pliers/ }).first()).toBeVisible();
  });

  test('FR-CART-01 add to cart @p1', async ({ page, pliers }) => {
    const product = new ProductPage(page);
    await product.open(pliers.id);
    await product.addToCart();
    await expect(page.locator('[data-test="nav-cart"]')).toBeVisible();
  });

  test('FR-PROD-05 increase quantity @p1', async ({ page, pliers }) => {
    const product = new ProductPage(page);
    await product.open(pliers.id);
    await product.byTest('increase-quantity').click();
    await expect(product.quantity()).toHaveValue('2');
  });

  test('FR-CART-01 cart page shows product @p1', async ({ page, pliers }) => {
    const product = new ProductPage(page);
    await product.open(pliers.id);
    await product.addToCart();
    await page.locator('[data-test="nav-cart"]').click();
    await expect(page.locator('[data-test="product-title"]')).toHaveText('Combination Pliers');
  });
});
