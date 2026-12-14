# SPEC-SEC-003: Resource Ownership Enforcement

## 1. Specification Metadata

- Specification ID: SPEC-SEC-003
- Feature Name: Resource Ownership Enforcement
- Domain: SEC
- Version: 1.0
- Status: Partially Implemented
- Priority: High
- Related Specifications: SPEC-SEC-001, SPEC-CART-007, SPEC-ORDER-003, SPEC-PAY-004, SPEC-SHIP-002, SPEC-PROFILE-002
- Related Tasks: TASK-SEC-003

## 2. Purpose

Summarises, per resource, how the application ensures that a user can act only on their own data.

## 3. Scope

### In Scope
- Cross-cutting matrix of ownership checks.

### Out of Scope
- Role checks (SPEC-SEC-004).

## 4. Functional Requirements

- **FR-SEC-003.1** — Cart item update/removal shall reject items of a cart not owned by the caller (SPEC-CART-007).
- **FR-SEC-003.2** — Order read, cancel and reorder shall return 404 for orders of another user.
- **FR-SEC-003.3** — Order placement shall return 404 for an address of another user.
- **FR-SEC-003.4** — Payment initiation shall return 404 for an order of another user.
- **FR-SEC-003.5** — Address update/delete shall be restricted to the owner (SPEC-PROFILE-003/004).
- **FR-SEC-003.6** — Wishlist, follows and reviews shall use the principal's identity for every operation.
- **FR-SEC-003.7** — Payment lookup (`GET /payments/{reference}`), refund and shipment tracking (`GET /shipments/{orderNumber}`) shall not compare the caller with the owner (D-12).

## 5. Business Rules

- **BR-SEC-003.1** — Where ownership fails the service answers 404 (orders, addresses, payments initiation) or 422 (cart items) so as to not disclose existence.
- **BR-SEC-003.2** — Idempotent replays return the stored order or payment before any ownership check.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — Order and address checks.
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` — Order check on initiation only.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — Cart item ownership.
- `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java` — No ownership check.
- `backend/src/main/java/com/bookworm/member/service/AddressService.java` — Address ownership.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

See business rules. Gaps are recorded, not corrected.

## 13. Acceptance Criteria

GIVEN two users A and B
WHEN B requests A's order number
THEN HTTP 404 is returned

GIVEN two users A and B
WHEN B requests A's shipment
THEN the shipment is returned (gap D-12)

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-SEC-001

## 16. Traceability

- Specification ID: SPEC-SEC-003
- Requirement IDs: FR-SEC-003.1, FR-SEC-003.2, FR-SEC-003.3, FR-SEC-003.4, FR-SEC-003.5, FR-SEC-003.6, FR-SEC-003.7, BR-SEC-003.1, BR-SEC-003.2
- Backend source files: `backend/src/main/java/com/bookworm/order/service/OrderService.java`; `backend/src/main/java/com/bookworm/payment/service/PaymentService.java`; `backend/src/main/java/com/bookworm/cart/service/CartService.java`; `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java`; `backend/src/main/java/com/bookworm/member/service/AddressService.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. Ownership is enforced for carts, orders, addresses, payment initiation, but not for payment lookup/refund and shipment tracking

## 18. Constraints and Limitations

- No automated security test exists.
