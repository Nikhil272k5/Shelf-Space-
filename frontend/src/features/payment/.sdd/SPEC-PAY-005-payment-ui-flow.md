# SPEC-PAY-005: Payment Page and Order Success Flow

## 1. Specification Metadata

- Specification ID: SPEC-PAY-005
- Feature Name: Payment Page and Order Success Flow
- Domain: PAY
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-PAY-001, SPEC-ORDER-003, SPEC-UI-006
- Related Tasks: TASK-PAY-005

## 2. Purpose

The browser flow that follows order placement: choose a payment method, pay, and see a confirmation.

## 3. Scope

### In Scope
- `PaymentPage` and `OrderSuccessPage`.

### Out of Scope
- Backend settlement (SPEC-PAY-001).

## 4. Functional Requirements

- **FR-PAY-005.1** — `PaymentPage` shall load the order via `orderApi.getOrder(orderNumber)` and show "Order Not Found" with a Return Home action if it cannot be loaded.
- **FR-PAY-005.2** — The page shall offer CREDIT_CARD, DEBIT_CARD, UPI and wallet tabs and pre-fill demonstration values.
- **FR-PAY-005.3** — On a response with `status === SUCCESS` the page shall call `clearCart()` and navigate to `/orders/success/:orderNumber`; otherwise it shall show a declined message; on an error it shall show `response.data.detail` or a generic message.
- **FR-PAY-005.4** — `OrderSuccessPage` shall display the confirmation for the order number in the URL.

## 5. Business Rules

- **BR-PAY-005.1** — Both routes are wrapped by `ProtectedRoute`.

## 6. User Workflow

1. Order placed → `/payment/:orderNumber`.
2. User pays.
3. Success → `/orders/success/:orderNumber`.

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

GIVEN a successful payment response
WHEN the user submits the payment form
THEN the browser navigates to /orders/success/{orderNumber}

## 14. Existing Test Coverage

- None verified. No frontend test covers `PaymentPage`.

## 15. Dependencies

- SPEC-PAY-001
- SPEC-ORDER-003

## 16. Traceability

- Specification ID: SPEC-PAY-005
- Requirement IDs: FR-PAY-005.1, FR-PAY-005.2, FR-PAY-005.3, FR-PAY-005.4, BR-PAY-005.1
- Backend source files: None
- Frontend source files: `frontend/src/features/payment/PaymentPage.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`; `frontend/src/features/order/OrderSuccessPage.tsx`; `frontend/src/App.tsx`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The success page is reachable by URL for any order number the user can load.
- Demo defaults are pre-filled in the form state.
