# TASK-CHK-005: Checkout Address and Order Submission UI — Documentation

## 1. Task Information

- Task ID: TASK-CHK-005
- Related Specification: SPEC-CHK-005
- Domain: CHK
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CHK-005 (Checkout Address and Order Submission UI). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Documents how the cart page collects a delivery address, shows the summary and submits the order.

Implementation files and their responsibilities:

- No backend source file. Implementation is in the frontend files listed in section 9.

## 4. Requirements Covered

- FR-CHK-005.1
- FR-CHK-005.2
- FR-CHK-005.3
- FR-CHK-005.4
- FR-CHK-005.5
- BR-CHK-005.1
- BR-CHK-005.2
- BR-CHK-005.3

## 5. Files Involved

### Existing source files (read-only, not modified)
- `frontend/src/features/cart/CartPage.tsx`
- `frontend/src/api/endpoints.ts`
- `frontend/src/types/index.ts`
- `frontend/src/components/QuantityStepper.tsx`

### Newly created documentation files
- `.sdd/specs/06-checkout-and-pricing/SPEC-CHK-005-checkout-address-and-submission.md`
- `.sdd/tasks/TASK-CHK-005-checkout-address-and-submission-documentation.md`

## 6. Execution Workflow

1. User reviews items.
2. User enters or selects an address, optionally a coupon and gift points.
3. User clicks proceed.
4. Address is created, order placed, page navigates to payment.

## 7. Acceptance Criteria

- SPEC-CHK-005 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CHK-005 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CHK-005 matches the code.
2. Compare the endpoints in SPEC-CHK-005 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-CHK-005 (`.sdd/specs/06-checkout-and-pricing/SPEC-CHK-005-checkout-address-and-submission.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
