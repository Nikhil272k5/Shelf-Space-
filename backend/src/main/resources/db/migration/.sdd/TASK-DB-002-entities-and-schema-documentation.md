# TASK-DB-002: Entities and Relational Schema — Documentation

## 1. Task Information

- Task ID: TASK-DB-002
- Related Specification: SPEC-DB-002
- Domain: DB
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-DB-002 (Entities and Relational Schema). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Maps the relational schema to JPA entities and records the table inventory by domain.

Implementation files and their responsibilities:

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

## 4. Requirements Covered

- FR-DB-002.1
- FR-DB-002.2
- FR-DB-002.3
- FR-DB-002.4
- FR-DB-002.5
- FR-DB-002.6
- FR-DB-002.7
- FR-DB-002.8
- FR-DB-002.9
- BR-DB-002.1
- BR-DB-002.2
- BR-DB-002.3

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/member/entity/User.java`
- `backend/src/main/java/com/bookworm/member/entity/Address.java`
- `backend/src/main/java/com/bookworm/member/entity/RefreshToken.java`
- `backend/src/main/java/com/bookworm/catalog/entity/Book.java`
- `backend/src/main/java/com/bookworm/catalog/entity/Author.java`
- `backend/src/main/java/com/bookworm/catalog/entity/Category.java`
- `backend/src/main/java/com/bookworm/catalog/entity/Publisher.java`
- `backend/src/main/java/com/bookworm/cart/entity/Cart.java`
- `backend/src/main/java/com/bookworm/cart/entity/CartItem.java`
- `backend/src/main/java/com/bookworm/order/entity/Order.java`
- `backend/src/main/java/com/bookworm/order/entity/OrderItem.java`
- `backend/src/main/java/com/bookworm/order/entity/Coupon.java`
- `backend/src/main/java/com/bookworm/payment/entity/Payment.java`
- `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java`
- `backend/src/main/java/com/bookworm/shipping/entity/Shipment.java`
- `backend/src/main/java/com/bookworm/shipping/entity/ShippingRate.java`
- `backend/src/main/java/com/bookworm/review/entity/Review.java`
- `backend/src/main/java/com/bookworm/wishlist/entity/Wishlist.java`
- `backend/src/main/java/com/bookworm/wishlist/entity/WishlistItem.java`

### Newly created documentation files
- `.sdd/specs/18-database-and-persistence/SPEC-DB-002-entities-and-schema.md`
- `.sdd/tasks/TASK-DB-002-entities-and-schema-documentation.md`

## 6. Execution Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. Acceptance Criteria

- SPEC-DB-002 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-DB-002 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-DB-002 matches the code.
2. Compare the endpoints in SPEC-DB-002 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-DB-002 (`.sdd/specs/18-database-and-persistence/SPEC-DB-002-entities-and-schema.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
