# SPEC-PAY-003: Payment Idempotency

## 1. Specification Metadata

- Specification ID: SPEC-PAY-003
- Feature Name: Payment Idempotency
- Domain: PAY
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-PAY-001, SPEC-ORDER-006, SPEC-FOUND-003
- Related Tasks: TASK-PAY-003

## 2. Purpose

Makes repeating the same payment request safe by replaying the earlier result.

## 3. Scope

### In Scope
- `Idempotency-Key` handling on `/payments/initiate`.

### Out of Scope
- Order idempotency (SPEC-ORDER-006).

## 4. Functional Requirements

- **FR-PAY-003.1** — The system shall require the `Idempotency-Key` request header on `POST /payments/initiate`.
- **FR-PAY-003.2** — If a payment with the same key exists the system shall throw `IdempotentReplayException`, which the global handler returns as HTTP 200 with the stored payment as `PaymentResponse`.
- **FR-PAY-003.3** — The key shall be stored in `payments.idempotency_key` (VARCHAR(36), unique).

## 5. Business Rules

- **BR-PAY-003.1** — Idempotency is keyed on the header alone; the request body is not compared on replay.
- **BR-PAY-003.2** — A key longer than 36 characters would not fit the column `[NOT VERIFIED IN SOURCE CODE: validation]`.
- **BR-PAY-003.3** — The frontend generates `crypto.randomUUID()` per call (fallback string `pay-<ts>-<rand>`).

## 6. User Workflow

1. Client sends the same key twice.
2. Second call finds the stored payment and returns it with HTTP 200.

## 7. API Specification

### POST `/api/v1/payments/initiate`
- Controller method: `PaymentController.initiatePayment`
- Authentication: Bearer JWT
- Request headers: `Idempotency-Key` (required)
- Request: `InitiatePaymentRequest{orderNumber, method, cardLast4, maskedCardNumber, nameOnCard, expiry, vpa}`
- Response: `PaymentResponse{reference, status, method, amount, maskedReference}`
- Status codes: 201 new payment; 200 replay of an existing idempotency key; 400 validation; 404 order not found or not owned; 422 declined
- Validation: `orderNumber` @NotBlank; `method` @NotNull String parsed with `Payment.Method.valueOf(upper-case)`

## 8. Data Model

`payments.idempotency_key` unique.

## 9. Frontend Integration

`paymentApi.initiatePayment` accepts an optional key and otherwise generates one; `PaymentPage` does not pass a key, so each click uses a fresh key.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` — `initiatePayment` replay check.
- `backend/src/main/java/com/bookworm/common/IdempotentReplayException.java` — Carries the replay body.
- `backend/src/main/java/com/bookworm/common/GlobalExceptionHandler.java` — Maps to 200.
- `backend/src/main/java/com/bookworm/payment/repository/PaymentRepository.java` — `findByIdempotencyKey`.

## 11. Error Handling

A missing header is expected to result in a framework exception mapped to 500 by the catch-all handler `[NOT VERIFIED IN SOURCE CODE]`.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a payment already stored under key K
WHEN POST /api/v1/payments/initiate is called again with key K
THEN HTTP 200 and the original PaymentResponse are returned and no second payment is created

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-PAY-001
- SPEC-FOUND-003

## 16. Traceability

- Specification ID: SPEC-PAY-003
- Requirement IDs: FR-PAY-003.1, FR-PAY-003.2, FR-PAY-003.3, BR-PAY-003.1, BR-PAY-003.2, BR-PAY-003.3
- Backend source files: `backend/src/main/java/com/bookworm/payment/service/PaymentService.java`; `backend/src/main/java/com/bookworm/common/IdempotentReplayException.java`; `backend/src/main/java/com/bookworm/common/GlobalExceptionHandler.java`; `backend/src/main/java/com/bookworm/payment/repository/PaymentRepository.java`
- Frontend source files: `frontend/src/api/endpoints.ts`; `frontend/src/features/payment/PaymentPage.tsx`
- API endpoints: `POST /api/v1/payments/initiate` → `PaymentController#initiatePayment`
- Entities and tables: `Payment` → `payments` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The replay check runs before the order ownership check.
