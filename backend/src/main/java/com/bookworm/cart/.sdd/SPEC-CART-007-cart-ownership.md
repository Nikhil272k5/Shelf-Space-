# SPEC-CART-007: Cart Ownership Enforcement

## 1. Specification Metadata

- Specification ID: SPEC-CART-007
- Feature Name: Cart Ownership Enforcement
- Domain: CART
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-CART-004, SPEC-CART-005
- Related Tasks: TASK-CART-007

## 2. Purpose

Ensures a caller can only modify cart lines that belong to their own cart.

## 3. Scope

### In Scope
- `CartService.ensureCartOwnership`.

### Out of Scope
- None

## 4. Functional Requirements

- **FR-CART-007.1** — For item updates and removals the system shall accept the request if the cart belongs to the authenticated user (same user id) or the supplied `X-Session-Key` equals the cart's `session_key`.
- **FR-CART-007.2** — Otherwise the system shall throw `BusinessRuleException("Cart item does not belong to your cart")` (HTTP 422).

## 5. Business Rules

- **BR-CART-007.1** — Ownership failure is reported as 422, not 403 or 404.

## 6. User Workflow

1. Update/remove request arrives with item id.
2. Item and its cart are loaded.
3. Ownership is evaluated; mismatch raises 422.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

`cart_items.cart_id` → `carts.user_id` / `carts.session_key`.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — `ensureCartOwnership`.

## 11. Error Handling

422 on mismatch.

## 12. Security Considerations

Prevents cross-cart modification.

## 13. Acceptance Criteria

GIVEN a cart item belonging to another user
WHEN an update or removal is attempted
THEN a 422 response is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CART-001
- SPEC-CART-002

## 16. Traceability

- Specification ID: SPEC-CART-007
- Requirement IDs: FR-CART-007.1, FR-CART-007.2, BR-CART-007.1
- Backend source files: `backend/src/main/java/com/bookworm/cart/service/CartService.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: `Cart` → `carts` (V1__schema.sql); `CartItem` → `cart_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Add, merge and get operations do not use this check; they resolve the cart from identity.
