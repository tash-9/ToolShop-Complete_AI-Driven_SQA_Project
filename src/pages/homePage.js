const { BasePage } = require('./basePage');

class HomePage extends BasePage {
  async open() {
    await this.goto('/');
    await this.byTest('search-submit').waitFor();
    await this.productNames().first().waitFor();
  }

  productNames() {
    return this.byTest('product-name');
  }

  productPrices() {
    return this.byTest('product-price');
  }

  async search(term) {
    await this.byTest('search-query').fill(term);
    await this.byTest('search-submit').click();
    await this.page.waitForTimeout(800);
  }

  async resetSearch() {
    await this.byTest('search-reset').click();
    await this.productNames().first().waitFor();
  }

  async sortBy(value) {
    await this.byTest('sort').selectOption(value);
    await this.page.waitForTimeout(800);
    await this.productNames().first().waitFor();
  }

  async filterCategoryByLabel(label) {
    await this.page.getByLabel(label, { exact: true }).check();
    await this.page.waitForTimeout(800);
    await this.productNames().first().waitFor();
  }

  async nextPage() {
    const first = await this.productNames().first().textContent();
    await this.byTest('pagination-next').click();
    await this.page.waitForFunction(
      (previous) => {
        const el = document.querySelector('[data-test="product-name"]');
        return el && el.textContent && el.textContent.trim() !== previous.trim();
      },
      first,
      { timeout: 10000 }
    );
  }

  async openProductByName(name) {
    await this.page.getByRole('link', { name: new RegExp(name) }).first().click();
  }
}

module.exports = { HomePage };
