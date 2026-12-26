const { BasePage } = require('./basePage');

class ContactPage extends BasePage {
  async open() {
    await this.goto('/contact');
    await this.byTest('contact-submit').waitFor();
  }

  async send({ firstName, lastName, email, subject, message }) {
    await this.byTest('first-name').fill(firstName);
    await this.byTest('last-name').fill(lastName);
    await this.byTest('email').fill(email);
    await this.byTest('subject').selectOption(subject);
    await this.byTest('message').fill(message);
    await this.byTest('contact-submit').click();
  }
}

module.exports = { ContactPage };
