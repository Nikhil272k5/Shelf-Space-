# Data Model — ShelfSpace

This document was produced manually before any ORM or migration was written. Flyway SQL is derived from this spec, not the other way around.

ER diagram: [`docs/data-model.mmd`](data-model.mmd)

---

## Design Principles

- Every table has a `bigserial` surrogate primary key. Natural keys (slug, order_number, coupon_code) carry a `UNIQUE` constraint but are not foreign keys in other tables.
- Every mutable table carries `created_at timestamptz NOT NULL DEFAULT now()` and `updated_at timestamptz NOT NULL DEFAULT now()`. Immutable tables (e.g. `wallet_transactions`) carry only `created_at`.
- Monetary values use `numeric(12,2)` with `HALF_UP` rounding enforced in the service layer — never in SQL expressions.
- Status columns are `varchar` constrained by a `CHECK` to an enumerated set. PostgreSQL `ENUM` types are deliberately avoided because they require DDL changes to extend.
- Soft-deletes are used only where data must be preserved for audit (`orders`, `payments`). Hard deletes for cart items and wishlist items.

---

## Member Domain

### `users`

Stores registered customers, admins and the implicit guest role.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | bigserial | PK | |
| email | varchar(254) | NOT NULL, UNIQUE | RFC 5321 max length |
| password_hash | varchar(72) | NOT NULL | BCrypt 60-char output, padded to 72 for future algorithm |
| first_name | varchar(100) | NOT NULL | |
| last_name | varchar(100) | NOT NULL | |
| phone | varchar(15) | | E.164 without + prefix |
| role | varchar(20) | NOT NULL DEFAULT 'CUSTOMER', CHECK IN ('GUEST','CUSTOMER','ADMIN') | |
| gift_points | int | NOT NULL DEFAULT 0, CHECK >= 0 | Derived from wallet_transactions but cached here |
| is_active | boolean | NOT NULL DEFAULT true | Soft-disable account |
| created_at | timestamptz | NOT NULL DEFAULT now() | |
| updated_at | timestamptz | NOT NULL DEFAULT now() | |

**Indexes:** `users_email_idx` (email).

**Why:** Authentication, gift-points balance, role-based access.

---

### `addresses`

Shipping addresses belonging to a user.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | bigserial | PK | |
| user_id | bigint | NOT NULL, FK users(id) ON DELETE CASCADE | |
| line1 | varchar(255) | NOT NULL | |
| line2 | varchar(255) | | |
| city | varchar(100) | NOT NULL | |
| state | varchar(100) | NOT NULL | |
| pin | varchar(10) | NOT NULL | 6-digit Indian pin |
| country | varchar(100) | NOT NULL DEFAULT 'India' | |
| is_default | boolean | NOT NULL DEFAULT false | Only one default per user (enforced in service) |
| label | varchar(50) | | "Home", "Work" etc. |

**Indexes:** `addresses_user_id_idx` (user_id).

---

### `refresh_tokens`

Hashed refresh tokens for JWT rotation. Logout sets `revoked = true`, which genuinely prevents replay.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | bigserial | PK | |
| user_id | bigint | NOT NULL, FK users(id) ON DELETE CASCADE | |
| token_hash | varchar(64) | NOT NULL, UNIQUE | SHA-256 hex of the opaque token string |
| expires_at | timestamptz | NOT NULL | 7 days from issue |
| revoked | boolean | NOT NULL DEFAULT false | |

**Indexes:** `refresh_tokens_token_hash_idx` (token_hash), `refresh_tokens_user_id_idx` (user_id).

---

### `author_follows`

Many-to-many: users follow authors. Composite PK prevents duplicates.

| Column | Type | Constraints |
|---|---|---|
| user_id | bigint | PK, FK users(id) ON DELETE CASCADE |
| author_id | bigint | PK, FK authors(id) ON DELETE CASCADE |
| followed_at | timestamptz | NOT NULL DEFAULT now() |

---

## Catalog Domain

### `categories`

Self-referencing tree. Top-level nodes (`parent_id IS NULL`) are "Fiction" and "Non-fiction". Second-level nodes are the 19 genre sidebar items.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | bigserial | PK | |
| name | varchar(100) | NOT NULL | |
| slug | varchar(120) | NOT NULL, UNIQUE | URL-safe lowercase |
| parent_id | bigint | FK categories(id) ON DELETE SET NULL | NULL for root nodes |
| sort_order | int | NOT NULL DEFAULT 0 | Controls sidebar order |

**Sidebar order (sort_order 1-19):** Romance, Mystery, Science Fiction, Fantasy, Historical, Biography, Self-help, Memoir, Travel, Cooking, Children's, Young Adult, Comics & Graphic Novels, Poetry, Drama, Science, Philosophy, Religion, Language Learning.

**Indexes:** `categories_parent_id_idx` (parent_id), `categories_slug_idx` (slug).

---

### `authors`

| Column | Type | Constraints |
|---|---|---|
| id | bigserial | PK |
| name | varchar(200) | NOT NULL |
| slug | varchar(220) | NOT NULL, UNIQUE |
| bio | text | |
| photo_url | varchar(500) | |
| city | varchar(100) | |

**Indexes:** `authors_slug_idx` (slug).

---

### `publishers`

| Column | Type | Constraints |
|---|---|---|
| id | bigserial | PK |
| name | varchar(200) | NOT NULL |

---

### `books`

The core catalog entity.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | bigserial | PK | |
| title | varchar(500) | NOT NULL | |
| slug | varchar(520) | NOT NULL, UNIQUE | `{title-slug}-{isbn-last4}` |
| author_id | bigint | NOT NULL, FK authors(id) | |
| publisher_id | bigint | NOT NULL, FK publishers(id) | |
| description | text | NOT NULL | Short blurb (2-3 sentences) |
| long_description | text | | Multi-paragraph |
| pull_quote | text | | Shown on back-cover panel |
| isbn | varchar(20) | | |
| language | varchar(50) | NOT NULL DEFAULT 'English' | |
| format | varchar(20) | NOT NULL, CHECK IN ('PAPERBACK','HARDCOVER','EBOOK') | |
| price | numeric(10,2) | NOT NULL | Selling price |
| mrp | numeric(10,2) | NOT NULL | Maximum retail price |
| cover_image_url | varchar(500) | | Generated SVG path |
| accent_colour | varchar(7) | | Hex e.g. `#e84b3a` for backdrop generation |
| stock_quantity | int | NOT NULL DEFAULT 0, CHECK >= 0 | |
| copies_sold | int | NOT NULL DEFAULT 0, CHECK >= 0 | |
| average_rating | numeric(3,1) | NOT NULL DEFAULT 0.0, CHECK BETWEEN 0 AND 5 | Recalculated on review insert |
| published_date | date | | |
| is_active | boolean | NOT NULL DEFAULT true | |
| created_at | timestamptz | NOT NULL DEFAULT now() | |
| updated_at | timestamptz | NOT NULL DEFAULT now() | |

**Indexes:**
- `books_author_id_idx` (author_id)
- `books_publisher_id_idx` (publisher_id)
- `books_format_idx` (format)
- `books_language_idx` (language)
- `books_price_idx` (price)
- `books_published_date_idx` (published_date DESC)
- `books_average_rating_idx` (average_rating DESC)
- `books_copies_sold_idx` (copies_sold DESC)
- `books_slug_idx` (slug)
- `books_title_trgm_idx` GIN (title gin_trgm_ops)
- `books_is_active_idx` (is_active) WHERE is_active = true

---

### `book_categories`

Junction table. A book can belong to multiple categories.

| Column | Type | Constraints |
|---|---|---|
| book_id | bigint | PK, FK books(id) ON DELETE CASCADE |
| category_id | bigint | PK, FK categories(id) ON DELETE CASCADE |

---

### `book_related`

Curated cross-sell pairs. The recommendation service also falls back to same-category books at runtime.

| Column | Type | Constraints |
|---|---|---|
| book_id | bigint | PK, FK books(id) ON DELETE CASCADE |
| related_book_id | bigint | PK, FK books(id) ON DELETE CASCADE |

**Check:** `book_id <> related_book_id`.

---

## Cart Domain

### `carts`

Guest carts use `session_key`; user carts link to `user_id`. On login, the guest cart is merged into the user cart and its status set to MERGED.

| Column | Type | Constraints |
|---|---|---|
| id | bigserial | PK |
| user_id | bigint | FK users(id) ON DELETE CASCADE, nullable |
| session_key | varchar(36) | NOT NULL, UNIQUE |
| status | varchar(20) | NOT NULL DEFAULT 'ACTIVE', CHECK IN ('ACTIVE','MERGED','ABANDONED') |
| created_at | timestamptz | NOT NULL DEFAULT now() |
| updated_at | timestamptz | NOT NULL DEFAULT now() |

**Indexes:** `carts_user_id_idx` (user_id), `carts_session_key_idx` (session_key).

---

### `cart_items`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | bigserial | PK | |
| cart_id | bigint | NOT NULL, FK carts(id) ON DELETE CASCADE | |
| book_id | bigint | NOT NULL, FK books(id) | |
| quantity | int | NOT NULL, CHECK > 0 | |
| unit_price_snapshot | numeric(10,2) | NOT NULL | Price at time of adding; display only |
| added_at | timestamptz | NOT NULL DEFAULT now() | |

**Unique:** `(cart_id, book_id)` — prevents duplicate line items; `PATCH` increments quantity instead.

---

## Order Domain

### `orders`

Address columns are snapshot-copied from `addresses` at placement so the order record is immutable even if the user later changes their address.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | bigserial | PK | |
| order_number | varchar(20) | NOT NULL, UNIQUE | `BW-{year}-{6-digit seq}` |
| user_id | bigint | NOT NULL, FK users(id) | |
| address_id | bigint | FK addresses(id) ON DELETE SET NULL | |
| shipping_name | varchar(200) | NOT NULL | snapshot |
| shipping_line1 | varchar(255) | NOT NULL | snapshot |
| shipping_line2 | varchar(255) | | snapshot |
| shipping_city | varchar(100) | NOT NULL | snapshot |
| shipping_state | varchar(100) | NOT NULL | snapshot |
| shipping_pin | varchar(10) | NOT NULL | snapshot |
| shipping_country | varchar(100) | NOT NULL | snapshot |
| status | varchar(20) | NOT NULL DEFAULT 'CREATED', CHECK IN ('CREATED','PAID','CONFIRMED','SHIPPED','DELIVERED','CANCELLED','RETURNED') | |
| subtotal | numeric(12,2) | NOT NULL | |
| coupon_code | varchar(50) | | |
| discount | numeric(12,2) | NOT NULL DEFAULT 0 | |
| gift_points_redeemed | int | NOT NULL DEFAULT 0 | |
| tax | numeric(12,2) | NOT NULL | |
| delivery_charge | numeric(12,2) | NOT NULL | |
| total_amount | numeric(12,2) | NOT NULL | |
| idempotency_key | varchar(36) | NOT NULL, UNIQUE | UUID from client |
| placed_at | timestamptz | NOT NULL DEFAULT now() | |
| cancellable_until | timestamptz | NOT NULL | `placed_at + 48h` |
| created_at | timestamptz | NOT NULL DEFAULT now() | |
| updated_at | timestamptz | NOT NULL DEFAULT now() | |

**Indexes:** `orders_user_id_idx` (user_id), `orders_status_idx` (status), `orders_order_number_idx` (order_number), `orders_placed_at_idx` (placed_at DESC).

---

### `order_items`

| Column | Type | Constraints |
|---|---|---|
| id | bigserial | PK |
| order_id | bigint | NOT NULL, FK orders(id) ON DELETE CASCADE |
| book_id | bigint | FK books(id) ON DELETE SET NULL |
| title_snapshot | varchar(500) | NOT NULL |
| quantity | int | NOT NULL, CHECK > 0 |
| unit_price | numeric(10,2) | NOT NULL |
| line_total | numeric(12,2) | NOT NULL |
| expected_delivery_date | date | |

---

### `coupons`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | bigserial | PK | |
| code | varchar(50) | NOT NULL, UNIQUE | Case-insensitive stored uppercase |
| type | varchar(10) | NOT NULL, CHECK IN ('FLAT','PERCENT','FREESHIP') | |
| value | numeric(10,2) | NOT NULL | Rs. amount for FLAT; percentage for PERCENT; 0 for FREESHIP |
| max_discount | numeric(10,2) | | Cap on PERCENT discount |
| min_order_value | numeric(10,2) | NOT NULL DEFAULT 0 | |
| valid_from | date | NOT NULL | |
| valid_to | date | NOT NULL | |
| usage_limit | int | NOT NULL | 0 = unlimited |
| times_used | int | NOT NULL DEFAULT 0, CHECK >= 0 | |
| is_active | boolean | NOT NULL DEFAULT true | |
| created_at | timestamptz | NOT NULL DEFAULT now() | |

---

## Payment Domain

### `payments`

Never stores a full card number. `masked_reference` holds a tokenised or redacted identifier.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | bigserial | PK | |
| order_id | bigint | NOT NULL, FK orders(id) | |
| method | varchar(20) | NOT NULL, CHECK IN ('CREDIT_CARD','DEBIT_CARD','UPI','WALLET') | |
| status | varchar(20) | NOT NULL DEFAULT 'INITIATED', CHECK IN ('INITIATED','SUCCESS','FAILED','REFUNDED') | |
| amount | numeric(12,2) | NOT NULL | |
| card_last4 | varchar(4) | | Only for card payments |
| masked_reference | varchar(100) | | Masked card, masked VPA, or wallet ref |
| transaction_reference | varchar(100) | UNIQUE, nullable | Gateway-assigned after success |
| gateway_response | text | | JSON blob from simulator; never logged |
| idempotency_key | varchar(36) | NOT NULL, UNIQUE | |
| created_at | timestamptz | NOT NULL DEFAULT now() | |

**Indexes:** `payments_order_id_idx` (order_id), `payments_status_idx` (status).

---

### `wallet_transactions`

Append-only ledger. `users.gift_points` is a cached sum; the authoritative balance is reconstructed by summing this table.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | bigserial | PK | |
| user_id | bigint | NOT NULL, FK users(id) | |
| type | varchar(6) | NOT NULL, CHECK IN ('CREDIT','DEBIT') | |
| points | int | NOT NULL, CHECK > 0 | |
| reason | varchar(200) | NOT NULL | Human-readable: "Earned on order BW-2026-000001" |
| order_id | bigint | FK orders(id) ON DELETE SET NULL, nullable | |
| created_at | timestamptz | NOT NULL DEFAULT now() | |

**Indexes:** `wallet_transactions_user_id_idx` (user_id), `wallet_transactions_order_id_idx` (order_id).

---

## Shipping Domain

### `shipments`

| Column | Type | Constraints |
|---|---|---|
| id | bigserial | PK |
| order_id | bigint | NOT NULL, FK orders(id), UNIQUE |
| courier_name | varchar(100) | |
| tracking_number | varchar(100) | |
| status | varchar(20) | NOT NULL DEFAULT 'PENDING', CHECK IN ('PENDING','DISPATCHED','IN_TRANSIT','DELIVERED','RETURNED') |
| shipped_at | timestamptz | |
| expected_delivery_date | date | |
| delivered_at | timestamptz | |
| created_at | timestamptz | NOT NULL DEFAULT now() |
| updated_at | timestamptz | NOT NULL DEFAULT now() |

---

### `shipping_rates`

One row per pin prefix. The row with `is_default = true` and `pin_prefix IS NULL` is the fallback.

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | bigserial | PK | |
| pin_prefix | varchar(3) | UNIQUE, nullable | e.g. '600', '110' |
| base_rate | numeric(8,2) | NOT NULL | Rs. charged if below free threshold |
| free_above_amount | numeric(10,2) | NOT NULL | Order subtotal above which delivery is free |
| eta_days | int | NOT NULL | Business days |
| is_default | boolean | NOT NULL DEFAULT false | Only one true allowed (partial index) |

---

## Review Domain

### `reviews`

| Column | Type | Constraints | Notes |
|---|---|---|---|
| id | bigserial | PK | |
| book_id | bigint | NOT NULL, FK books(id) ON DELETE CASCADE | |
| user_id | bigint | NOT NULL, FK users(id) | |
| rating | int | NOT NULL, CHECK BETWEEN 1 AND 5 | |
| body | varchar(100) | NOT NULL | Max 100 chars enforced DB + service |
| created_at | timestamptz | NOT NULL DEFAULT now() | |

**Unique:** `(user_id, book_id)` — one review per user per book.

**Indexes:** `reviews_book_id_idx` (book_id), `reviews_user_id_idx` (user_id).

On insert, `books.average_rating` is recalculated via a service call (not a trigger) and persisted.

---

## Wishlist Domain

### `wishlists`

One wishlist per user (UNIQUE on user_id).

| Column | Type | Constraints |
|---|---|---|
| id | bigserial | PK |
| user_id | bigint | NOT NULL, FK users(id) ON DELETE CASCADE, UNIQUE |
| created_at | timestamptz | NOT NULL DEFAULT now() |

### `wishlist_items`

| Column | Type | Constraints |
|---|---|---|
| id | bigserial | PK |
| wishlist_id | bigint | NOT NULL, FK wishlists(id) ON DELETE CASCADE |
| book_id | bigint | NOT NULL, FK books(id) ON DELETE CASCADE |
| added_at | timestamptz | NOT NULL DEFAULT now() |

**Unique:** `(wishlist_id, book_id)`.

---

## Index Summary

All foreign key columns have an index. Additional indexes cover every column used in `WHERE`, `ORDER BY`, or full-text search:

| Index | Type | Purpose |
|---|---|---|
| books_title_trgm_idx | GIN (pg_trgm) | Partial-match search on title |
| books_price_idx | BTREE | Price-range filter and sort |
| books_average_rating_idx | BTREE DESC | Best-rated sort and recommendation scoring |
| books_copies_sold_idx | BTREE DESC | Bestseller sort and scoring |
| books_published_date_idx | BTREE DESC | Newest sort and new-launches section |
| books_language_idx | BTREE | Language filter |
| books_format_idx | BTREE | Format filter |
| orders_status_idx | BTREE | Order management queries |
| orders_placed_at_idx | BTREE DESC | Order history timeline |
| wallet_transactions_user_id_idx | BTREE | Balance reconstruction and history |
| refresh_tokens_token_hash_idx | BTREE | O(1) token lookup on every request |
