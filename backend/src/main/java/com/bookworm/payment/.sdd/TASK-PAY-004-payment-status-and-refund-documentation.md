# TASK-PAY-004: Payment Status Lookup and Refund — Documentation

## 1. Task Information

- Task ID: TASK-PAY-004
- Related Specification: SPEC-PAY-004
- Domain: PAY
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-PAY-004 (Payment Status Lookup and Refund). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Allows a payment to be read by its transaction reference and a successful payment to be marked REFUNDED.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java` — Payment REST endpoints under `/api/v1/payments`.
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` — Payment business logic.
- `backend/src/main/java/com/bookworm/payment/entity/Payment.java` — JPA entity for `payments` with enums Method and Status.
- `backend/src/main/java/com/bookworm/payment/repository/PaymentRepository.java` — `findByIdempotencyKey`, `findByTransactionReference`.
- `backend/src/main/java/com/bookworm/payment/dto/PaymentResponse.java` — Response record.

## 4. Requirements Covered

- FR-PAY-004.1
- FR-PAY-004.2
- FR-PAY-004.3
- BR-PAY-004.1
- BR-PAY-004.2
- BR-PAY-004.3

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java`
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java`
- `backend/src/main/java/com/bookworm/payment/entity/Payment.java`
- `backend/src/main/java/com/bookworm/payment/repository/PaymentRepository.java`
- `backend/src/main/java/com/bookworm/payment/dto/PaymentResponse.java`

### Newly created documentation files
- `.sdd/specs/08-payment-processing/SPEC-PAY-004-payment-status-and-refund.md`
- `.sdd/tasks/TASK-PAY-004-payment-status-and-refund-documentation.md`

## 6. Execution Workflow

1. Client calls GET or POST with a `TXN-…` reference.
2. Backend loads the payment and returns it or updates its status.

## 7. Acceptance Criteria

- SPEC-PAY-004 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-PAY-004 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-PAY-004 matches the code.
2. Compare the endpoints in SPEC-PAY-004 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-PAY-004 (`.sdd/specs/08-payment-processing/SPEC-PAY-004-payment-status-and-refund.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Partially Implemented.
