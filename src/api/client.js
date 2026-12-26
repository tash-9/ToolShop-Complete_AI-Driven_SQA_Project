const { request } = require('@playwright/test');
const { config } = require('../config');

async function createApi(token) {
  return request.newContext({
    baseURL: config.apiUrl,
    extraHTTPHeaders: {
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}

async function json(response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

module.exports = { createApi, json };
