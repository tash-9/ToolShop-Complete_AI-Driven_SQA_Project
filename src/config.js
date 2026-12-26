require('dotenv').config();

const config = {
  baseUrl: process.env.BASE_URL || 'https://practicesoftwaretesting.com',
  apiUrl: process.env.API_URL || 'https://api.practicesoftwaretesting.com',
  userEmail: process.env.USER_EMAIL || '',
  userPassword: process.env.USER_PASSWORD || '',
  userFirstName: process.env.USER_FIRST_NAME || 'Sqa',
  userLastName: process.env.USER_LAST_NAME || 'WeekTwo',
  adminEmail: process.env.ADMIN_EMAIL || '',
  adminPassword: process.env.ADMIN_PASSWORD || '',
};

module.exports = { config };
