const { BasePage } = require('./basePage');

class LoginPage extends BasePage {
  async open() {
    await this.goto('/auth/login');
    await this.byTest('login-submit').waitFor();
  }

  async login(email, password) {
    await this.byTest('email').fill(email);
    await this.byTest('password').fill(password);
    await this.byTest('login-submit').click();
  }

  error() {
    return this.byTest('login-error');
  }
}

module.exports = { LoginPage };
