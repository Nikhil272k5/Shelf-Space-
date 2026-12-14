# SPEC-DB-002: Entities and Relational Schema

## 1. Specification Metadata

- Specification ID: SPEC-DB-002
- Feature Name: Entities and Relational Schema
- Domain: DB
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-DB-001, SPEC-DB-003, SPEC-DB-006
- Related Tasks: TASK-DB-002

## 2. Purpose

Maps the relational schema to JPA entities and records the table inventory by domain.

## 3. Scope

### In Scope
- All `@Entity` classes in the backend and the join tables.

### Out of Scope
- Constraints and indexes (SPEC-DB-003).

## 4. Functional Requirements

- **FR-DB-002.1** — Member domain: `User` → `users`, `Address` → `addresses`, `RefreshToken` → `refresh_tokens`.
- **FR-DB-002.2** — Catalogue domain: `Category` → `categories` (self-referencing parent), `Author` → `authors`, `Publisher` → `publishers`, `Book` → `books`, with join tables `book_categories` (many-to-many mapped in `Book`) and `book_related`.
- **FR-DB-002.3** — Cart domain: `Cart` → `carts`, `CartItem` → `cart_items`.
- **FR-DB-002.4** — Order domain: `Order` → `orders`, `OrderItem` → `order_items`, `Coupon` → `coupons`.
- **FR-DB-002.5** — Payment domain: `Payment` → `payments`, `WalletTransaction` → `wallet_transactions`.
- **FR-DB-002.6** — Shipping domain: `Shipment` → `shipments`, `ShippingRate` → `shipping_rates`.
- **FR-DB-002.7** — Review domain: `Review` → `reviews`. Wishlist domain: `Wishlist` → `wishlists`, `WishlistItem` → `wishlist_items`.
- **FR-DB-002.8** — Author follows are stored in `author_follows` without an entity class (accessed with native SQL).
- **FR-DB-002.9** — Money columns shall be NUMERIC with scale 2; timestamps shall be TIMESTAMPTZ.

## 5. Business Rules

- **BR-DB-002.1** — Order items keep a title snapshot and a nullable `book_id` (ON DELETE SET NULL) so history survives book removal.
- **BR-DB-002.2** — Orders keep copies of the shipping address plus a nullable `address_id` (ON DELETE SET NULL).
- **BR-DB-002.3** — Prices on orders are stored at placement time; cart lines store `unit_price_snapshot` but totals use current prices (SPEC-CART-002).

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

See the table inventory in `.sdd/DATABASE_OVERVIEW.md`.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/member/entity/User.java` — Entity.
- `backend/src/main/java/com/bookworm/member/entity/Address.java` — Entity.
- `backend/src/main/java/com/bookworm/member/entity/RefreshToken.java` — Entity.
- `backend/src/main/java/com/bookworm/catalog/entity/Book.java` — Entity with category relation.
- `backend/src/main/java/com/bookworm/catalog/entity/Author.java` — Entity.
- `backend/src/main/java/com/bookworm/catalog/entity/Category.java` — Entity.
- `backend/src/main/java/com/bookworm/catalog/entity/Publisher.java` — Entity.
- `backend/src/main/java/com/bookworm/cart/entity/Cart.java` — Entity.
- `backend/src/main/java/com/bookworm/cart/entity/CartItem.java` — Entity.
- `backend/src/main/java/com/bookworm/order/entity/Order.java` — Entity.
- `backend/src/main/java/com/bookworm/order/entity/OrderItem.java` — Entity.
- `backend/src/main/java/com/bookworm/order/entity/Coupon.java` — Entity.
- `backend/src/main/java/com/bookworm/payment/entity/Payment.java` — Entity.
- `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java` — Entity.
- `backend/src/main/java/com/bookworm/shipping/entity/Shipment.java` — Entity.
- `backend/src/main/java/com/bookworm/shipping/entity/ShippingRate.java` — Entity.
- `backend/src/main/java/com/bookworm/review/entity/Review.java` — Entity.
- `backend/src/main/java/com/bookworm/wishlist/entity/Wishlist.java` — Entity.
- `backend/src/main/java/com/bookworm/wishlist/entity/WishlistItem.java` — Entity.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN the entity classes and V1 schema
WHEN Hibernate validates at startup
THEN no mapping error is reported

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-DB-001

## 16. Traceability

- Specification ID: SPEC-DB-002
- Requirement IDs: FR-DB-002.1, FR-DB-002.2, FR-DB-002.3, FR-DB-002.4, FR-DB-002.5, FR-DB-002.6, FR-DB-002.7, FR-DB-002.8, FR-DB-002.9, BR-DB-002.1, BR-DB-002.2, BR-DB-002.3
- Backend source files: `backend/src/main/java/com/bookworm/member/entity/User.java`; `backend/src/main/java/com/bookworm/member/entity/Address.java`; `backend/src/main/java/com/bookworm/member/entity/RefreshToken.java`; `backend/src/main/java/com/bookworm/catalog/entity/Book.java`; `backend/src/main/java/com/bookworm/catalog/entity/Author.java`; `backend/src/main/java/com/bookworm/catalog/entity/Category.java`; `backend/src/main/java/com/bookworm/catalog/entity/Publisher.java`; `backend/src/main/java/com/bookworm/cart/entity/Cart.java`; `backend/src/main/java/com/bookworm/cart/entity/CartItem.java`; `backend/src/main/java/com/bookworm/order/entity/Order.java`; `backend/src/main/java/com/bookworm/order/entity/OrderItem.java`; `backend/src/main/java/com/bookworm/order/entity/Coupon.java`; `backend/src/main/java/com/bookworm/payment/entity/Payment.java`; `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java`; `backend/src/main/java/com/bookworm/shipping/entity/Shipment.java`; `backend/src/main/java/com/bookworm/shipping/entity/ShippingRate.java`; `backend/src/main/java/com/bookworm/review/entity/Review.java`; `backend/src/main/java/com/bookworm/wishlist/entity/Wishlist.java`; `backend/src/main/java/com/bookworm/wishlist/entity/WishlistItem.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: `User` → `users` (V1__schema.sql); `Address` → `addresses` (V1__schema.sql); `RefreshToken` → `refresh_tokens` (V1__schema.sql); `Category` → `categories` (V1__schema.sql); `Author` → `authors` (V1__schema.sql); `Publisher` → `publishers` (V1__schema.sql); `Book` → `books` (V1__schema.sql); `(join)` → `book_categories` (V1__schema.sql); `(join)` → `book_related` (V1__schema.sql); `Cart` → `carts` (V1__schema.sql); `CartItem` → `cart_items` (V1__schema.sql); `Order` → `orders` (V1__schema.sql); `OrderItem` → `order_items` (V1__schema.sql); `Coupon` → `coupons` (V1__schema.sql); `Payment` → `payments` (V1__schema.sql); `WalletTransaction` → `wallet_transactions` (V1__schema.sql); `Shipment` → `shipments` (V1__schema.sql); `ShippingRate` → `shipping_rates` (V1__schema.sql); `Review` → `reviews` (V1__schema.sql); `Wishlist` → `wishlists` (V1__schema.sql); `WishlistItem` → `wishlist_items` (V1__schema.sql); `(join)` → `author_follows` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- `book_related` is read with native SQL and has no entity.
