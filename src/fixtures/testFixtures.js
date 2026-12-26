const { test: base, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { ToolshopApi } = require('../api/toolshopApi');
const { config } = require('../config');

const authFile = path.join(__dirname, '../../.auth/user.json');
const credsFile = path.join(__dirname, '../../.auth/credentials.json');

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

const test = base.extend({
  api: async ({}, use) => {
    const api = await ToolshopApi.create();
    await use(api);
    await api.dispose();
  },
  userCreds: async ({}, use) => {
    await use(readJson(credsFile));
  },
  authedApi: async ({ userCreds }, use) => {
    const guest = await ToolshopApi.create();
    const login = await guest.login(userCreds.email, userCreds.password);
    await guest.dispose();
    const api = await ToolshopApi.create(login.body.access_token);
    await use(api);
    await api.dispose();
  },
  adminApi: async ({}, use) => {
    if (!config.adminEmail || !config.adminPassword) {
      test.skip(true, 'ADMIN_EMAIL / ADMIN_PASSWORD not set');
    }
    const guest = await ToolshopApi.create();
    const login = await guest.login(config.adminEmail, config.adminPassword);
    await guest.dispose();
    const api = await ToolshopApi.create(login.body.access_token);
    await use(api);
    await api.dispose();
  },
  firstProduct: async ({ api }, use) => {
    const { body } = await api.products('?page=1');
    await use(body.data[0]);
  },
  pliers: async ({ api }, use) => {
    await use(await api.findByName('Combination Pliers'));
  },
  outOfStockProduct: async ({ api }, use) => {
    await use(await api.findByName('Long Nose Pliers'));
  },
});

module.exports = { test, expect, authFile, credsFile };
