# TASK-ORDER-006: Order Idempotency — Documentation

## 1. Task Information

- Task ID: TASK-ORDER-006
- Related Specification: SPEC-ORDER-006
- Domain: ORDER
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-ORDER-006 (Order Idempotency). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Prevents duplicate orders when the same placement request is repeated.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — `placeOrder` replay check.
- `backend/src/main/java/com/bookworm/common/IdempotentReplayException.java` — Carries the stored response.
- `backend/src/main/java/com/bookworm/common/GlobalExceptionHandler.java` — Maps replay to 200.
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java` — `findByIdempotencyKey`.

## 4. Requirements Covered

- FR-ORDER-006.1
- FR-ORDER-006.2
- FR-ORDER-006.3
- FR-ORDER-006.4
- BR-ORDER-006.1
- BR-ORDER-006.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/order/service/OrderService.java`
- `backend/src/main/java/com/bookworm/common/IdempotentReplayException.java`
- `backend/src/main/java/com/bookworm/common/GlobalExceptionHandler.java`
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`
- `frontend/src/api/endpoints.ts`
- `frontend/src/features/cart/CartPage.tsx`

### Newly created documentation files
- `.sdd/specs/09-order-management/SPEC-ORDER-006-order-idempotency.md`
- `.sdd/tasks/TASK-ORDER-006-order-idempotency-documentation.md`

## 6. Execution Workflow

1. Client sends two identical POSTs with the same key.
2. First creates the order (201); second returns the same order (200).

## 7. Acceptance Criteria

- SPEC-ORDER-006 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-ORDER-006 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-ORDER-006 matches the code.
2. Compare the endpoints in SPEC-ORDER-006 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-ORDER-006 (`.sdd/specs/09-order-management/SPEC-ORDER-006-order-idempotency.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
