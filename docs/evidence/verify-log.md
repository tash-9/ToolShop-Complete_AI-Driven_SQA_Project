# Live verification log (A7)

Date: 2026-12-27  
Method: browser + DevTools/CDP + direct API calls. OpenAPI saved as `docs/evidence/openapi.json`.

| # | [verify] item | What was checked | Result | Classification |
| --- | --- | --- | --- | --- |
| 1 | Brief OpenAPI URL `/docs/api-docs.json` | GET that URL | 404 | SRS gap / brief outdated. Live spec is `/docs?api-docs.json` |
| 2 | Login error text | UI login with unknown email | `Invalid email or password` | Confirmed |
| 3 | Login API error | `POST /users/login` unknown user | 401 `{"error":"Unauthorized"}` | Confirmed. UI message differs from API body |
| 4 | Empty login | API empty email/password | 401 `Invalid login request` | Confirmed |
| 5 | Password policy | Register with `short` | 422 four password messages | Confirmed |
| 6 | Age rule | Register dob 2015-01-01 | 422 `Customer must be 18 years old.` | Confirmed |
| 7 | Token lifetime | Login response | `expires_in: 300` | Confirmed |
| 8 | Catalog page size | `GET /products` | per_page 9, total 64, last_page 8 | Confirmed on this date |
| 9 | Out of stock | Long Nose Pliers | UI “Out of stock”, API `in_stock: false` | Confirmed |
| 10 | Cart quantity bounds | qty 0, 1, 99, 100 | min 1, max 99 | Confirmed |
| 11 | Unauthenticated brand create | `POST /brands` no token | 201 | Possible defect |
| 12 | Unauthenticated category create | `POST /categories` no token | 201 | Possible defect |
| 13 | Empty payment check | `POST /payment/check` `{}` | 200 Payment was successful | Possible defect |
| 14 | Contact attachment help | Contact page | “files must be 0kb” | Possible defect (copy) |
| 15 | Customer cannot list users | `GET /users` as customer | 403 | Confirmed |
| 16 | Admin reports | `GET /reports/top10-purchased-products` as admin | 200 | Confirmed |
| 17 | Forgot password unknown email | API | 422 selected email is invalid | Confirmed |
| 18 | Product 404 | unknown id | 404 Requested item not found | Confirmed |
| 19 | Google sign-in | Login page button present | Not executed (third party) | Out of automation scope |
| 20 | Spec URL vs brief | Swagger UI | OAS 3.2, version 5.0.0 | Confirmed |

Probe brands/categories created during checks were deleted with an admin token. No seed products were changed.
