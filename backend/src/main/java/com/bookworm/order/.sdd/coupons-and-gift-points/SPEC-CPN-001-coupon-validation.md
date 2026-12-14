# SPEC-CPN-001: Coupon Validation

## 1. Specification Metadata

- Specification ID: SPEC-CPN-001
- Feature Name: Coupon Validation
- Domain: CPN
- Version: 1.0
- Status: Partially Implemented
- Priority: High
- Related Specifications: SPEC-CPN-002, SPEC-CPN-003, SPEC-CHK-001
- Related Tasks: TASK-CPN-001

## 2. Purpose

Lets the cart page check whether a coupon code applies to the current subtotal and how much it would take off.

## 3. Scope

### In Scope
- `POST /api/v1/coupons/validate`.
- Rule checks in `PricingService.applyCoupon`.

### Out of Scope
- Coupon types (SPEC-CPN-002).
- Usage counting (SPEC-CPN-004).

## 4. Functional Requirements

- **FR-CPN-001.1** — The system shall expose `POST /api/v1/coupons/validate` with `{code, orderSubtotal}` and always respond 200 with `{valid, discount, message}` for lookup and rule results.
- **FR-CPN-001.2** — The system shall look up the code case-insensitively and answer `valid=false`, discount 0, message "Coupon not found" for an unknown code.
- **FR-CPN-001.3** — The system shall evaluate rules in this order: active flag, validity date window (`valid_from`..`valid_to`, inclusive), usage limit (only when `usage_limit` > 0 and `times_used >= usage_limit`), minimum order value.
- **FR-CPN-001.4** — On success the system shall answer `valid=true` with the computed discount and message "Coupon applied"; on a rule failure `valid=false`, discount 0 and the exception message.
- **FR-CPN-001.5** — A null `orderSubtotal` shall be treated as 0.
- **FR-CPN-001.6** — The frontend shall pass the cart subtotal and, if valid, store the code as the applied coupon (which is then sent to the quote and order endpoints).

## 5. Business Rules

- **BR-CPN-001.1** — Coupon code lookup is case-insensitive; the cart input upper-cases the text.
- **BR-CPN-001.2** — The same `applyCoupon` method is used by quote and order placement, where a rule failure raises a 422 instead of a `valid=false` body.

## 6. User Workflow

1. User types a code and presses Apply on the cart page.
2. Frontend posts `{code, orderSubtotal}`.
3. Backend looks up the coupon and runs `applyCoupon`.
4. UI shows "Coupon applied" and recalculates the quote, or shows the failure message.

## 7. API Specification

### POST `/api/v1/coupons/validate`
- Controller method: `OrderController.validateCoupon`
- Authentication: The `SecurityConfig` permitAll rule covers `GET /api/v1/coupons/validate` only; a POST falls to `anyRequest().authenticated()` and therefore requires a Bearer token
- Request headers: None specific
- Request: `CouponValidateRequest{code, orderSubtotal}` (`code` @NotBlank; the controller parameter has no `@Valid`)
- Response: `CouponValidateResponse{valid, discount, message}`
- Status codes: 200; 401 when unauthenticated
- Validation: None declared

## 8. Data Model

Entity `Coupon` → `coupons` (unique `code`, `type` CHECK FLAT/PERCENT/FREESHIP, `value`, `max_discount`, `min_order_value`, `valid_from`, `valid_to`, `usage_limit`, `times_used`, `is_active`). V2 seeds WELCOME100 (FLAT 100, min 400), READMORE10 (PERCENT 10, max 150) and FREESHIP; the H2 seeder seeds WELCOME100 (min 500) and BOOKWORM15 (PERCENT 15, max 150, min 300).

## 9. Frontend Integration

`CartPage.handleApplyCoupon` → `pricingApi.validateCoupon`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/controller/OrderController.java` — `validateCoupon` endpoint (`POST /api/v1/coupons/validate`).
- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — `validateCoupon` wrapper converting rule failures into `valid=false` responses.
- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — `applyCoupon` rule evaluation.
- `backend/src/main/java/com/bookworm/order/entity/Coupon.java` — JPA entity for `coupons` with `Type` enum FLAT/PERCENT/FREESHIP.
- `backend/src/main/java/com/bookworm/order/repository/CouponRepository.java` — `findByCodeIgnoreCase`.
- `backend/src/main/java/com/bookworm/order/dto/CouponValidateRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/order/dto/CouponValidateResponse.java` — Response record.

## 11. Error Handling

Rule failures are reported in the body (`valid=false`), not as HTTP errors.

## 12. Security Considerations

Requires authentication in practice (see API note). No rate limiting on code guessing.

## 13. Acceptance Criteria

GIVEN an active, in-window coupon whose minimum is met
WHEN POST /api/v1/coupons/validate is called with a sufficient subtotal
THEN valid is true and discount equals the computed discount

GIVEN a code that does not exist
WHEN POST /api/v1/coupons/validate is called
THEN valid is false with message "Coupon not found"

GIVEN a subtotal below the coupon minimum
WHEN POST /api/v1/coupons/validate is called
THEN valid is false with a minimum-order message

## 14. Existing Test Coverage

- `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` → `applyCoupon_ValidCoupon_ReturnsDiscount` — valid coupon yields discount
- `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` → `applyCoupon_BelowMinOrder_ThrowsException` — below-minimum raises exception
- Coverage gap: Inactive, expired and exhausted coupon paths and the controller/`OrderService.validateCoupon` wrapper are untested.

## 15. Dependencies

- SPEC-AUTH-003
- SPEC-CPN-002

## 16. Traceability

- Specification ID: SPEC-CPN-001
- Requirement IDs: FR-CPN-001.1, FR-CPN-001.2, FR-CPN-001.3, FR-CPN-001.4, FR-CPN-001.5, FR-CPN-001.6, BR-CPN-001.1, BR-CPN-001.2
- Backend source files: `backend/src/main/java/com/bookworm/order/controller/OrderController.java`; `backend/src/main/java/com/bookworm/order/service/OrderService.java`; `backend/src/main/java/com/bookworm/order/service/PricingService.java`; `backend/src/main/java/com/bookworm/order/entity/Coupon.java`; `backend/src/main/java/com/bookworm/order/repository/CouponRepository.java`; `backend/src/main/java/com/bookworm/order/dto/CouponValidateRequest.java`; `backend/src/main/java/com/bookworm/order/dto/CouponValidateResponse.java`
- Frontend source files: `frontend/src/features/cart/CartPage.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`
- API endpoints: `POST /api/v1/coupons/validate` → `OrderController#validateCoupon`
- Entities and tables: `Coupon` → `coupons` (V1__schema.sql; V2__reference_data.sql)
- Test files: `backend/src/test/java/com/bookworm/order/PricingServiceTest.java :: applyCoupon_ValidCoupon_ReturnsDiscount` — valid coupon yields discount; `backend/src/test/java/com/bookworm/order/PricingServiceTest.java :: applyCoupon_BelowMinOrder_ThrowsException` — below-minimum raises exception

## 17. Current Implementation Status

Partially Implemented. Validation works for authenticated callers; the public-route rule lists only GET `/coupons/validate` while the controller defines POST

## 18. Constraints and Limitations

- Guests cannot validate coupons because the route needs authentication (D-06).
- No per-user usage limit exists.
- A coupon is validated but not reserved: usage is counted only at order placement.
