const { test, expect } = require('../../src/fixtures/testFixtures');
const { guestBilling } = require('../../src/api/toolshopApi');

test.describe('API cart and checkout', () => {
  test('API-05 FR-CART-02 create cart @p1', async ({ api }) => {
    const { res, body } = await api.createCart();
    expect(res.status()).toBe(201);
    expect(body.id).toBeTruthy();
    await api.deleteCart(body.id);
  });

  test('FR-CART-03 quantity 0 rejected @p1', async ({ api, firstProduct }) => {
    const cart = await api.createCart();
    const { res, body } = await api.addToCart(cart.body.id, firstProduct.id, 0);
    expect(res.status()).toBe(422);
    expect(JSON.stringify(body)).toContain('at least 1');
    await api.deleteCart(cart.body.id);
  });

  test('FR-CART-03 quantity 1 accepted @p1', async ({ api, firstProduct }) => {
    const cart = await api.createCart();
    const { res, body } = await api.addToCart(cart.body.id, firstProduct.id, 1);
    expect(res.status()).toBe(200);
    expect(body.result).toBe('item added or updated');
    await api.deleteCart(cart.body.id);
  });

  test('FR-CART-04 quantity 99 accepted @p1', async ({ api, firstProduct }) => {
    const cart = await api.createCart();
    const { res } = await api.addToCart(cart.body.id, firstProduct.id, 99);
    expect(res.status()).toBe(200);
    await api.deleteCart(cart.body.id);
  });

  test('FR-CART-04 quantity 100 rejected @p1', async ({ api, firstProduct }) => {
    const cart = await api.createCart();
    const { res, body } = await api.addToCart(cart.body.id, firstProduct.id, 100);
    expect(res.status()).toBe(422);
    expect(JSON.stringify(body)).toContain('must not be greater than 99');
    await api.deleteCart(cart.body.id);
  });

  test('FR-CART-05 unknown product rejected @p1', async ({ api }) => {
    const cart = await api.createCart();
    const { res, body } = await api.addToCart(cart.body.id, 'nope', 1);
    expect(res.status()).toBe(422);
    expect(JSON.stringify(body)).toContain('selected product id is invalid');
    await api.deleteCart(cart.body.id);
  });

  test('FR-CART-06 FR-CART-07 update and delete line @p1', async ({ api, firstProduct }) => {
    const cart = await api.createCart();
    await api.addToCart(cart.body.id, firstProduct.id, 1);
    const updated = await api.updateQuantity(cart.body.id, firstProduct.id, 2);
    expect(updated.res.status()).toBe(200);
    const got = await api.getCart(cart.body.id);
    expect(got.body.cart_items[0].quantity).toBe(2);
    const del = await api.deleteCartItem(cart.body.id, firstProduct.id);
    expect(del.res.status()).toBe(204);
    await api.deleteCart(cart.body.id);
  });

  test('NFR-10 two carts are isolated @p1', async ({ api }) => {
    const a = await api.createCart();
    const b = await api.createCart();
    expect(a.body.id).not.toBe(b.body.id);
    await api.deleteCart(a.body.id);
    await api.deleteCart(b.body.id);
  });

  test('FR-CHK-05 cash payment check @p1', async ({ api }) => {
    const { res, body } = await api.paymentCheck({ payment_method: 'cash-on-delivery', payment_details: {} });
    expect(res.status()).toBe(200);
    expect(body.message).toBe('Payment was successful');
  });

  test('API-10 FR-CHK-06 invalid card rejected @p1', async ({ api }) => {
    const { res } = await api.paymentCheck({
      payment_method: 'credit-card',
      payment_details: {
        credit_card_number: '1111',
        expiration_date: '01/2020',
        cvv: '1',
        card_holder_name: 'A',
      },
    });
    expect(res.status()).toBe(422);
  });

  test('API-09 FR-CHK-07 postcode lookup @p2', async ({ api }) => {
    const { res, body } = await api.postcode('?country=NL&postcode=1234AA&house_number=42');
    expect(res.status()).toBe(200);
    expect(body.street).toBeTruthy();
    expect(body.city).toBeTruthy();
    expect(body.country).toBe('NL');
  });

  test('FR-CHK-08 postcode requires fields @p2', async ({ api }) => {
    const { res, body } = await api.postcode('');
    expect(res.status()).toBe(422);
    expect(JSON.stringify(body)).toContain('country');
  });

  test('FR-CHK-03 guest invoice empty body 422 @p1', async ({ api }) => {
    const { res } = await api.guestInvoice({});
    expect(res.status()).toBe(422);
  });

  test('FR-CHK-01 FR-CHK-09 guest invoice total @p1', async ({ api, firstProduct }) => {
    const cart = await api.createCart();
    await api.addToCart(cart.body.id, firstProduct.id, 1);
    const { res, body } = await api.guestInvoice({
      ...guestBilling,
      cart_id: cart.body.id,
      guest_email: `guest.${Date.now()}@example.com`,
      guest_first_name: 'Guest',
      guest_last_name: 'Buyer',
    });
    expect(res.status()).toBe(201);
    expect(body.invoice_number).toMatch(/^INV-/);
    expect(Number(body.total)).toBe(Number(firstProduct.price));
  });

  test('FR-CHK-02 POST /invoices without token 401 @p1', async ({ api }) => {
    const { res } = await api.createInvoice({});
    expect(res.status()).toBe(401);
  });

  test('FR-CHK-10 customer can list invoices @p1', async ({ authedApi }) => {
    const { res } = await authedApi.invoices();
    expect(res.status()).toBe(200);
  });
});
