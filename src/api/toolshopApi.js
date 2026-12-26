const { createApi, json } = require('./client');

class ToolshopApi {
  constructor(api) {
    this.api = api;
  }

  static async create(token) {
    return new ToolshopApi(await createApi(token));
  }

  async dispose() {
    await this.api.dispose();
  }

  async login(email, password) {
    const res = await this.api.post('/users/login', { data: { email, password } });
    return { res, body: await json(res) };
  }

  async register(payload) {
    const res = await this.api.post('/users/register', { data: payload });
    return { res, body: await json(res) };
  }

  async me() {
    const res = await this.api.get('/users/me');
    return { res, body: await json(res) };
  }

  async refresh() {
    const res = await this.api.get('/users/refresh');
    return { res, body: await json(res) };
  }

  async logout() {
    const res = await this.api.get('/users/logout');
    return { res, body: await json(res) };
  }

  async forgotPassword(email) {
    const res = await this.api.post('/users/forgot-password', { data: { email } });
    return { res, body: await json(res) };
  }

  async products(params = '') {
    const res = await this.api.get(`/products${params}`);
    return { res, body: await json(res) };
  }

  async product(id) {
    const res = await this.api.get(`/products/${id}`);
    return { res, body: await json(res) };
  }

  async search(q) {
    const res = await this.api.get(`/products/search?q=${encodeURIComponent(q)}`);
    return { res, body: await json(res) };
  }

  async findByName(name) {
    const { body } = await this.search(name);
    const match = (body.data || []).find((p) => p.name === name);
    if (!match) {
      throw new Error(`Product not found by name: ${name}`);
    }
    return match;
  }

  async related(id) {
    const res = await this.api.get(`/products/${id}/related`);
    return { res, body: await json(res) };
  }

  async specs(id) {
    const res = await this.api.get(`/products/${id}/specs`);
    return { res, body: await json(res) };
  }

  async brands() {
    const res = await this.api.get('/brands');
    return { res, body: await json(res) };
  }

  async categoriesTree() {
    const res = await this.api.get('/categories/tree');
    return { res, body: await json(res) };
  }

  async createCart() {
    const res = await this.api.post('/carts');
    return { res, body: await json(res) };
  }

  async getCart(cartId) {
    const res = await this.api.get(`/carts/${cartId}`);
    return { res, body: await json(res) };
  }

  async addToCart(cartId, productId, quantity) {
    const res = await this.api.post(`/carts/${cartId}`, { data: { product_id: productId, quantity } });
    return { res, body: await json(res) };
  }

  async updateQuantity(cartId, productId, quantity) {
    const res = await this.api.put(`/carts/${cartId}/product/quantity`, {
      data: { product_id: productId, quantity },
    });
    return { res, body: await json(res) };
  }

  async deleteCartItem(cartId, productId) {
    const res = await this.api.delete(`/carts/${cartId}/product/${productId}`);
    return { res, body: await json(res) };
  }

  async deleteCart(cartId) {
    const res = await this.api.delete(`/carts/${cartId}`);
    return { res, body: await json(res) };
  }

  async paymentCheck(payload) {
    const res = await this.api.post('/payment/check', { data: payload });
    return { res, body: await json(res) };
  }

  async postcode(query) {
    const res = await this.api.get(`/postcode-lookup${query}`);
    return { res, body: await json(res) };
  }

  async guestInvoice(payload) {
    const res = await this.api.post('/invoices/guest', { data: payload });
    return { res, body: await json(res) };
  }

  async invoices() {
    const res = await this.api.get('/invoices');
    return { res, body: await json(res) };
  }

  async invoice(id) {
    const res = await this.api.get(`/invoices/${id}`);
    return { res, body: await json(res) };
  }

  async createInvoice(payload) {
    const res = await this.api.post('/invoices', { data: payload });
    return { res, body: await json(res) };
  }

  async contact(payload) {
    const res = await this.api.post('/messages', { data: payload });
    return { res, body: await json(res) };
  }

  async favorites() {
    const res = await this.api.get('/favorites');
    return { res, body: await json(res) };
  }

  async addFavorite(productId) {
    const res = await this.api.post('/favorites', { data: { product_id: productId } });
    return { res, body: await json(res) };
  }

  async deleteFavorite(id) {
    const res = await this.api.delete(`/favorites/${id}`);
    return { res, body: await json(res) };
  }

  async users() {
    const res = await this.api.get('/users');
    return { res, body: await json(res) };
  }

  async reportTopProducts() {
    const res = await this.api.get('/reports/top10-purchased-products');
    return { res, body: await json(res) };
  }

  async deleteUser(id) {
    const res = await this.api.delete(`/users/${id}`);
    return { res, body: await json(res) };
  }
}

function uniqueUserPayload(overrides = {}) {
  const stamp = `${Date.now()}${Math.floor(Math.random() * 10000)}`;
  return {
    first_name: 'Sqa',
    last_name: 'WeekTwo',
    dob: '1994-05-12',
    phone: '5550100200',
    email: `sqa.week2.${stamp}@example.com`,
    password: `Week2Sqa@${String(stamp).slice(-4)}`,
    address: {
      street: 'de Bruijnsingel',
      house_number: '42',
      city: 'Idaerd',
      state: 'Limburg',
      country: 'NL',
      postal_code: '1234AA',
    },
    ...overrides,
  };
}

const guestBilling = {
  billing_street: 'de Bruijnsingel',
  billing_city: 'Idaerd',
  billing_state: 'Limburg',
  billing_country: 'NL',
  billing_postal_code: '1234AA',
  payment_method: 'cash-on-delivery',
  payment_details: {},
};

module.exports = { ToolshopApi, uniqueUserPayload, guestBilling };
