# SPEC-PAY-002: Simulated Payment Gateway

## 1. Specification Metadata

- Specification ID: SPEC-PAY-002
- Feature Name: Simulated Payment Gateway
- Domain: PAY
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-PAY-001
- Related Tasks: TASK-PAY-002

## 2. Purpose

Provides a deterministic stand-in for a payment provider so the checkout flow can be demonstrated.

## 3. Scope

### In Scope
- `PaymentGateway` interface and `SimulatedPaymentGateway` implementation.

### Out of Scope
- Real gateway integration `[NOT IMPLEMENTED]`.

## 4. Functional Requirements

- **FR-PAY-002.1** — The gateway shall sleep for 180 ms to simulate latency.
- **FR-PAY-002.2** — For CREDIT_CARD and DEBIT_CARD it shall decline when `cardLast4` equals "0002" and accept otherwise.
- **FR-PAY-002.3** — For UPI it shall accept only if the stored VPA (masked reference) is non-null and contains "@".
- **FR-PAY-002.4** — For any other method (WALLET) it shall accept.

## 5. Business Rules

- **BR-PAY-002.1** — The class Javadoc also mentions a CVV "000" decline rule and a "~200ms" delay; the code implements neither (CVV is not available to the backend; delay is 180 ms).

## 6. User Workflow

1. `PaymentService` calls `settle(payment)`.
2. Result boolean determines success.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

No persistence of its own.

## 9. Frontend Integration

The payment page displays a hint that card 4000 0000 0000 0002 is declined by the simulation `[hint text verified in PaymentPage per reading]`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/payment/service/PaymentGateway.java` — Interface.
- `backend/src/main/java/com/bookworm/payment/service/SimulatedPaymentGateway.java` — Implementation with `DECLINE_CARD_LAST4 = "0002"`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a payment with method CREDIT_CARD and last4 "0002"
WHEN settle is called
THEN it returns false

GIVEN a payment with method UPI and VPA "a@b"
WHEN settle is called
THEN it returns true

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-PAY-001

## 16. Traceability

- Specification ID: SPEC-PAY-002
- Requirement IDs: FR-PAY-002.1, FR-PAY-002.2, FR-PAY-002.3, FR-PAY-002.4, BR-PAY-002.1
- Backend source files: `backend/src/main/java/com/bookworm/payment/service/PaymentGateway.java`; `backend/src/main/java/com/bookworm/payment/service/SimulatedPaymentGateway.java`
- Frontend source files: `frontend/src/features/payment/PaymentPage.tsx`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Blocks the request thread for 180 ms with `Thread.sleep` (inside a database transaction).
