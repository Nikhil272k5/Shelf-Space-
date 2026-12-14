# TASK-CHK-001: Checkout Quote — Documentation

## 1. Task Information

- Task ID: TASK-CHK-001
- Related Specification: SPEC-CHK-001
- Domain: CHK
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CHK-001 (Checkout Quote). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Computes the price breakdown for the signed-in user's active cart so the UI can preview totals before an order is placed. The same service computes the authoritative totals at order placement.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/order/controller/OrderController.java` — `quoteCheckout` and `validateCoupon` endpoints.
- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — `quoteCheckout`, `applyCoupon`; constants `TAX_RATE` 0.1236 and `GIFT_POINT_CAP_RATE` 0.20.
- `backend/src/main/java/com/bookworm/order/dto/QuoteRequest.java` — Request record; compact constructor clamps negative gift values to 0.
- `backend/src/main/java/com/bookworm/order/dto/QuoteResponse.java` — Response record.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — `resolveCartForOrder`.
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java` — Rate lookup and delivery charge.
- `backend/src/main/java/com/bookworm/order/repository/CouponRepository.java` — `findByCodeIgnoreCase`.

## 4. Requirements Covered

- FR-CHK-001.1
- FR-CHK-001.2
- FR-CHK-001.3
- FR-CHK-001.4
- BR-CHK-001.1
- BR-CHK-001.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/order/controller/OrderController.java`
- `backend/src/main/java/com/bookworm/order/service/PricingService.java`
- `backend/src/main/java/com/bookworm/order/dto/QuoteRequest.java`
- `backend/src/main/java/com/bookworm/order/dto/QuoteResponse.java`
- `backend/src/main/java/com/bookworm/cart/service/CartService.java`
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java`
- `backend/src/main/java/com/bookworm/order/repository/CouponRepository.java`
- `frontend/src/features/cart/CartPage.tsx`
- `frontend/src/api/endpoints.ts`
- `frontend/src/types/index.ts`

### Newly created documentation files
- `.sdd/specs/06-checkout-and-pricing/SPEC-CHK-001-checkout-quote.md`
- `.sdd/tasks/TASK-CHK-001-checkout-quote-documentation.md`

## 6. Execution Workflow

1. User opens the cart.
2. Frontend posts `{pin, couponCode, giftPointsUsed}` to `/checkout/quote`.
3. Backend loads the active cart and items, rate for the PIN, coupon, and computes the breakdown.
4. Frontend renders the summary.

## 7. Acceptance Criteria

- SPEC-CHK-001 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CHK-001 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CHK-001 matches the code.
2. Compare the endpoints in SPEC-CHK-001 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that the tests named in SPEC-CHK-001 section 14 exist in the referenced test files.

## 9. Dependencies

- Specification: SPEC-CHK-001 (`.sdd/specs/06-checkout-and-pricing/SPEC-CHK-001-checkout-quote.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
