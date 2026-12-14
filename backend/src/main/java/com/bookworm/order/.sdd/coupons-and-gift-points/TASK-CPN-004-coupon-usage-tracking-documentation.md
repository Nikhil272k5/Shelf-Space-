# TASK-CPN-004: Coupon Usage Tracking — Documentation

## 1. Task Information

- Task ID: TASK-CPN-004
- Related Specification: SPEC-CPN-004
- Domain: CPN
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CPN-004 (Coupon Usage Tracking). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Counts how many times each coupon was used so `usage_limit` can be enforced.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — `placeOrder` increments usage.
- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — Limit check.

## 4. Requirements Covered

- FR-CPN-004.1
- FR-CPN-004.2
- BR-CPN-004.1
- BR-CPN-004.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/order/service/OrderService.java`
- `backend/src/main/java/com/bookworm/order/service/PricingService.java`

### Newly created documentation files
- `.sdd/specs/07-coupons-and-gift-points/SPEC-CPN-004-coupon-usage-tracking.md`
- `.sdd/tasks/TASK-CPN-004-coupon-usage-tracking-documentation.md`

## 6. Execution Workflow

1. Order is placed with a coupon.
2. Quote validates the limit.
3. Counter is incremented within the order transaction.

## 7. Acceptance Criteria

- SPEC-CPN-004 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CPN-004 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CPN-004 matches the code.
2. Compare the endpoints in SPEC-CPN-004 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-CPN-004 (`.sdd/specs/07-coupons-and-gift-points/SPEC-CPN-004-coupon-usage-tracking.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
