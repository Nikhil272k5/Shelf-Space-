# Database Overview

## Engines and Profiles

| Profile | Database | Schema source | Notes |
|---|---|---|---|
| default / `docker` / `local` | PostgreSQL 16 | Flyway migrations, `ddl-auto: validate` | `docker` points at host `db`; `local` uses a locally installed server |
| `h2` | In-memory H2 (PostgreSQL mode) | Hibernate `create-drop`, Flyway disabled | Seeded by `H2DataSeeder`; data differs from V2/V3 (D-21) |

Specifications: SPEC-FOUND-002, SPEC-DB-001 to 006.

## Migrations (`backend/src/main/resources/db/migration`)

| File | Content |
|---|---|
| `V1__schema.sql` | 22 tables, constraints and indexes |
| `V2__reference_data.sql` | Reference data (categories, publishers, coupons, shipping rates) |
| `V3__seed_data.sql` | Sample authors, books, users, reviews; ends by recalculating `books.average_rating` from `reviews` |

## Tables

`users`, `addresses`, `refresh_tokens`, `categories`, `authors`, `publishers`, `books`, `book_categories`, `book_related`, `carts`, `cart_items`, `orders`, `order_items`, `coupons`, `payments`, `wallet_transactions`, `shipments`, `shipping_rates`, `reviews`, `wishlists`, `wishlist_items`, `author_follows`.

Entity-to-table mapping: [`traceability/SPEC_TO_DATABASE.md`](traceability/SPEC_TO_DATABASE.md). Relationships: [`DOMAIN_MODEL.md`](DOMAIN_MODEL.md).

## Integrity Rules Worth Knowing

- Natural keys are unique: `users.email`, `books.slug`, `authors.slug`, `categories.slug`, `coupons.code`, `orders.order_number`, `shipping_rates.pin_prefix`.
- Idempotency keys are unique on `orders` and `payments`.
- Only one default shipping rate can exist (partial unique index on `is_default`).
- `users.gift_points` has a non-negative CHECK constraint; `users.role` is restricted to GUEST, CUSTOMER and ADMIN.
- Passwords are stored as BCrypt hashes in `users.password_hash`; refresh tokens only as SHA-256 hashes in `refresh_tokens.token_hash`.
- `ON DELETE CASCADE` applies to dependent rows of users, carts, wishlists and book join tables; orders keep history through `SET NULL` on `address_id` and `order_items.book_id`.

## Seed Data

Seeded demo users include an administrator with email `admin@bookworm.in`; documentation and launcher scripts mention `admin@shelfspace.in` (D-14). The H2 seeder creates its own user, coupon and rate rows (D-21).

## Not Verified

Migrations were not run against a database during documentation `[NOT VERIFIED IN SOURCE CODE: execution]`.
