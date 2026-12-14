# SPEC-UI-006: Cart, Checkout, Payment and Order Pages

## 1. Specification Metadata

- Specification ID: SPEC-UI-006
- Feature Name: Cart, Checkout, Payment and Order Pages
- Domain: UI
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-CART-002, SPEC-CHK-005, SPEC-PAY-005, SPEC-ORDER-002, SPEC-ORDER-004
- Related Tasks: TASK-UI-006

## 2. Purpose

The purchase journey screens from cart to order history.

## 3. Scope

### In Scope
- `CartPage`, `PaymentPage`, `OrderSuccessPage`, `MyOrdersPage`, `WishlistPage`, `MyWritersPage`.

### Out of Scope
- Detailed behaviour (see the related specifications).

## 4. Functional Requirements

- **FR-UI-006.1** — `CartPage` shall display items, quote, coupon, gift points, address, PIN and place-order controls (SPEC-CHK-005).
- **FR-UI-006.2** — `PaymentPage` and `OrderSuccessPage` shall implement SPEC-PAY-005.
- **FR-UI-006.3** — `MyOrdersPage` shall implement SPEC-ORDER-002, SPEC-ORDER-004 and SPEC-ORDER-005.
- **FR-UI-006.4** — `WishlistPage` and `MyWritersPage` shall implement SPEC-WISH-001 and SPEC-FOLLOW-003.

## 5. Business Rules

- **BR-UI-006.1** — Details are documented in the referenced specifications to avoid duplication.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

See files.

## 10. Backend Implementation Mapping

- No backend source file. Implementation is in the frontend files listed in section 9.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a signed-in user with a cart
WHEN the user places an order and pays
THEN the browser passes through `/cart` → `/payment/:orderNumber` → `/orders/success/:orderNumber`

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CHK-005
- SPEC-PAY-005

## 16. Traceability

- Specification ID: SPEC-UI-006
- Requirement IDs: FR-UI-006.1, FR-UI-006.2, FR-UI-006.3, FR-UI-006.4, BR-UI-006.1
- Backend source files: None
- Frontend source files: `frontend/src/features/cart/CartPage.tsx`; `frontend/src/features/payment/PaymentPage.tsx`; `frontend/src/features/order/OrderSuccessPage.tsx`; `frontend/src/features/order/MyOrdersPage.tsx`; `frontend/src/features/wishlist/WishlistPage.tsx`; `frontend/src/features/writers/MyWritersPage.tsx`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No end-to-end test exists although `npm run e2e` is defined (D-18/D-20).
