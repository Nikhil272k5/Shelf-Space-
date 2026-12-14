# TASK-PAY-001: Initiate Payment — Documentation

## 1. Task Information

- Task ID: TASK-PAY-001
- Related Specification: SPEC-PAY-001
- Domain: PAY
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-PAY-001 (Initiate Payment). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Takes payment for an existing order through the simulated gateway and marks the order PAID on success.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java` — Payment REST endpoints under `/api/v1/payments`.
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` — Payment business logic.
- `backend/src/main/java/com/bookworm/payment/entity/Payment.java` — JPA entity for `payments` with enums Method and Status.
- `backend/src/main/java/com/bookworm/payment/repository/PaymentRepository.java` — `findByIdempotencyKey`, `findByTransactionReference`.
- `backend/src/main/java/com/bookworm/payment/dto/PaymentResponse.java` — Response record.
- `backend/src/main/java/com/bookworm/payment/dto/InitiatePaymentRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/payment/service/PaymentGateway.java` — Gateway interface `settle(Payment)`.
- `backend/src/main/java/com/bookworm/payment/service/SimulatedPaymentGateway.java` — Simulated gateway.
- `backend/src/main/java/com/bookworm/order/entity/Order.java` — Order status updated to PAID.

## 4. Requirements Covered

- FR-PAY-001.1
- FR-PAY-001.2
- FR-PAY-001.3
- FR-PAY-001.4
- FR-PAY-001.5
- FR-PAY-001.6
- FR-PAY-001.7
- BR-PAY-001.1
- BR-PAY-001.2
- BR-PAY-001.3
- BR-PAY-001.4

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java`
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java`
- `backend/src/main/java/com/bookworm/payment/entity/Payment.java`
- `backend/src/main/java/com/bookworm/payment/repository/PaymentRepository.java`
- `backend/src/main/java/com/bookworm/payment/dto/PaymentResponse.java`
- `backend/src/main/java/com/bookworm/payment/dto/InitiatePaymentRequest.java`
- `backend/src/main/java/com/bookworm/payment/service/PaymentGateway.java`
- `backend/src/main/java/com/bookworm/payment/service/SimulatedPaymentGateway.java`
- `backend/src/main/java/com/bookworm/order/entity/Order.java`
- `frontend/src/features/payment/PaymentPage.tsx`
- `frontend/src/api/endpoints.ts`
- `frontend/src/types/index.ts`

### Newly created documentation files
- `.sdd/specs/08-payment-processing/SPEC-PAY-001-initiate-payment.md`
- `.sdd/tasks/TASK-PAY-001-initiate-payment-documentation.md`

## 6. Execution Workflow

1. After order placement the browser opens `/payment/:orderNumber`.
2. `PaymentPage` loads the order and shows method tabs.
3. User submits card/UPI/wallet details; client-side validation runs.
4. Frontend posts to `/payments/initiate` with a new UUID idempotency key.
5. Backend settles through the gateway, updates payment and order, credits points.
6. On `status === SUCCESS` the frontend clears the cart and navigates to `/orders/success/:orderNumber`.

## 7. Acceptance Criteria

- SPEC-PAY-001 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-PAY-001 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-PAY-001 matches the code.
2. Compare the endpoints in SPEC-PAY-001 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-PAY-001 (`.sdd/specs/08-payment-processing/SPEC-PAY-001-initiate-payment.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
