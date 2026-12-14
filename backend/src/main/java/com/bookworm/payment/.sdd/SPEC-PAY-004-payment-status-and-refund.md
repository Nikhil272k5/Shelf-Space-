# SPEC-PAY-004: Payment Status Lookup and Refund

## 1. Specification Metadata

- Specification ID: SPEC-PAY-004
- Feature Name: Payment Status Lookup and Refund
- Domain: PAY
- Version: 1.0
- Status: Partially Implemented
- Priority: Medium
- Related Specifications: SPEC-PAY-001, SPEC-SEC-003
- Related Tasks: TASK-PAY-004

## 2. Purpose

Allows a payment to be read by its transaction reference and a successful payment to be marked REFUNDED.

## 3. Scope

### In Scope
- `GET /api/v1/payments/{reference}`.
- `POST /api/v1/payments/{reference}/refund`.

### Out of Scope
- `POST /payments/{reference}/confirm` listed in `api-spec/openapi.yaml` `[NOT IMPLEMENTED]` in the backend.

## 4. Functional Requirements

- **FR-PAY-004.1** — The system shall expose `GET /api/v1/payments/{reference}` returning the payment found by `transaction_reference`, or 404.
- **FR-PAY-004.2** — The system shall expose `POST /api/v1/payments/{reference}/refund` which sets the status to REFUNDED only when `Payment.Status.canTransitionTo(REFUNDED)` allows it (from SUCCESS), otherwise a 422 "Payment cannot be refunded in status: {status}".
- **FR-PAY-004.3** — Allowed transitions are INITIATED → SUCCESS|FAILED and SUCCESS → REFUNDED.

## 5. Business Rules

- **BR-PAY-004.1** — Both methods receive the caller's email but do not use it: any authenticated user who knows a reference can read or refund that payment.
- **BR-PAY-004.2** — Refund does not change the order status, restore stock, reverse gift points or touch the wallet.
- **BR-PAY-004.3** — Refund is not restricted to ADMIN (no `@PreAuthorize`).

## 6. User Workflow

1. Client calls GET or POST with a `TXN-…` reference.
2. Backend loads the payment and returns it or updates its status.

## 7. API Specification

### GET `/api/v1/payments/{reference}`
- Controller method: `PaymentController.getPayment`
- Authentication: Bearer JWT (authenticated)
- Request headers: None specific
- Request: None
- Response: `PaymentResponse`
- Status codes: 200; 401; 404
- Validation: None declared

### POST `/api/v1/payments/{reference}/refund`
- Controller method: `PaymentController.refundPayment`
- Authentication: Bearer JWT (authenticated)
- Request headers: None specific
- Request: None
- Response: `PaymentResponse`
- Status codes: 200; 401; 404; 422
- Validation: None declared

## 8. Data Model

`payments.status` updated to REFUNDED.

## 9. Frontend Integration

No frontend function calls these endpoints.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java` — Payment REST endpoints under `/api/v1/payments`.
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` — Payment business logic.
- `backend/src/main/java/com/bookworm/payment/entity/Payment.java` — JPA entity for `payments` with enums Method and Status.
- `backend/src/main/java/com/bookworm/payment/repository/PaymentRepository.java` — `findByIdempotencyKey`, `findByTransactionReference`.
- `backend/src/main/java/com/bookworm/payment/dto/PaymentResponse.java` — Response record.

## 11. Error Handling

404 unknown reference; 422 invalid transition.

## 12. Security Considerations

Missing ownership and role checks (see business rules). Reported as discrepancy D-12.

## 13. Acceptance Criteria

GIVEN a SUCCESS payment
WHEN POST /api/v1/payments/{reference}/refund is called
THEN the payment status becomes REFUNDED

GIVEN a FAILED payment
WHEN POST /api/v1/payments/{reference}/refund is called
THEN a 422 response is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-PAY-001

## 16. Traceability

- Specification ID: SPEC-PAY-004
- Requirement IDs: FR-PAY-004.1, FR-PAY-004.2, FR-PAY-004.3, BR-PAY-004.1, BR-PAY-004.2, BR-PAY-004.3
- Backend source files: `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java`; `backend/src/main/java/com/bookworm/payment/service/PaymentService.java`; `backend/src/main/java/com/bookworm/payment/entity/Payment.java`; `backend/src/main/java/com/bookworm/payment/repository/PaymentRepository.java`; `backend/src/main/java/com/bookworm/payment/dto/PaymentResponse.java`
- Frontend source files: None
- API endpoints: `GET /api/v1/payments/{reference}` → `PaymentController#getPayment`; `POST /api/v1/payments/{reference}/refund` → `PaymentController#refundPayment`
- Entities and tables: `Payment` → `payments` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. The status-lookup and refund endpoints exist but have no ownership check; refund changes only the payment status

## 18. Constraints and Limitations

- No automated test.
- No refund of gift points or stock.
