# SPEC-DB-003: Constraints and Indexes

## 1. Specification Metadata

- Specification ID: SPEC-DB-003
- Feature Name: Constraints and Indexes
- Domain: DB
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-DB-002, SPEC-SEARCH-002
- Related Tasks: TASK-DB-003

## 2. Purpose

Records the integrity rules and performance indexes defined in the schema.

## 3. Scope

### In Scope
- CHECK, UNIQUE, FOREIGN KEY constraints and CREATE INDEX statements in V1.

### Out of Scope
- Application-level validation.

## 4. Functional Requirements

- **FR-DB-003.1** — Unique constraints: `users.email`, `refresh_tokens.token_hash`, `categories.slug`, `authors.slug`, `books.slug`, `carts.session_key`, `(cart_id, book_id)` on `cart_items`, `orders.order_number`, `orders.idempotency_key`, `coupons.code`, `payments.transaction_reference`, `payments.idempotency_key`, `shipments.order_id`, `shipping_rates.pin_prefix`, `(user_id, book_id)` on `reviews`, `wishlists.user_id`, `(wishlist_id, book_id)` on `wishlist_items`.
- **FR-DB-003.2** — CHECK constraints: `users.role` in (GUEST, CUSTOMER, ADMIN) and `gift_points >= 0`; `books.format` in (PAPERBACK, HARDCOVER, EBOOK), `stock_quantity >= 0`, `copies_sold >= 0`, average rating 0–5; `carts.status` in (ACTIVE, MERGED, ABANDONED); `cart_items.quantity > 0`; `orders.status` (seven values); `order_items.quantity > 0`; `coupons.type` in (FLAT, PERCENT, FREESHIP) and `times_used >= 0`; `payments.method` and `payments.status`; `wallet_transactions.type` and `points > 0`; `shipments.status`; `reviews.rating` 1–5; `book_related` forbids self reference.
- **FR-DB-003.3** — A partial unique index `shipping_rates_default_idx` allows at most one default shipping rate.
- **FR-DB-003.4** — Indexes exist on foreign keys and filter/sort columns, including `books_title_trgm_idx` (GIN, `gin_trgm_ops`) and partial index `books_is_active_idx`.
- **FR-DB-003.5** — Cascade rules: addresses, refresh tokens, wishlists and author follows are deleted with their user; cart items with their cart; order items with their order; reviews with their book.

## 5. Business Rules

- **BR-DB-003.1** — The database constraint `stock_quantity >= 0` is a second line of defence behind the service stock checks.
- **BR-DB-003.2** — No unique constraint exists on `categories.name` or on `publishers.name`.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Authoritative text: `V1__schema.sql`.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/resources/db/migration/V1__schema.sql` — DDL.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a duplicate email
WHEN a user row is inserted
THEN the database rejects it

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-DB-002

## 16. Traceability

- Specification ID: SPEC-DB-003
- Requirement IDs: FR-DB-003.1, FR-DB-003.2, FR-DB-003.3, FR-DB-003.4, FR-DB-003.5, BR-DB-003.1, BR-DB-003.2
- Backend source files: `backend/src/main/resources/db/migration/V1__schema.sql`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Constraints are not covered by automated tests.
