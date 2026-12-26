class BasePage {
  constructor(page) {
    this.page = page;
  }

  byTest(id) {
    return this.page.locator(`[data-test="${id}"]`);
  }

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }
}

module.exports = { BasePage };
