# Data flow and ER model (A5)

## Level-0 DFD

```mermaid
flowchart LR
  Guest((Guest))
  Customer((Customer))
  Admin((Admin))
  Shop[Toolshop system]
  Guest -->|search, cart, checkout, contact, register| Shop
  Shop -->|products, invoice, messages| Guest
  Customer -->|login, profile, favourites| Shop
  Shop -->|token, invoices, profile| Customer
  Admin -->|user list, reports, deletes| Shop
  Shop -->|users, reports| Admin
```

## Level-1 DFD

Processes:
1. Authenticate
2. Browse catalog
3. Manage cart
4. Checkout
5. Manage account
6. Handle contact
7. Administer

Data stores:
- D1 Users
- D2 Catalog (products, brands, categories, images, specs)
- D3 Carts
- D4 Invoices
- D5 Messages
- D6 Favourites

```mermaid
flowchart TB
  Guest((Guest))
  Customer((Customer))
  Admin((Admin))
  P1[1 Authenticate]
  P2[2 Browse catalog]
  P3[3 Manage cart]
  P4[4 Checkout]
  P5[5 Manage account]
  P6[6 Handle contact]
  P7[7 Administer]
  D1[(D1 Users)]
  D2[(D2 Catalog)]
  D3[(D3 Carts)]
  D4[(D4 Invoices)]
  D5[(D5 Messages)]
  D6[(D6 Favourites)]
  Guest --> P1
  Guest --> P2
  Guest --> P3
  Guest --> P4
  Guest --> P6
  Customer --> P1
  Customer --> P5
  Admin --> P7
  P1 <--> D1
  P2 <--> D2
  P3 <--> D3
  P3 --> D2
  P4 --> D3
  P4 --> D4
  P4 --> D1
  P5 <--> D1
  P5 <--> D6
  P5 --> D4
  P6 <--> D5
  P7 <--> D1
  P7 <--> D2
  P7 <--> D5
  P7 --> D4
```

## ER diagram

```mermaid
erDiagram
  USER ||--o{ INVOICE : places
  USER ||--o{ FAVOURITE : saves
  USER ||--o{ MESSAGE : sends
  BRAND ||--o{ PRODUCT : labels
  CATEGORY ||--o{ PRODUCT : groups
  CATEGORY ||--o{ CATEGORY : parent
  PRODUCT ||--o{ PRODUCT_SPEC : has
  PRODUCT ||--o{ CART_ITEM : appears_in
  CART ||--|{ CART_ITEM : contains
  CART ||--o| INVOICE : checked_out_as
  INVOICE ||--|{ INVOICE_LINE : contains
  PRODUCT ||--o{ INVOICE_LINE : billed
  PRODUCT ||--o{ FAVOURITE : saved_as
  IMAGE ||--o{ PRODUCT : illustrates
```

## Keys and cardinalities

| Entity | PK | FKs | Cardinality notes |
| --- | --- | --- | --- |
| User | id | — | 1 user : N invoices |
| Product | id | brand_id, category_id, product_image_id | N products : 1 brand; N products : 1 category |
| Category | id | parent_id | 1 parent : N children |
| Brand | id | — | 1 brand : N products |
| Cart | id | — | 1 cart : N cart items |
| Cart item | id | cart_id, product_id | N items : 1 product |
| Invoice | id | user_id (nullable for guest), cart_id at create | 1 invoice : N lines |
| Invoice line | id | invoice_id, product_id | |
| Favourite | id | user_id, product_id | N favourites : 1 user |
| Message | id | user_id optional | |
| Product spec | id | product_id | 1 product : N specs |
| Image | id | — | 1 image : N products |

## 10 test ideas from the model

1. FR-CHK-10: customer A cannot read customer B invoice id.
2. FR-CART-07: deleting a cart item leaves other lines.
3. FR-CAT-08: category parent filter includes child products [verify].
4. FR-PROD-03: specs belong to one product id.
5. FR-AUTH-06: new user row can log in and read `/users/me`.
6. FR-CHK-01: guest invoice has null user_id.
7. FR-PROD-07: favourite unique per user+product (409 in spec).
8. FR-CART-04: quantity 99 stored; 100 rejected.
9. FR-ADM-01: admin sees users that customer cannot list.
10. FR-CON-04: message stored with status NEW.
