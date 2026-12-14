# SPEC-CHK-001: Checkout Quote

## 1. Specification Metadata

- Specification ID: SPEC-CHK-001
- Feature Name: Checkout Quote
- Domain: CHK
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-CHK-002, SPEC-CHK-003, SPEC-CHK-004, SPEC-CPN-001, SPEC-ORDER-001
- Related Tasks: TASK-CHK-001

## 2. Purpose

Computes the price breakdown for the signed-in user's active cart so the UI can preview totals before an order is placed. The same service computes the authoritative totals at order placement.

## 3. Scope

### In Scope
- `POST /api/v1/checkout/quote`.
- `QuoteRequest` / `QuoteResponse`.

### Out of Scope
- Formula details (SPEC-CHK-002 to 004).

## 4. Functional Requirements

- **FR-CHK-001.1** — The system shall expose `POST /api/v1/checkout/quote` for the authenticated user and compute totals for the user's ACTIVE cart.
- **FR-CHK-001.2** — The system shall fail with 422 "Cart is empty" when the cart has no items, and with 404 "Active cart not found" when the user has no active cart.
- **FR-CHK-001.3** — The system shall return subtotal, coupon code, discount, gift discount, taxable amount, tax, delivery charge, total amount and gift points used.
- **FR-CHK-001.4** — The frontend `CartPage` shall request a quote whenever cart items, a valid 6-digit PIN, the applied coupon or the gift-points input change, and shall fall back to a locally computed quote on failure.

## 5. Business Rules

- **BR-CHK-001.1** — The quote is computed by `PricingService.quoteCheckout`, the same method used inside `OrderService.placeOrder`.
- **BR-CHK-001.2** — `QuoteRequest.availableGiftPoints` is supplied by the caller for the quote endpoint but is taken from the stored user balance at order placement.

## 6. User Workflow

1. User opens the cart.
2. Frontend posts `{pin, couponCode, giftPointsUsed}` to `/checkout/quote`.
3. Backend loads the active cart and items, rate for the PIN, coupon, and computes the breakdown.
4. Frontend renders the summary.

## 7. API Specification

### POST `/api/v1/checkout/quote`
- Controller method: `OrderController.quoteCheckout`
- Authentication: Bearer JWT (not in permitAll)
- Request headers: None specific
- Request: `QuoteRequest{pin, couponCode, giftPointsUsed, availableGiftPoints}`
- Response: `QuoteResponse{subtotal, couponCode, discount, giftDiscount, taxableAmount, tax, deliveryCharge, totalAmount, giftPointsUsed}`
- Status codes: 200; 400 validation; 401; 404 no active cart; 422 empty cart / invalid coupon
- Validation: `pin`: `@NotBlank @Pattern \d{6}`; `giftPointsUsed`: `@Min(0)`

## 8. Data Model

Reads `carts`, `cart_items`, `books`, `shipping_rates`, `coupons`. Nothing is written.

## 9. Frontend Integration

`CartPage` summary panel. The frontend does not send `availableGiftPoints`, so the value defaults to 0 and the quote returns 0 gift points used (discrepancy D-05). The fallback quote uses a hard-coded 12.36% tax, free delivery at subtotal ≥ 500 and a 50 charge otherwise.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/controller/OrderController.java` — `quoteCheckout` and `validateCoupon` endpoints.
- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — `quoteCheckout`, `applyCoupon`; constants `TAX_RATE` 0.1236 and `GIFT_POINT_CAP_RATE` 0.20.
- `backend/src/main/java/com/bookworm/order/dto/QuoteRequest.java` — Request record; compact constructor clamps negative gift values to 0.
- `backend/src/main/java/com/bookworm/order/dto/QuoteResponse.java` — Response record.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — `resolveCartForOrder`.
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java` — Rate lookup and delivery charge.
- `backend/src/main/java/com/bookworm/order/repository/CouponRepository.java` — `findByCodeIgnoreCase`.

## 11. Error Handling

422 empty cart; 404 no cart; 422 coupon not found / inactive / expired / exhausted / below minimum (BusinessRuleException messages from `PricingService`).

## 12. Security Considerations

Requires authentication; cart derived from the principal.

## 13. Acceptance Criteria

GIVEN an authenticated user with items in the cart
WHEN POST /api/v1/checkout/quote is called with a valid PIN
THEN a QuoteResponse is returned whose totalAmount = taxableAmount + tax + deliveryCharge

GIVEN an authenticated user with an empty cart
WHEN POST /api/v1/checkout/quote is called
THEN a 422 response "Cart is empty" is returned

## 14. Existing Test Coverage

- `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` → `applyCoupon_ValidCoupon_ReturnsDiscount` — covers only the coupon helper, not `quoteCheckout`
- Coverage gap: `quoteCheckout` itself (tax, gift cap, delivery charge) has no automated test.

## 15. Dependencies

- SPEC-CART-002
- SPEC-SHIP-001
- SPEC-CPN-001

## 16. Traceability

- Specification ID: SPEC-CHK-001
- Requirement IDs: FR-CHK-001.1, FR-CHK-001.2, FR-CHK-001.3, FR-CHK-001.4, BR-CHK-001.1, BR-CHK-001.2
- Backend source files: `backend/src/main/java/com/bookworm/order/controller/OrderController.java`; `backend/src/main/java/com/bookworm/order/service/PricingService.java`; `backend/src/main/java/com/bookworm/order/dto/QuoteRequest.java`; `backend/src/main/java/com/bookworm/order/dto/QuoteResponse.java`; `backend/src/main/java/com/bookworm/cart/service/CartService.java`; `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java`; `backend/src/main/java/com/bookworm/order/repository/CouponRepository.java`
- Frontend source files: `frontend/src/features/cart/CartPage.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`
- API endpoints: `POST /api/v1/checkout/quote` → `OrderController#quoteCheckout`
- Entities and tables: `Cart/CartItem` → `carts, cart_items` (V1__schema.sql); `ShippingRate` → `shipping_rates` (V1__schema.sql; V2__reference_data.sql)
- Test files: `backend/src/test/java/com/bookworm/order/PricingServiceTest.java :: applyCoupon_ValidCoupon_ReturnsDiscount` — covers only the coupon helper, not `quoteCheckout`

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Gift points never apply in UI quotes (D-05).
- The web UI quote has no loading/error display other than the local fallback.
