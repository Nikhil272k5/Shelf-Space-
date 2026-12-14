# Specification → Database Traceability

Entities map to tables created by `backend/src/main/resources/db/migration/V1__schema.sql`; reference and seed data come from V2 and V3. Author follows have no JPA entity and use native SQL. "—" means the specification has no persistence of its own.

| Spec ID | Entity | Database Table | Migration |
|---|---|---|---|
| SPEC-FOUND-001 | — | — | — |
| SPEC-FOUND-002 | — | — | — |
| SPEC-FOUND-003 | — | — | — |
| SPEC-FOUND-004 | — | — | — |
| SPEC-AUTH-001 | User | `users` | V1__schema.sql |
| SPEC-AUTH-001 | RefreshToken | `refresh_tokens` | V1__schema.sql |
| SPEC-AUTH-002 | User | `users` | V1__schema.sql |
| SPEC-AUTH-002 | RefreshToken | `refresh_tokens` | V1__schema.sql |
| SPEC-AUTH-003 | — | — | — |
| SPEC-AUTH-004 | RefreshToken | `refresh_tokens` | V1__schema.sql |
| SPEC-AUTH-005 | RefreshToken | `refresh_tokens` | V1__schema.sql |
| SPEC-AUTH-006 | User | `users` | V1__schema.sql |
| SPEC-AUTH-007 | User | `users` | V1__schema.sql |
| SPEC-AUTH-008 | — | — | — |
| SPEC-PROFILE-001 | Address | `addresses` | V1__schema.sql |
| SPEC-PROFILE-002 | Address | `addresses` | V1__schema.sql |
| SPEC-PROFILE-003 | Address | `addresses` | V1__schema.sql |
| SPEC-PROFILE-004 | Address | `addresses` | V1__schema.sql |
| SPEC-PROFILE-005 | User | `users` | V1__schema.sql |
| SPEC-PROFILE-005 | Address | `addresses` | V1__schema.sql |
| SPEC-CAT-001 | Book | `books` | V1__schema.sql; seed V3__seed_data.sql |
| SPEC-CAT-001 | Author | `authors` | V1__schema.sql |
| SPEC-CAT-001 | Publisher | `publishers` | V1__schema.sql |
| SPEC-CAT-001 | Category | `categories, book_categories` | V1__schema.sql; V2__reference_data.sql |
| SPEC-CAT-002 | Category | `categories` | V1__schema.sql; V2__reference_data.sql |
| SPEC-CAT-003 | Publisher | `publishers` | V1__schema.sql; V2__reference_data.sql |
| SPEC-CAT-004 | Author | `authors` | V1__schema.sql; V3__seed_data.sql (25 authors) |
| SPEC-CAT-005 | (no entity; native query) | `book_related` | V1__schema.sql; V3__seed_data.sql |
| SPEC-CAT-006 | Book | `books` | V1__schema.sql |
| SPEC-CAT-006 | Category | `book_categories` | V1__schema.sql |
| SPEC-SEARCH-001 | Book | `books` | V1__schema.sql |
| SPEC-SEARCH-002 | Book | `books` | V1__schema.sql |
| SPEC-SEARCH-002 | Category | `book_categories` | V1__schema.sql |
| SPEC-SEARCH-003 | Book | `books` | V1__schema.sql |
| SPEC-SEARCH-004 | Book | `books` | V1__schema.sql |
| SPEC-SEARCH-005 | ShippingRate | `shipping_rates` | V1__schema.sql; V2__reference_data.sql |
| SPEC-SEARCH-006 | — | — | — |
| SPEC-CART-001 | Cart | `carts` | V1__schema.sql |
| SPEC-CART-001 | CartItem | `cart_items` | V1__schema.sql |
| SPEC-CART-002 | Cart | `carts` | V1__schema.sql |
| SPEC-CART-002 | CartItem | `cart_items` | V1__schema.sql |
| SPEC-CART-003 | Cart | `carts` | V1__schema.sql |
| SPEC-CART-003 | CartItem | `cart_items` | V1__schema.sql |
| SPEC-CART-004 | Cart | `carts` | V1__schema.sql |
| SPEC-CART-004 | CartItem | `cart_items` | V1__schema.sql |
| SPEC-CART-005 | Cart | `carts` | V1__schema.sql |
| SPEC-CART-005 | CartItem | `cart_items` | V1__schema.sql |
| SPEC-CART-006 | Cart | `carts` | V1__schema.sql |
| SPEC-CART-006 | CartItem | `cart_items` | V1__schema.sql |
| SPEC-CART-007 | Cart | `carts` | V1__schema.sql |
| SPEC-CART-007 | CartItem | `cart_items` | V1__schema.sql |
| SPEC-CHK-001 | Cart/CartItem | `carts, cart_items` | V1__schema.sql |
| SPEC-CHK-001 | ShippingRate | `shipping_rates` | V1__schema.sql; V2__reference_data.sql |
| SPEC-CHK-002 | — | — | — |
| SPEC-CHK-003 | — | — | — |
| SPEC-CHK-004 | ShippingRate | `shipping_rates` | V1__schema.sql; V2__reference_data.sql |
| SPEC-CHK-005 | — | — | — |
| SPEC-CPN-001 | Coupon | `coupons` | V1__schema.sql; V2__reference_data.sql |
| SPEC-CPN-002 | Coupon | `coupons` | V1__schema.sql; V2__reference_data.sql |
| SPEC-CPN-003 | Coupon | `coupons` | V1__schema.sql; V2__reference_data.sql |
| SPEC-CPN-004 | Coupon | `coupons` | V1__schema.sql; V2__reference_data.sql |
| SPEC-CPN-005 | WalletTransaction | `wallet_transactions` | V1__schema.sql |
| SPEC-CPN-005 | User | `users (gift_points)` | V1__schema.sql |
| SPEC-CPN-006 | WalletTransaction | `wallet_transactions` | V1__schema.sql |
| SPEC-CPN-006 | User | `users (gift_points)` | V1__schema.sql |
| SPEC-PAY-001 | Payment | `payments` | V1__schema.sql |
| SPEC-PAY-001 | Order | `orders (status)` | V1__schema.sql |
| SPEC-PAY-002 | — | — | — |
| SPEC-PAY-003 | Payment | `payments` | V1__schema.sql |
| SPEC-PAY-004 | Payment | `payments` | V1__schema.sql |
| SPEC-PAY-005 | — | — | — |
| SPEC-ORDER-001 | Order | `orders` | V1__schema.sql |
| SPEC-ORDER-001 | OrderItem | `order_items` | V1__schema.sql |
| SPEC-ORDER-001 | WalletTransaction | `wallet_transactions` | V1__schema.sql |
| SPEC-ORDER-001 | Book | `books (stock_quantity)` | V1__schema.sql |
| SPEC-ORDER-001 | Coupon | `coupons (times_used)` | V1__schema.sql |
| SPEC-ORDER-002 | Order | `orders` | V1__schema.sql |
| SPEC-ORDER-002 | OrderItem | `order_items` | V1__schema.sql |
| SPEC-ORDER-003 | Order | `orders` | V1__schema.sql |
| SPEC-ORDER-003 | OrderItem | `order_items` | V1__schema.sql |
| SPEC-ORDER-004 | Order | `orders` | V1__schema.sql |
| SPEC-ORDER-004 | OrderItem | `order_items` | V1__schema.sql |
| SPEC-ORDER-004 | WalletTransaction | `wallet_transactions` | V1__schema.sql |
| SPEC-ORDER-005 | OrderItem | `order_items` | V1__schema.sql |
| SPEC-ORDER-005 | CartItem | `cart_items` | V1__schema.sql |
| SPEC-ORDER-006 | Order | `orders (idempotency_key)` | V1__schema.sql |
| SPEC-ORDER-007 | Order | `orders (status)` | V1__schema.sql |
| SPEC-SHIP-001 | ShippingRate | `shipping_rates` | V1__schema.sql; V3__seed_data.sql (rows) |
| SPEC-SHIP-002 | Shipment | `shipments` | V1__schema.sql |
| SPEC-SHIP-003 | Shipment | `shipments` | V1__schema.sql |
| SPEC-REV-001 | Review | `reviews` | V1__schema.sql |
| SPEC-REV-002 | Review | `reviews` | V1__schema.sql |
| SPEC-REV-002 | Book | `books (average_rating)` | V1__schema.sql |
| SPEC-REV-003 | Book | `books (average_rating)` | V1__schema.sql; V3__seed_data.sql |
| SPEC-WISH-001 | Wishlist | `wishlists` | V1__schema.sql |
| SPEC-WISH-001 | WishlistItem | `wishlist_items` | V1__schema.sql |
| SPEC-WISH-002 | Wishlist | `wishlists` | V1__schema.sql |
| SPEC-WISH-002 | WishlistItem | `wishlist_items` | V1__schema.sql |
| SPEC-WISH-003 | Wishlist | `wishlists` | V1__schema.sql |
| SPEC-WISH-003 | WishlistItem | `wishlist_items` | V1__schema.sql |
| SPEC-WISH-004 | Wishlist | `wishlists` | V1__schema.sql |
| SPEC-WISH-004 | WishlistItem | `wishlist_items` | V1__schema.sql |
| SPEC-FOLLOW-001 | (join table, no entity) | `author_follows` | V1__schema.sql |
| SPEC-FOLLOW-002 | (join table, no entity) | `author_follows` | V1__schema.sql |
| SPEC-FOLLOW-003 | (join table, no entity) | `author_follows` | V1__schema.sql |
| SPEC-FOLLOW-003 | Author | `authors` | V1__schema.sql |
| SPEC-REC-001 | Book | `books` | V1__schema.sql |
| SPEC-REC-001 | Order | `orders` | V1__schema.sql |
| SPEC-REC-001 | OrderItem | `order_items` | V1__schema.sql |
| SPEC-REC-002 | Book | `books` | V1__schema.sql |
| SPEC-REC-003 | Book | `books` | V1__schema.sql |
| SPEC-REC-004 | — | — | — |
| SPEC-ADMIN-001 | Book | `books` | V1__schema.sql |
| SPEC-ADMIN-002 | Book | `books` | V1__schema.sql |
| SPEC-ADMIN-003 | Book | `books` | V1__schema.sql |
| SPEC-ADMIN-004 | Order | `orders` | V1__schema.sql |
| SPEC-ADMIN-005 | — | — | — |
| SPEC-ADMIN-006 | — | — | — |
| SPEC-UI-001 | — | — | — |
| SPEC-UI-002 | — | — | — |
| SPEC-UI-003 | — | — | — |
| SPEC-UI-004 | — | — | — |
| SPEC-UI-005 | — | — | — |
| SPEC-UI-006 | — | — | — |
| SPEC-UI-007 | — | — | — |
| SPEC-UI-008 | — | — | — |
| SPEC-UI-009 | — | — | — |
| SPEC-SEC-001 | — | — | — |
| SPEC-SEC-002 | — | — | — |
| SPEC-SEC-003 | — | — | — |
| SPEC-SEC-004 | User | `users (role, is_active)` | V1__schema.sql |
| SPEC-DB-001 | — | — | — |
| SPEC-DB-002 | User | `users` | V1__schema.sql |
| SPEC-DB-002 | Address | `addresses` | V1__schema.sql |
| SPEC-DB-002 | RefreshToken | `refresh_tokens` | V1__schema.sql |
| SPEC-DB-002 | Category | `categories` | V1__schema.sql |
| SPEC-DB-002 | Author | `authors` | V1__schema.sql |
| SPEC-DB-002 | Publisher | `publishers` | V1__schema.sql |
| SPEC-DB-002 | Book | `books` | V1__schema.sql |
| SPEC-DB-002 | (join) | `book_categories` | V1__schema.sql |
| SPEC-DB-002 | (join) | `book_related` | V1__schema.sql |
| SPEC-DB-002 | Cart | `carts` | V1__schema.sql |
| SPEC-DB-002 | CartItem | `cart_items` | V1__schema.sql |
| SPEC-DB-002 | Order | `orders` | V1__schema.sql |
| SPEC-DB-002 | OrderItem | `order_items` | V1__schema.sql |
| SPEC-DB-002 | Coupon | `coupons` | V1__schema.sql |
| SPEC-DB-002 | Payment | `payments` | V1__schema.sql |
| SPEC-DB-002 | WalletTransaction | `wallet_transactions` | V1__schema.sql |
| SPEC-DB-002 | Shipment | `shipments` | V1__schema.sql |
| SPEC-DB-002 | ShippingRate | `shipping_rates` | V1__schema.sql |
| SPEC-DB-002 | Review | `reviews` | V1__schema.sql |
| SPEC-DB-002 | Wishlist | `wishlists` | V1__schema.sql |
| SPEC-DB-002 | WishlistItem | `wishlist_items` | V1__schema.sql |
| SPEC-DB-002 | (join) | `author_follows` | V1__schema.sql |
| SPEC-DB-003 | — | — | — |
| SPEC-DB-004 | — | — | — |
| SPEC-DB-005 | — | — | — |
| SPEC-DB-006 | User | `users` | V1__schema.sql |
| SPEC-DB-006 | Book | `books` | V1__schema.sql |
| SPEC-DB-006 | Cart | `carts` | V1__schema.sql |
| SPEC-DB-006 | Order | `orders` | V1__schema.sql |
| SPEC-INFRA-001 | — | — | — |
| SPEC-INFRA-002 | — | — | — |
| SPEC-INFRA-003 | — | — | — |
| SPEC-INFRA-004 | — | — | — |
| SPEC-INFRA-005 | — | — | — |
| SPEC-INFRA-006 | — | — | — |
| SPEC-TEST-001 | — | — | — |
| SPEC-TEST-002 | — | — | — |
| SPEC-TEST-003 | — | — | — |
| SPEC-TEST-004 | — | — | — |
