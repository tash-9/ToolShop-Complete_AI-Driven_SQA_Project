const { test, expect } = require('../../src/fixtures/testFixtures');
const { LoginPage } = require('../../src/pages/loginPage');

test.describe('UI auth', () => {
  test('FR-AUTH-01 login page fields @p1', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await expect(login.byTest('email')).toBeVisible();
    await expect(login.byTest('password')).toBeVisible();
    await expect(login.byTest('login-submit')).toBeVisible();
  });

  test('FR-AUTH-03 invalid login message @p1', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('nobody@example.com', 'WrongPass1!');
    await expect(login.error()).toHaveText('Invalid email or password');
  });

  test('FR-AUTH-04 empty login stays on page @p1', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.byTest('login-submit').click();
    await expect(page).toHaveURL(/auth\/login/);
  });

  test('FR-AUTH-02 valid login @p1', async ({ page, userCreds }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login(userCreds.email, userCreds.password);
    await expect(page).not.toHaveURL(/auth\/login/);
  });

  test('FR-AUTH-05 register link @p1', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.byTest('register-link').click();
    await expect(page).toHaveURL(/auth\/register/);
    await expect(page.getByText('Customer registration')).toBeVisible();
  });

  test('FR-AUTH-10 forgot password link @p2', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.byTest('forgot-password-link').click();
    await expect(page).toHaveURL(/forgot-password/);
  });

  test('FR-AUTH-12 password is masked @p3', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await expect(login.byTest('password')).toHaveAttribute('type', 'password');
  });

  test('NFR-12 login-error locator @p1', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login('nobody@example.com', 'WrongPass1!');
    await expect(login.error()).toBeVisible();
  });
});
