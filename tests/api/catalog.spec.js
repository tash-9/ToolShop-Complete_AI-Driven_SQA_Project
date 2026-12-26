const { test, expect } = require('../../src/fixtures/testFixtures');

test.describe('API catalog', () => {
  test('API-03 FR-CAT-01 GET /products is paged @p1', async ({ api }) => {
    const started = Date.now();
    const { res, body } = await api.products('?page=1');
    expect(res.status()).toBe(200);
    expect(body.per_page).toBe(9);
    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data[0].name).toBeTruthy();
    expect(body.data[0].price).toBeGreaterThan(0);
    expect(Date.now() - started).toBeLessThan(2000);
  });

  test('API-04 FR-PROD-01 GET product by id @p1', async ({ api, firstProduct }) => {
    const { res, body } = await api.product(firstProduct.id);
    expect(res.status()).toBe(200);
    expect(body.id).toBe(firstProduct.id);
    expect(body.name).toBe(firstProduct.name);
    expect(body).toHaveProperty('in_stock');
  });

  test('FR-PROD-06 unknown product 404 @p2', async ({ api }) => {
    const { res, body } = await api.product('does-not-exist');
    expect(res.status()).toBe(404);
    expect(body.message).toBe('Requested item not found');
  });

  test('FR-CAT-03 search pliers @p1', async ({ api }) => {
    const { res, body } = await api.search('pliers');
    expect(res.status()).toBe(200);
    expect(body.data.some((p) => p.name === 'Combination Pliers')).toBeTruthy();
  });

  test('FR-CAT-03 nonsense search empty @p1', async ({ api }) => {
    const { body } = await api.search('zzzxxyyqq');
    expect(body.total).toBe(0);
  });

  test('FR-CAT-06 sort price asc @p1', async ({ api }) => {
    const { body } = await api.products('?sort=price,asc&page=1');
    const prices = body.data.map((p) => p.price);
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  });

  test('FR-CAT-12 Long Nose Pliers out of stock @p1', async ({ api, outOfStockProduct }) => {
    const { body } = await api.product(outOfStockProduct.id);
    expect(body.name).toBe('Long Nose Pliers');
    expect(body.in_stock).toBeFalsy();
  });

  test('FR-PROD-03 specs for Combination Pliers @p2', async ({ api, pliers }) => {
    const { res, body } = await api.specs(pliers.id);
    expect(res.status()).toBe(200);
    expect(body.map((s) => s.spec_name)).toEqual(expect.arrayContaining(['Weight', 'Material']));
  });

  test('FR-PROD-04 related products @p2', async ({ api, pliers }) => {
    const { res, body } = await api.related(pliers.id);
    expect(res.status()).toBe(200);
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });

  test('FR-CAT-09 GET brands @p2', async ({ api }) => {
    const { res, body } = await api.brands();
    expect(res.status()).toBe(200);
    expect(body.some((b) => b.name === 'ForgeFlex Tools')).toBeTruthy();
  });

  test('FR-CAT-13 categories tree @p2', async ({ api }) => {
    const { res, body } = await api.categoriesTree();
    expect(res.status()).toBe(200);
    expect(body.some((c) => c.name === 'Hand Tools')).toBeTruthy();
  });

  test('API-03 page 9999 is empty @p2', async ({ api }) => {
    const { res, body } = await api.products('?page=9999');
    expect(res.status()).toBe(200);
    expect(body.data).toEqual([]);
  });
});
