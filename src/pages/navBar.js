const { BasePage } = require('./basePage');

class NavBar extends BasePage {
  signIn() {
    return this.byTest('nav-sign-in');
  }

  cart() {
    return this.page.locator('[data-test="nav-cart"], [data-test="cart-quantity"]');
  }

  async openCart() {
    const cart = this.page.locator('[data-test="nav-cart"]');
    if (await cart.count()) {
      await cart.click();
      return;
    }
    await this.page.goto('/checkout');
  }
}

module.exports = { NavBar };
