# API Guide — ShelfSpace

Base URL: `http://localhost:8080/api/v1`  
OpenAPI / Swagger: `http://localhost:8080/swagger-ui.html`

All responses follow RFC 7807 (`application/problem+json`) on error.

## Authentication Endpoints

### Register
`POST /api/v1/auth/register`
```json
{
  "firstName": "Priya",
  "lastName": "Sharma",
  "email": "priya@example.com",
  "password": "Password@123"
}
```

### Login
`POST /api/v1/auth/login`
```json
{
  "email": "priya@example.com",
  "password": "Password@123"
}
```

### Refresh Token
`POST /api/v1/auth/refresh`
```json
{
  "refreshToken": "<token>"
}
```

---

## Catalog Endpoints

- `GET /api/v1/books?q=monsoon&language=English&format=PAPERBACK&page=0&size=12`
- `GET /api/v1/books/{slug}`
- `GET /api/v1/books/{id}/related`
- `GET /api/v1/categories`
- `GET /api/v1/publishers`
- `GET /api/v1/authors/{slug}`
- `POST /api/v1/authors/{id}/follow` (Bearer Auth)
- `DELETE /api/v1/authors/{id}/follow` (Bearer Auth)
- `GET /api/v1/authors/followed` (Bearer Auth)

---

## Cart Endpoints

Pass `X-Session-Key` header for guest carts or `Authorization: Bearer <token>` for logged-in users.

- `GET /api/v1/cart`
- `POST /api/v1/cart/items` `{ "bookId": 1, "quantity": 2 }`
- `PATCH /api/v1/cart/items/{id}` `{ "quantity": 3 }`
- `DELETE /api/v1/cart/items/{id}`
- `POST /api/v1/cart/merge` `{ "sessionKey": "..." }`

---

## Checkout & Orders

- `POST /api/v1/checkout/quote`
  ```json
  {
    "pin": "560001",
    "couponCode": "WELCOME100",
    "giftPointsUsed": 50
  }
  ```

- `POST /api/v1/orders` (Header `Idempotency-Key: <uuid>`)
  ```json
  {
    "addressId": 1,
    "pin": "560001",
    "couponCode": "WELCOME100",
    "giftPointsUsed": 50
  }
  ```

- `POST /api/v1/payments/initiate`
  ```json
  {
    "orderNumber": "BW-2026-000147",
    "method": "CREDIT_CARD",
    "cardLast4": "4242",
    "nameOnCard": "Priya Sharma",
    "expiry": "12/2028"
  }
  ```

- `POST /api/v1/orders/{orderNumber}/cancel` (Within 48h)
