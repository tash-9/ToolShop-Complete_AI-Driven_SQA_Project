const { test, expect } = require('../../src/fixtures/testFixtures');
const { ToolshopApi, uniqueUserPayload, guestBilling } = require('../../src/api/toolshopApi');

test.describe('API account contact admin', () => {
  test('API-07 protected routes 401 without token @p1', async ({ api }) => {
    expect((await api.me()).res.status()).toBe(401);
    expect((await api.invoices()).res.status()).toBe(401);
    expect((await api.favorites()).res.status()).toBe(401);
    expect((await api.users()).res.status()).toBe(401);
  });

  test('FR-ACC-05 FR-ACC-06 customer forbidden on admin routes @p1', async ({ authedApi }) => {
    expect((await authedApi.users()).res.status()).toBe(403);
    expect((await authedApi.reportTopProducts()).res.status()).toBe(403);
  });

  test('FR-CON-02 empty contact 422 @p1', async ({ api }) => {
    const { res, body } = await api.contact({});
    expect(res.status()).toBe(422);
    expect(body.subject[0]).toContain('required');
    expect(body.message[0]).toContain('required');
  });

  test('FR-CON-03 invalid contact email @p2', async ({ api }) => {
    const { res, body } = await api.contact({
      name: 'A',
      email: 'bad',
      subject: 'Hello',
      message: 'This is a long enough contact message.',
    });
    expect(res.status()).toBe(422);
    expect(JSON.stringify(body)).toContain('valid email');
  });

  test('FR-CON-04 valid contact message @p1', async ({ api }) => {
    const { res, body } = await api.contact({
      name: 'Sqa WeekTwo',
      email: `contact.${Date.now()}@example.com`,
      subject: 'Warranty',
      message: 'Please confirm the warranty period for Combination Pliers.',
    });
    expect(res.status()).toBe(200);
    expect(body.status).toBe('NEW');
  });

  test('FR-PROD-07 favourite requires auth and can be added @p2', async ({ api, authedApi, firstProduct }) => {
    expect((await api.favorites()).res.status()).toBe(401);
    const added = await authedApi.addFavorite(firstProduct.id);
    expect([200, 201, 409]).toContain(added.res.status());
    const list = await authedApi.favorites();
    expect(list.res.status()).toBe(200);
  });

  test('FR-ADM-01 admin lists users @p1', async ({ adminApi }) => {
    const { res, body } = await adminApi.users();
    expect(res.status()).toBe(200);
    expect(body.data.length).toBeGreaterThan(0);
  });

  test('FR-ADM-02 admin reports @p2', async ({ adminApi }) => {
    const { res, body } = await adminApi.reportTopProducts();
    expect(res.status()).toBe(200);
    expect(Array.isArray(body)).toBeTruthy();
  });

  test('FR-ADM-04 admin role on me @p2', async ({ adminApi }) => {
    const { body } = await adminApi.me();
    expect(body.role).toBe('admin');
  });

  test('TC-ISO-001 user B cannot read user A invoice @p1', async ({ api, firstProduct }) => {
    const userA = uniqueUserPayload();
    const userB = uniqueUserPayload();
    expect((await api.register(userA)).res.status()).toBe(201);
    expect((await api.register(userB)).res.status()).toBe(201);
    const loginA = await api.login(userA.email, userA.password);
    const loginB = await api.login(userB.email, userB.password);
    const apiA = await ToolshopApi.create(loginA.body.access_token);
    const apiB = await ToolshopApi.create(loginB.body.access_token);

    const cart = await apiA.createCart();
    await apiA.addToCart(cart.body.id, firstProduct.id, 1);
    const invoice = await apiA.createInvoice({ ...guestBilling, cart_id: cart.body.id });
    expect([200, 201]).toContain(invoice.res.status());
    expect(invoice.body.id).toBeTruthy();

    const stolen = await apiB.invoice(invoice.body.id);
    expect([401, 403, 404]).toContain(stolen.res.status());

    await apiA.dispose();
    await apiB.dispose();
  });

  test('FR-ADM-03 unauthenticated brand create is recorded @p1', async ({ api }) => {
    const name = `qa-suite-brand-${Date.now()}`;
    const res = await api.api.post('/brands', { data: { name, slug: name } });
    const body = await res.json();
    expect([201, 401, 403]).toContain(res.status());
    if (res.status() === 201) {
      test.info().annotations.push({
        type: 'defect',
        description: `Unauthenticated POST /brands returned 201 for ${body.id} FR-ADM-03`,
      });
      const { config } = require('../../src/config');
      if (config.adminEmail && config.adminPassword) {
        const guest = await ToolshopApi.create();
        const login = await guest.login(config.adminEmail, config.adminPassword);
        await guest.dispose();
        const admin = await ToolshopApi.create(login.body.access_token);
        await admin.api.delete(`/brands/${body.id}`);
        await admin.dispose();
      }
    }
  });
});
