const { BasePage } = require('./basePage');

class ProductPage extends BasePage {
  async open(id) {
    await this.goto(`/product/${id}`);
    try {
      await this.byTest('product-name').waitFor({ timeout: 15000 });
    } catch {
      await this.page.reload({ waitUntil: 'domcontentloaded' });
      await this.byTest('product-name').waitFor({ timeout: 15000 });
    }
  }

  name() {
    return this.byTest('product-name');
  }

  price() {
    return this.byTest('unit-price');
  }

  quantity() {
    return this.byTest('quantity');
  }

  async addToCart() {
    await this.byTest('add-to-cart').click();
  }
}

module.exports = { ProductPage };
