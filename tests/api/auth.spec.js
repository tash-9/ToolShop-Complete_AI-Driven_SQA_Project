const { test, expect } = require('../../src/fixtures/testFixtures');
const { ToolshopApi, uniqueUserPayload } = require('../../src/api/toolshopApi');

test.describe('API auth', () => {
  test('API-01 login returns bearer token @p1', async ({ api, userCreds }) => {
    const started = Date.now();
    const { res, body } = await api.login(userCreds.email, userCreds.password);
    expect(res.status()).toBe(200);
    expect(body.access_token).toBeTruthy();
    expect(String(body.token_type).toLowerCase()).toBe('bearer');
    expect(body.expires_in).toBe(300);
    expect(Date.now() - started).toBeLessThan(2000);
  });

  test('API-02 FR-AUTH-03 unknown login is 401 @p1', async ({ api }) => {
    const { res, body } = await api.login('nobody@example.com', 'WrongPass1!');
    expect(res.status()).toBe(401);
    expect(body.access_token).toBeFalsy();
    expect(body.error).toBe('Unauthorized');
  });

  test('FR-AUTH-04 empty login is invalid request @p1', async ({ api }) => {
    const { res, body } = await api.login('', '');
    expect(res.status()).toBe(401);
    expect(body.error).toBe('Invalid login request');
  });

  test('API-08 FR-AUTH-07 short password rejected @p1', async ({ api }) => {
    const { res, body } = await api.register(uniqueUserPayload({ password: 'short' }));
    expect(res.status()).toBe(422);
    expect(JSON.stringify(body)).toContain('at least 8 characters');
  });

  test('FR-AUTH-07 password length 7 rejected @p1', async ({ api }) => {
    const { res, body } = await api.register(uniqueUserPayload({ password: 'Short1!' }));
    expect(res.status()).toBe(422);
    expect(JSON.stringify(body)).toMatch(/8 characters|password/i);
  });

  test('FR-AUTH-08 under 18 rejected @p1', async ({ api }) => {
    const { res, body } = await api.register(uniqueUserPayload({ dob: '2015-01-01', password: 'Week2Sqa@99' }));
    expect(res.status()).toBe(422);
    expect(JSON.stringify(body)).toContain('Customer must be 18 years old.');
  });

  test('FR-AUTH-06 register then login @p1', async ({ api }) => {
    const payload = uniqueUserPayload();
    const registered = await api.register(payload);
    expect(registered.res.status()).toBe(201);
    expect(registered.body.password).toBeUndefined();
    const login = await api.login(payload.email, payload.password);
    expect(login.res.status()).toBe(200);
  });

  test('FR-AUTH-10 unknown forgot-password email @p2', async ({ api }) => {
    const { res, body } = await api.forgotPassword('nobody@example.com');
    expect(res.status()).toBe(422);
    expect(JSON.stringify(body)).toContain('The selected email is invalid.');
  });

  test('FR-ACC-01 FR-ACC-02 me requires token @p1', async ({ api, authedApi, userCreds }) => {
    const denied = await api.me();
    expect(denied.res.status()).toBe(401);
    const ok = await authedApi.me();
    expect(ok.res.status()).toBe(200);
    expect(ok.body.email).toBe(userCreds.email);
    expect(ok.body.password).toBeUndefined();
  });

  test('FR-ACC-03 refresh returns token @p2', async ({ authedApi }) => {
    const { res, body } = await authedApi.refresh();
    expect(res.status()).toBe(200);
    expect(body.access_token).toBeTruthy();
  });

  test('FR-AUTH-11 logout invalidates token @p1', async ({ userCreds }) => {
    const guest = await ToolshopApi.create();
    const login = await guest.login(userCreds.email, userCreds.password);
    await guest.dispose();
    const authed = await ToolshopApi.create(login.body.access_token);
    const logout = await authed.logout();
    expect(logout.res.status()).toBe(200);
    const me = await authed.me();
    expect(me.res.status()).toBe(401);
    await authed.dispose();
  });
});
