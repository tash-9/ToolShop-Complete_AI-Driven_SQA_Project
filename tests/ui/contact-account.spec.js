const { test, expect } = require('../../src/fixtures/testFixtures');
const { ContactPage } = require('../../src/pages/contactPage');
const { LoginPage } = require('../../src/pages/loginPage');
const path = require('path');

test.describe('UI contact and account', () => {
  test('FR-CON-01 contact form fields @p1', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.open();
    await expect(contact.byTest('subject')).toBeVisible();
    await expect(contact.byTest('message')).toBeVisible();
    await expect(contact.byTest('contact-submit')).toBeVisible();
  });

  test('FR-CON-05 subject options @p2', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.open();
    await expect(contact.byTest('subject')).toContainText('Customer service');
    await expect(contact.byTest('subject')).toContainText('Warranty');
  });

  test('FR-CON-02 empty contact stays on form @p1', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.open();
    await contact.byTest('contact-submit').click();
    await expect(page).toHaveURL(/contact/);
  });

  test('FR-CON-04 send valid contact message @p1', async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.open();
    await contact.send({
      firstName: 'Sqa',
      lastName: 'WeekTwo',
      email: `ui.contact.${Date.now()}@example.com`,
      subject: 'warranty',
      message: 'Please confirm the warranty period for Combination Pliers.',
    });
    await expect(page.getByText(/Thanks for your message|Thank you|success/i)).toBeVisible({ timeout: 10000 });
  });

  test('FR-ACC-01 logged-in nav shows account @p2', async ({ browser, userCreds }) => {
    const context = await browser.newContext({
      storageState: path.join(__dirname, '../../.auth/user.json'),
    });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.locator('[data-test="nav-sign-in"]')).toHaveCount(0);
    await expect(page.locator('[data-test="nav-menu"]')).toBeVisible();
    await context.close();
  });

  test('FR-AUTH-11 logout returns Sign in @p1', async ({ browser }) => {
    const context = await browser.newContext({
      storageState: path.join(__dirname, '../../.auth/user.json'),
    });
    const page = await context.newPage();
    await page.goto('/');
    await page.locator('[data-test="nav-menu"]').click();
    await page.locator('[data-test="nav-sign-out"]').click();
    await expect(page.locator('[data-test="nav-sign-in"]')).toBeVisible();
    await context.close();
  });

  test('FR-AUTH-02 login then account menu @p1', async ({ page, userCreds }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login(userCreds.email, userCreds.password);
    await expect(page.locator('[data-test="nav-menu"]')).toBeVisible();
  });
});
