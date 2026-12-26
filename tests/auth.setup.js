const { test: setup, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { ToolshopApi, uniqueUserPayload } = require('../src/api/toolshopApi');
const { config } = require('../src/config');

const authDir = path.join(__dirname, '../.auth');
const authFile = path.join(authDir, 'user.json');
const credsFile = path.join(authDir, 'credentials.json');

async function registerWithRetry(api) {
  let last;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const payload = uniqueUserPayload();
    last = await api.register(payload);
    if (last.res.status() === 201) {
      return { payload, registered: last };
    }
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  return { payload: null, registered: last };
}

async function assertAppShell(page) {
  const challenge = page.getByRole('heading', { name: /security verification/i });
  if (await challenge.isVisible().catch(() => false)) {
    throw new Error(
      'The UI showed a Cloudflare bot check instead of Toolshop. GitHub-hosted runners cannot use the public site; CI must start the local Docker stack.'
    );
  }
}

setup('register or reuse user and save storage', async ({ page }) => {
  fs.mkdirSync(authDir, { recursive: true });
  const api = await ToolshopApi.create();

  let email = config.userEmail;
  let password = config.userPassword;
  let userId = null;

  if ((!email || !password) && fs.existsSync(credsFile)) {
    const saved = JSON.parse(fs.readFileSync(credsFile, 'utf8'));
    const probe = await api.login(saved.email, saved.password);
    if (probe.res.status() === 200) {
      email = saved.email;
      password = saved.password;
      userId = saved.userId;
    }
  }

  if (email && password) {
    const probe = await api.login(email, password);
    if (probe.res.status() !== 200) {
      email = '';
      password = '';
    }
  }

  if (!email || !password) {
    const { payload, registered } = await registerWithRetry(api);
    expect(registered.res.status(), JSON.stringify(registered.body)).toBe(201);
    email = payload.email;
    password = payload.password;
    userId = registered.body.id;
  }

  const login = await api.login(email, password);
  expect(login.res.status()).toBe(200);
  expect(login.body.access_token).toBeTruthy();

  fs.writeFileSync(credsFile, JSON.stringify({ email, password, userId }, null, 2));

  await page.goto(config.baseUrl, { waitUntil: 'domcontentloaded' });
  await assertAppShell(page);
  await page.evaluate((token) => {
    window.localStorage.setItem('auth-token', token);
    window.localStorage.setItem('token', token);
  }, login.body.access_token);

  await page.goto(`${config.baseUrl}/account`, { waitUntil: 'domcontentloaded' });
  await assertAppShell(page);
  await expect(page.locator('[data-test="page-title"]')).toContainText(/account/i, { timeout: 20000 });
  await page.context().storageState({ path: authFile });
  await api.dispose();
});
