# API Overview

All application endpoints are under the prefix `/api/v1`, declared per controller. The generated contract is served at `/v3/api-docs` (Swagger UI at `/swagger-ui.html`); a hand-maintained file exists at `api-spec/openapi.yaml` (SPEC-FOUND-004). The authoritative per-endpoint list is [`traceability/SPEC_TO_API.md`](traceability/SPEC_TO_API.md) (49 distinct endpoint/method pairs including the two springdoc entries).

## Conventions

| Topic | Convention | Specification |
|---|---|---|
| Authentication | `Authorization: Bearer <access JWT>` | AUTH-003 |
| Guest cart | `X-Session-Key` header (optional) on cart endpoints and order placement | CART-001 |
| Idempotency | Required `Idempotency-Key` header on `POST /orders` and `POST /payments/initiate` | ORDER-006, PAY-003 |
| Errors | RFC 7807 problem details; `type` = `https://bookworm.in/errors/{not-found,conflict,business-rule,validation,unauthorized,forbidden,internal}` | FOUND-003 |
| Status mapping | 400 validation, 401 bad credentials, 403 forbidden, 404 not found, 409 conflict, 422 business rule, 500 unexpected; idempotent replay returns 200 | FOUND-003 |
| Pagination | `page` (0-based) and `size`; defaults differ per endpoint (catalogue 12, orders 10, reviews 10, admin orders 20) | SEARCH-004 |

## Endpoint Groups

| Group | Endpoints | Access | Specifications |
|---|---|---|---|
| Auth | `POST /auth/register`, `/auth/login`, `/auth/refresh`, `/auth/logout`; `GET /auth/me` | public except `logout`, `me` | AUTH |
| Addresses | `GET/POST /addresses`, `PUT/DELETE /addresses/{id}` | authenticated | PROFILE |
| Catalogue | `GET /books` (filters `q`, `categoryId`, `publisherId`, `language`, `format`, `minPrice`, `maxPrice`, `sort`, `page`, `size`, `pin`), `GET /books/{slug}`, `GET /books/{id}/related`, `GET /categories`, `GET /publishers`, `GET /authors/{slug}` | public | CAT, SEARCH |
| Author follows | `GET /authors/followed`, `POST/DELETE /authors/{id}/follow` | authenticated in practice (D-07) | FOLLOW |
| Cart | `GET /cart`, `POST /cart/items`, `PATCH/DELETE /cart/items/{itemId}`, `POST /cart/merge` | URL-public; merge needs a principal (D-07) | CART |
| Checkout | `POST /checkout/quote`, `POST /coupons/validate` | authenticated (D-06) | CHK, CPN |
| Orders | `POST /orders`, `GET /orders`, `GET /orders/{orderNumber}`, `POST /orders/{orderNumber}/cancel`, `POST /orders/{orderNumber}/reorder` | authenticated | ORDER |
| Payments | `POST /payments/initiate`, `GET /payments/{reference}`, `POST /payments/{reference}/refund` | authenticated | PAY |
| Shipping | `GET /shipping/estimate?pin=`, `GET /shipments/{orderNumber}` | estimate public; shipment authenticated | SHIP |
| Reviews | `GET/POST /books/{id}/reviews` | GET public, POST authenticated | REV |
| Wishlist | `GET /wishlist`, `POST /wishlist/items`, `DELETE /wishlist/items/{bookId}` | authenticated | WISH |
| Recommendations | `GET /recommendations/bestsellers`, `/new-launches`, `/for-me` | public; `/for-me` is personalised only when a valid JWT is sent, otherwise it returns top-rated books (REC-001) | REC |
| Admin | `POST /admin/books`, `PUT/DELETE /admin/books/{id}`, `GET /admin/orders` | ADMIN role | ADMIN |
| Platform | `GET /actuator/health`, `/actuator/info`, `/v3/api-docs`, `/swagger-ui.html` | public | FOUND, SEC |

## Known Contract Mismatches Between Frontend and Backend

D-01 (tracking URL), D-02 (recommendation URLs and parameters), D-03 (review list shape), D-04 (rating sort value), D-05 (gift points in quotes), D-16 (reorder not called), D-17 (base URL). Details are in [`IMPLEMENTATION_BASELINE.md`](IMPLEMENTATION_BASELINE.md).
