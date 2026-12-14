# SPEC-CHK-002: Pricing Formula

## 1. Specification Metadata

- Specification ID: SPEC-CHK-002
- Feature Name: Pricing Formula
- Domain: CHK
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-CHK-001, SPEC-CHK-003, SPEC-CHK-004, SPEC-CHK-005
- Related Tasks: TASK-CHK-002

## 2. Purpose

Defines the ordered calculation that produces every monetary field of a quote and of a placed order.

## 3. Scope

### In Scope
- Subtotal, coupon discount, gift discount, taxable amount, tax, delivery charge, total.

### Out of Scope
- Coupon rules (SPEC-CPN-*), delivery rules (SPEC-CHK-004).

## 4. Functional Requirements

- **FR-CHK-002.1** — subtotal = sum(current book price × quantity), scaled to 2 decimals (HALF_UP).
- **FR-CHK-002.2** — afterCoupon = max(subtotal − couponDiscount, 0).
- **FR-CHK-002.3** — giftDiscount = pointsToRedeem rupees, where pointsToRedeem = min(requested, available, floor(20% of afterCoupon)).
- **FR-CHK-002.4** — taxableAmount = max(afterCoupon − giftDiscount, 0).
- **FR-CHK-002.5** — tax = taxableAmount × 0.1236 (HALF_UP, 2 decimals).
- **FR-CHK-002.6** — deliveryCharge = 0 for a FREESHIP coupon, else `ShippingService.deliveryCharge(rate, subtotal)`.
- **FR-CHK-002.7** — totalAmount = taxableAmount + tax + deliveryCharge (2 decimals).

## 5. Business Rules

- **BR-CHK-002.1** — The 20% cap is computed with `BigDecimal.intValue()`, which truncates.
- **BR-CHK-002.2** — 1 gift point equals ₹1.
- **BR-CHK-002.3** — Delivery free-threshold is evaluated against the pre-discount subtotal, not the discounted amount.

## 6. User Workflow

1. `quoteCheckout` is invoked from the quote endpoint or from `placeOrder`.
2. Steps above execute in order.
3. Result is returned or stored on the order.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Order monetary columns: `subtotal`, `discount`, `gift_points_redeemed`, `tax`, `delivery_charge`, `total_amount`. The persisted `orders.discount` holds the coupon discount only (see SPEC-ORDER-001).

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — Pricing implementation and class Javadoc describing the steps.

## 11. Error Handling

See SPEC-CHK-001.

## 12. Security Considerations

Totals are computed server-side; the order request does not carry amounts.

## 13. Acceptance Criteria

GIVEN a cart subtotal of ₹1000, no coupon, 0 points, delivery ₹0
WHEN the quote is computed
THEN tax is 123.60 and total is 1123.60

GIVEN a cart subtotal of ₹1000 and a request for 500 points with 1000 available
WHEN the quote is computed
THEN only 200 points are redeemed

## 14. Existing Test Coverage

- `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` → `applyCoupon_ValidCoupon_ReturnsDiscount` — coupon step only
- Coverage gap: Tax, gift cap and total composition are untested.

## 15. Dependencies

- SPEC-CHK-003
- SPEC-CHK-004
- SPEC-CPN-001

## 16. Traceability

- Specification ID: SPEC-CHK-002
- Requirement IDs: FR-CHK-002.1, FR-CHK-002.2, FR-CHK-002.3, FR-CHK-002.4, FR-CHK-002.5, FR-CHK-002.6, FR-CHK-002.7, BR-CHK-002.1, BR-CHK-002.2, BR-CHK-002.3
- Backend source files: `backend/src/main/java/com/bookworm/order/service/PricingService.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: `backend/src/test/java/com/bookworm/order/PricingServiceTest.java :: applyCoupon_ValidCoupon_ReturnsDiscount` — coupon step only

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Tax is applied at a single flat rate (12.36%) with no per-item or per-region logic.
- Hard-coded constants; not configurable.
