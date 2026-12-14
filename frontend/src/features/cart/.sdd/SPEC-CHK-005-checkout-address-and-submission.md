# SPEC-CHK-005: Checkout Address and Order Submission UI

## 1. Specification Metadata

- Specification ID: SPEC-CHK-005
- Feature Name: Checkout Address and Order Submission UI
- Domain: CHK
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-CHK-001, SPEC-PROFILE-002, SPEC-ORDER-001, SPEC-UI-006
- Related Tasks: TASK-CHK-005

## 2. Purpose

Documents how the cart page collects a delivery address, shows the summary and submits the order.

## 3. Scope

### In Scope
- Address form/selector, coupon field, gift-points input, summary, "proceed to payment" action in `CartPage`.

### Out of Scope
- Backend placement (SPEC-ORDER-001).

## 4. Functional Requirements

- **FR-CHK-005.1** — `CartPage` shall pre-fill name, email and phone from the signed-in profile and default the form to city Bengaluru, state Karnataka, PIN 560001, country India.
- **FR-CHK-005.2** — The page shall load saved addresses for authenticated users and pre-select the default one when "use saved address" is on.
- **FR-CHK-005.3** — On submit by a guest the page shall navigate to `/login?redirect=/cart`.
- **FR-CHK-005.4** — On submit by a signed-in user the page shall require line 1, city, state and a 6-digit PIN, create an address (`isDefault: true`) unless a saved one is selected, call `orderApi.placeOrder` and navigate to `/payment/:orderNumber`.
- **FR-CHK-005.5** — The page shall display the server `detail` or `message` on failure.

## 5. Business Rules

- **BR-CHK-005.1** — A new address is always saved with `isDefault: true` when the form is used.
- **BR-CHK-005.2** — `LoginPage` reads router state `from`, not the `redirect` query parameter (D-15).
- **BR-CHK-005.3** — `orderApi.placeOrder` generates a new `Idempotency-Key` (UUID) on each call unless one is passed; `CartPage` does not pass one.

## 6. User Workflow

1. User reviews items.
2. User enters or selects an address, optionally a coupon and gift points.
3. User clicks proceed.
4. Address is created, order placed, page navigates to payment.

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

Guest cannot place an order: the order endpoints require authentication.

## 13. Acceptance Criteria

GIVEN a signed-in user with a valid address
WHEN they click proceed to payment
THEN an address is created, an order is placed and the browser navigates to /payment/{orderNumber}

## 14. Existing Test Coverage

- None verified. No frontend test covers `CartPage`.

## 15. Dependencies

- SPEC-PROFILE-002
- SPEC-ORDER-001

## 16. Traceability

- Specification ID: SPEC-CHK-005
- Requirement IDs: FR-CHK-005.1, FR-CHK-005.2, FR-CHK-005.3, FR-CHK-005.4, FR-CHK-005.5, BR-CHK-005.1, BR-CHK-005.2, BR-CHK-005.3
- Backend source files: None
- Frontend source files: `frontend/src/features/cart/CartPage.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`; `frontend/src/components/QuantityStepper.tsx`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Each submit creates a new address row even if an identical one exists.
- The submit button is disabled while `isSubmittingOrder` is true, which limits double submission from the UI; the idempotency key itself is regenerated on every call.
