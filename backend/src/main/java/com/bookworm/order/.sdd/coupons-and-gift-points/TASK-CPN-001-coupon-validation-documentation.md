# TASK-CPN-001: Coupon Validation — Documentation

## 1. Task Information

- Task ID: TASK-CPN-001
- Related Specification: SPEC-CPN-001
- Domain: CPN
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CPN-001 (Coupon Validation). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Lets the cart page check whether a coupon code applies to the current subtotal and how much it would take off.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/order/controller/OrderController.java` — `validateCoupon` endpoint (`POST /api/v1/coupons/validate`).
- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — `validateCoupon` wrapper converting rule failures into `valid=false` responses.
- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — `applyCoupon` rule evaluation.
- `backend/src/main/java/com/bookworm/order/entity/Coupon.java` — JPA entity for `coupons` with `Type` enum FLAT/PERCENT/FREESHIP.
- `backend/src/main/java/com/bookworm/order/repository/CouponRepository.java` — `findByCodeIgnoreCase`.
- `backend/src/main/java/com/bookworm/order/dto/CouponValidateRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/order/dto/CouponValidateResponse.java` — Response record.

## 4. Requirements Covered

- FR-CPN-001.1
- FR-CPN-001.2
- FR-CPN-001.3
- FR-CPN-001.4
- FR-CPN-001.5
- FR-CPN-001.6
- BR-CPN-001.1
- BR-CPN-001.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/order/controller/OrderController.java`
- `backend/src/main/java/com/bookworm/order/service/OrderService.java`
- `backend/src/main/java/com/bookworm/order/service/PricingService.java`
- `backend/src/main/java/com/bookworm/order/entity/Coupon.java`
- `backend/src/main/java/com/bookworm/order/repository/CouponRepository.java`
- `backend/src/main/java/com/bookworm/order/dto/CouponValidateRequest.java`
- `backend/src/main/java/com/bookworm/order/dto/CouponValidateResponse.java`
- `frontend/src/features/cart/CartPage.tsx`
- `frontend/src/api/endpoints.ts`
- `frontend/src/types/index.ts`

### Newly created documentation files
- `.sdd/specs/07-coupons-and-gift-points/SPEC-CPN-001-coupon-validation.md`
- `.sdd/tasks/TASK-CPN-001-coupon-validation-documentation.md`

## 6. Execution Workflow

1. User types a code and presses Apply on the cart page.
2. Frontend posts `{code, orderSubtotal}`.
3. Backend looks up the coupon and runs `applyCoupon`.
4. UI shows "Coupon applied" and recalculates the quote, or shows the failure message.

## 7. Acceptance Criteria

- SPEC-CPN-001 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CPN-001 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CPN-001 matches the code.
2. Compare the endpoints in SPEC-CPN-001 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that the tests named in SPEC-CPN-001 section 14 exist in the referenced test files.

## 9. Dependencies

- Specification: SPEC-CPN-001 (`.sdd/specs/07-coupons-and-gift-points/SPEC-CPN-001-coupon-validation.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Partially Implemented.
