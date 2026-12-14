# Domain Model

Tables are created by `V1__schema.sql`. Entities map to them as listed in [`traceability/SPEC_TO_DATABASE.md`](traceability/SPEC_TO_DATABASE.md). Author follows have no JPA entity and use native SQL.

```mermaid
erDiagram
    users ||--o{ addresses : has
    users ||--o{ refresh_tokens : owns
    users |o--o{ carts : owns
    users ||--o{ orders : places
    users ||--o{ reviews : writes
    users ||--o| wishlists : owns
    users ||--o{ wallet_transactions : has
    users ||--o{ author_follows : makes
    authors ||--o{ author_follows : followed_by
    authors ||--o{ books : writes
    categories |o--o{ categories : parent_of
    publishers ||--o{ books : publishes
    books }o--o{ categories : book_categories
    books }o--o{ books : book_related
    books ||--o{ reviews : receives
    books ||--o{ cart_items : in
    books ||--o{ wishlist_items : in
    books ||--o{ order_items : sold_as
    carts ||--o{ cart_items : contains
    wishlists ||--o{ wishlist_items : contains
    orders ||--o{ order_items : contains
    orders ||--o{ payments : paid_by
    orders ||--o| shipments : shipped_as
    orders |o--o{ wallet_transactions : references
```

Relationships were checked against the `REFERENCES` clauses in `V1__schema.sql`. Notes:

- `orders.coupon_code` is a plain `VARCHAR(50)`; there is no foreign key from `orders` to `coupons`, so `coupons` is not drawn as related.
- `carts.user_id` is nullable (guest carts are identified by a unique `session_key`).
- `books.author_id` and `books.publisher_id` are single, non-null references. `orders.address_id` and `order_items.book_id` are nullable (`ON DELETE SET NULL`).
- Unique constraints include `reviews(user_id, book_id)`, `cart_items(cart_id, book_id)`, `wishlist_items(wishlist_id, book_id)`, `shipments(order_id)`, and idempotency keys on `orders` and `payments`.

## Aggregates

| Aggregate | Tables | Specifications |
|---|---|---|
| Member | `users`, `addresses`, `refresh_tokens`, `wallet_transactions` | AUTH, PROFILE, CPN-005/006 |
| Catalogue | `books`, `authors`, `publishers`, `categories`, `book_categories`, `book_related` | CAT, SEARCH |
| Cart | `carts`, `cart_items` | CART |
| Order | `orders`, `order_items`, `coupons` | CHK, CPN, ORDER |
| Payment | `payments` | PAY |
| Shipping | `shipments`, `shipping_rates` | SHIP |
| Community | `reviews`, `wishlists`, `wishlist_items`, `author_follows` | REV, WISH, FOLLOW |

## Key Lifecycles

- **Order status**: CREATED -> PAID (payment success) or CANCELLED (cancellable in CREATED, PAID, CONFIRMED). CONFIRMED, SHIPPED, DELIVERED and RETURNED are valid values but no code sets them (SPEC-ORDER-007, D-09).
- **Refresh token**: issued -> revoked on first use (SPEC-AUTH-004).
- **Gift points**: debited at order placement, credited back on cancellation, earned at 2% of the paid amount on payment success (SPEC-CPN-005, SPEC-CPN-006).

## Pricing Formula

subtotal -> minus coupon -> minus gift-point discount (capped at 20% of the post-coupon amount) -> taxable amount; tax = 12.36% of taxable amount (HALF_UP); delivery from `shipping_rates` by PIN prefix (free above the rate threshold or with a FREESHIP coupon); total = taxable + tax + delivery (SPEC-CHK-002 to 004).
