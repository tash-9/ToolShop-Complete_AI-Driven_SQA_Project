# Feature inventory — Toolshop v5.0

Explored live on 2026-12-27 against https://practicesoftwaretesting.com and https://api.practicesoftwaretesting.com.

## Page: Home / catalog
- URL: `/`
- Roles: guest, registered user
- Controls: Sort (`name,asc|desc`, `price,asc|desc`, `co2_rating,asc|desc`), price range slider (shown 1–100, max label 200), Search box + Search + X reset, category checkboxes, brand checkboxes, eco-friendly checkbox, product cards, pagination (Previous, Page-1…, Next)
- Product card: name, CO₂ A–E, price, optional “Out of stock”
- Observed products include Combination Pliers $14.15, Long Nose Pliers Out of stock $14.24
- API: `GET /products` returns `per_page: 9`. `total` was 64 earlier on 2026-12-27 and 50 after a later reset the same day
- Screenshot: `evidence/home.png`
- Locators: `data-test=sort`, `search-query`, `search-submit`, `product-name`, `product-price`, `pagination-next`

## Page: Product details
- URL: `/product/{id}` — IDs change when the shared database is reset; look up Combination Pliers by name
- Fields/actions: image, name, category, brand, price, CO₂, description, quantity − / +, Add to cart, Add to favourites, Compare, Specifications table, Related products
- Specs observed for Combination Pliers: Handle Material Bi-component, Length 200mm, Material Chrome Vanadium Steel, Warranty 2years, Weight 340g
- Locators: `product-name`, `unit-price`, `quantity`, `add-to-cart`, `add-to-favorites`, `add-to-compare`

## Page: Login
- URL: `/auth/login`
- Fields: email (required), password (required, masked), show-password button
- Actions: Login, Sign in with Google, Register your account, Forgot your Password?
- Message seen: `Invalid email or password` for unknown email + wrong password
- Screenshot: recapture during execution (`login-error`)
- Locators: `email`, `password`, `login-submit`, `login-error`, `register-link`, `forgot-password-link`

## Page: Register
- URL: `/auth/register`
- Fields: first name, last name, date of birth (`YYYY-MM-DD`), country, postal code, house number, street, city, state, phone, email, password
- Helper text: choose country + postal code + house number; street/city/state filled automatically
- Password rules on screen: at least 8 characters; uppercase and lowercase; at least one number; at least one special symbol
- Password strength labels: Weak, Moderate, Strong, Very Strong, Excellent
- API register required: first_name, last_name, email, password
- API password rules confirmed: min 8, upper+lower, symbol, number; leaked passwords rejected
- API: customer must be 18 years old

## Page: Forgot password
- URL: `/auth/forgot-password`
- API: `POST /users/forgot-password` with unknown email → 422 `The selected email is invalid.`
- Empty body → 404 `Requested item not found` [verify UI copy]

## Page: Contact
- URL: `/contact`
- Fields: first name, last name, email, subject (Customer service, Webmaster, Return, Payments, Warranty, Status of my order), message, attachment
- Attachment help text seen: `Only files with the txt extension are allowed, and files must be 0kb.`
- API `POST /messages` empty → 422 subject and message required
- Locators: `first-name`, `last-name`, `email`, `subject`, `message`, `attachment`, `contact-submit`

## Page: Cart / checkout
- Cart is created with `POST /carts` (201 + id)
- Add item `POST /carts/{id}` quantity min 1 max 99
- Quantity 0 → `The quantity field must be at least 1.`
- Quantity 100 → `The quantity field must not be greater than 99.`
- Unknown product → `The selected product id is invalid.`
- Guest checkout API: `POST /invoices/guest` with billing + payment + cart_id + guest name/email
- Payment methods in spec: bank-transfer, cash-on-delivery, credit-card, buy-now-pay-later, gift-card
- `POST /payment/check` cash-on-delivery → `Payment was successful`
- Empty payment check also returned 200 `Payment was successful` [possible defect]
- Postcode lookup NL 1234AA house 42 → street `de Bruijnsingel`, city `Idaerd`, state `Limburg`

## Page: Account (authenticated)
- `GET /users/me` returns profile
- Customer invoices: `GET /invoices`
- Favourites: `GET /favorites`
- Token `expires_in`: 300 seconds
- Customer `GET /users` → 403 Forbidden
- Customer reports → 403 Forbidden
- Admin `GET /users` and reports → 200
- Admin `/users/me` includes `role: admin`

## Navigation
- Home, Categories (Hand Tools, Power Tools, Other, Special Tools, Rentals), Contact, Sign in, language (DE, EL, EN, ES, FR, NL, TR)
- Privacy Policy `/privacy`

## Shared-environment notes
- Catalog contains leftover `qa-*` categories and brands from other testers
- Do not delete seed products or other users
- Unauthenticated `POST /brands` returned 201 (probe brand created, then deleted with admin token)
- Unauthenticated `POST /categories` returned 201 (probe category created, then deleted with admin token)
