# SPEC-CPN-003: Free-Shipping Coupon

## 1. Specification Metadata

- Specification ID: SPEC-CPN-003
- Feature Name: Free-Shipping Coupon
- Domain: CPN
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-CPN-001, SPEC-CHK-004
- Related Tasks: TASK-CPN-003

## 2. Purpose

A coupon type that waives the delivery charge instead of reducing the price.

## 3. Scope

### In Scope
- Type `FREESHIP`.

### Out of Scope
- None

## 4. Functional Requirements

- **FR-CPN-003.1** — For type FREESHIP `applyCoupon` shall return a discount of 0.
- **FR-CPN-003.2** — When the applied coupon is FREESHIP the quote shall set the delivery charge to 0 regardless of the shipping rate.

## 5. Business Rules

- **BR-CPN-003.1** — FREESHIP still has to pass the active, date, usage and minimum-order checks.

## 6. User Workflow

1. User applies FREESHIP.
2. Quote shows delivery as FREE.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

`coupons.type = FREESHIP` (seeded in V2; not seeded by the H2 seeder).

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — `freeship` flag in `quoteCheckout` and `applyCoupon`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a valid FREESHIP coupon and a subtotal below the free-shipping threshold
WHEN a quote is computed
THEN deliveryCharge is 0 and discount is 0

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CPN-001
- SPEC-CHK-004

## 16. Traceability

- Specification ID: SPEC-CPN-003
- Requirement IDs: FR-CPN-003.1, FR-CPN-003.2, BR-CPN-003.1
- Backend source files: `backend/src/main/java/com/bookworm/order/service/PricingService.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: `Coupon` → `coupons` (V1__schema.sql; V2__reference_data.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Not available under profile `h2`.
