# TASK-CHK-004: Delivery Charge Calculation — Documentation

## 1. Task Information

- Task ID: TASK-CHK-004
- Related Specification: SPEC-CHK-004
- Domain: CHK
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CHK-004 (Delivery Charge Calculation). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Determines the delivery fee from the PIN-based shipping rate and the order subtotal.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — `quoteCheckout`, `applyCoupon`; constants `TAX_RATE` 0.1236 and `GIFT_POINT_CAP_RATE` 0.20.
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java` — `rateForPin`, `deliveryCharge`.
- `backend/src/main/java/com/bookworm/shipping/repository/ShippingRateRepository.java` — `findByPinPrefix`, `findFirstByDefaultRateTrue`.
- `backend/src/main/java/com/bookworm/shipping/entity/ShippingRate.java` — JPA entity.

## 4. Requirements Covered

- FR-CHK-004.1
- FR-CHK-004.2
- FR-CHK-004.3
- BR-CHK-004.1
- BR-CHK-004.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/order/service/PricingService.java`
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java`
- `backend/src/main/java/com/bookworm/shipping/repository/ShippingRateRepository.java`
- `backend/src/main/java/com/bookworm/shipping/entity/ShippingRate.java`

### Newly created documentation files
- `.sdd/specs/06-checkout-and-pricing/SPEC-CHK-004-delivery-charge.md`
- `.sdd/tasks/TASK-CHK-004-delivery-charge-documentation.md`

## 6. Execution Workflow

1. PIN is supplied in the quote or order request.
2. Rate is resolved; charge computed; coupon override applied.

## 7. Acceptance Criteria

- SPEC-CHK-004 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CHK-004 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CHK-004 matches the code.
2. Compare the endpoints in SPEC-CHK-004 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-CHK-004 (`.sdd/specs/06-checkout-and-pricing/SPEC-CHK-004-delivery-charge.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
