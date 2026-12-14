# TASK-ORDER-007: Order Status Lifecycle — Documentation

## 1. Task Information

- Task ID: TASK-ORDER-007
- Related Specification: SPEC-ORDER-007
- Domain: ORDER
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-ORDER-007 (Order Status Lifecycle). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Defines the set of order statuses and which transitions the application code performs.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/order/entity/Order.java` — `Status` enum and `isCancellable`.
- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — Sets CREATED and CANCELLED.
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` — Sets PAID.

## 4. Requirements Covered

- FR-ORDER-007.1
- FR-ORDER-007.2
- FR-ORDER-007.3
- FR-ORDER-007.4
- FR-ORDER-007.5
- BR-ORDER-007.1
- BR-ORDER-007.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/order/entity/Order.java`
- `backend/src/main/java/com/bookworm/order/service/OrderService.java`
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java`
- `frontend/src/features/order/MyOrdersPage.tsx`

### Newly created documentation files
- `.sdd/specs/09-order-management/SPEC-ORDER-007-order-status-lifecycle.md`
- `.sdd/tasks/TASK-ORDER-007-order-status-lifecycle-documentation.md`

## 6. Execution Workflow

1. CREATED → PAID (payment) → CANCELLED (user cancel, within window).

## 7. Acceptance Criteria

- SPEC-ORDER-007 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-ORDER-007 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-ORDER-007 matches the code.
2. Compare the endpoints in SPEC-ORDER-007 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-ORDER-007 (`.sdd/specs/09-order-management/SPEC-ORDER-007-order-status-lifecycle.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Partially Implemented.
