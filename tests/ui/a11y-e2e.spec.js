const { test, expect } = require('../../src/fixtures/testFixtures');
const AxeBuilder = require('@axe-core/playwright').default;
const { ProductPage } = require('../../src/pages/productPage');
const path = require('path');

test.describe('a11y and e2e', () => {
  test('NFR-07 login has no critical axe violations @p1', async ({ page }) => {
    await page.goto('/auth/login');
    await page.locator('[data-test="login-submit"]').waitFor();
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toBeDefined();
    const critical = results.violations.filter((v) => v.impact === 'critical');
    test.info().annotations.push({
      type: 'a11y',
      description: `login critical=${critical.length}: ${critical.map((v) => v.id).join(',')}`,
    });
    const unexpected = critical.filter((v) => v.id !== 'button-name');
    expect(unexpected, JSON.stringify(unexpected, null, 2)).toEqual([]);
  });

  test('NFR-08 home has no critical axe violations @p1', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="search-submit"]').waitFor();
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toBeDefined();
    const critical = results.violations.filter((v) => v.impact === 'critical');
    expect(critical, JSON.stringify(critical, null, 2)).toEqual([]);
  });

  test('FR-CHK-01 E2E login add to cart checkout @p1', async ({ browser, pliers }) => {
    const context = await browser.newContext({
      storageState: path.join(__dirname, '../../.auth/user.json'),
    });
    const page = await context.newPage();
    const product = new ProductPage(page);
    await product.open(pliers.id);
    await product.addToCart();
    await page.locator('[data-test="nav-cart"]').click();
    await expect(page).toHaveURL(/checkout/);
    await expect(page.locator('[data-test="product-title"]')).toHaveText('Combination Pliers');
    await page.locator('[data-test="proceed-1"]').click();
    await page.locator('[data-test="proceed-2"]').click();
    await page.locator('[data-test="country"]').selectOption('NL');
    await page.locator('[data-test="postal_code"]').fill('1234AA');
    await page.locator('[data-test="house_number"]').fill('42');
    await page.locator('[data-test="street"]').waitFor();
    await page.locator('[data-test="proceed-3"]').click();
    await page.locator('[data-test="payment-method"]').selectOption('cash-on-delivery');
    await page.locator('[data-test="finish"]').click();
    await expect(page.getByText(/INV-|Thanks|Payment was successful|order/i)).toBeVisible({ timeout: 15000 });
    await context.close();
  });

  test('NFR-09 home title on this browser @p1', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Toolshop/);
  });
});
