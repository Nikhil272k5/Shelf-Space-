# Project Context

## Product

ShelfSpace is an online bookstore. The code base uses the code name `bookworm` (Java package `com.bookworm`, Maven artifact `bookworm`).

## Users

| Actor | Capabilities |
|---|---|
| Guest | Browse and search the catalogue, view books, authors, categories, publishers and reviews, use an anonymous cart (identified by `X-Session-Key`), get shipping estimates |
| Customer | Everything a guest can, plus profile and addresses, authenticated cart, wishlist, author follows, reviews, checkout, coupons, gift points, payment, orders, shipment tracking, recommendations |
| Administrator | Customer capabilities plus book create/update/deactivate and order listing under `/api/v1/admin` |

## Business Capabilities

| Area | Specifications |
|---|---|
| Foundation | SPEC-FOUND-001 to 004 |
| Authentication and profile | SPEC-AUTH-001 to 008, SPEC-PROFILE-001 to 005 |
| Catalogue and discovery | SPEC-CAT-001 to 006, SPEC-SEARCH-001 to 006 |
| Cart | SPEC-CART-001 to 007 |
| Checkout, coupons, gift points | SPEC-CHK-001 to 005, SPEC-CPN-001 to 006 |
| Payment, orders, shipping | SPEC-PAY-001 to 005, SPEC-ORDER-001 to 007, SPEC-SHIP-001 to 003 |
| Community and personalisation | SPEC-REV-001 to 003, SPEC-WISH-001 to 004, SPEC-FOLLOW-001 to 003, SPEC-REC-001 to 004 |
| Administration | SPEC-ADMIN-001 to 006 |
| Cross-cutting | SPEC-UI-001 to 009, SPEC-SEC-001 to 004, SPEC-DB-001 to 006, SPEC-INFRA-001 to 006, SPEC-TEST-001 to 004 |

## Scope Boundaries

- Payments run through an in-process simulated gateway; no real provider is called (SPEC-PAY-002).
- Shipment records are read through the API; no code creates them (D-09).
- Administration exists only on the backend; the frontend has no admin screens (D-19).
- Coupon management has no API (D-08).

## Related Repository Documents

`README.md`, `PROJECT_MASTER_REFERENCE.txt` and `docs/00`-`09` describe the project at a higher level. Where they differ from source (for example the demo admin email), the specification follows the source and records the difference in `IMPLEMENTATION_BASELINE.md`.
