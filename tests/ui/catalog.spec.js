const { test, expect } = require('../../src/fixtures/testFixtures');
const { HomePage } = require('../../src/pages/homePage');

test.describe('UI catalog', () => {
  test('FR-CAT-01 home lists products @p1', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(home.productNames().first()).toBeVisible();
    await expect(home.productPrices().first()).toBeVisible();
  });

  test('FR-CAT-03 search pliers @p1', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.search('pliers');
    await expect(page.getByText('Combination Pliers')).toBeVisible();
  });

  test('FR-CAT-03 nonsense search hides seed product @p1', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.search('zzzxxyyqq');
    await expect(page.getByText('Combination Pliers')).toHaveCount(0);
  });

  test('FR-CAT-06 sort price low to high @p1', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.sortBy('price,asc');
    await expect.poll(async () => {
      const texts = await home.productPrices().allTextContents();
      const prices = texts.map((t) => Number(t.replace(/[^0-9.]/g, '')));
      return prices.every((price, i) => i === 0 || prices[i - 1] <= price);
    }).toBeTruthy();
    const texts = await home.productPrices().allTextContents();
    const prices = texts.map((t) => Number(t.replace(/[^0-9.]/g, '')));
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('FR-CAT-02 pagination next @p1', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    const first = await home.productNames().first().textContent();
    await home.nextPage();
    const after = await home.productNames().first().textContent();
    expect(after).not.toBe(first);
  });

  test('FR-CAT-08 filter Pliers @p1', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.filterCategoryByLabel('Pliers');
    await expect(page.getByText('Combination Pliers')).toBeVisible();
  });

  test('FR-CAT-12 out of stock label @p1', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.search('Long Nose Pliers');
    await expect(page.locator('[data-test="out-of-stock"]').first()).toBeVisible();
  });

  test('FR-CAT-05 sort name A-Z @p2', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.sortBy('name,asc');
    const names = await home.productNames().allTextContents();
    const sorted = [...names].sort((a, b) => a.localeCompare(b));
    expect(names).toEqual(sorted);
  });

  test('FR-CAT-09 brand filter ForgeFlex @p2', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await page.getByLabel('ForgeFlex Tools').check();
    await expect(home.productNames().first()).toBeVisible();
  });

  test('FR-CAT-10 eco filter toggles @p2', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    const eco = page.locator('[data-test="eco-friendly-filter"]');
    await eco.check();
    await expect(eco).toBeChecked();
  });

  test('FR-CAT-04 reset search @p2', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.search('pliers');
    await home.resetSearch();
    await expect(home.productNames().first()).toBeVisible();
  });

  test('FR-CAT-13 categories menu @p2', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await page.locator('[data-test="nav-categories"]').click();
    await expect(page.locator('[data-test="nav-hand-tools"]')).toBeVisible();
    await expect(page.locator('[data-test="nav-power-tools"]')).toBeVisible();
  });

  test('FR-CAT-07 CO2 sort options @p3', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(page.locator('[data-test="sort"]')).toContainText('CO');
  });
});
