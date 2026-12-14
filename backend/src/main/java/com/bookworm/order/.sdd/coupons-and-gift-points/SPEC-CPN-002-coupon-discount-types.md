# SPEC-CPN-002: Coupon Discount Types

## 1. Specification Metadata

- Specification ID: SPEC-CPN-002
- Feature Name: Coupon Discount Types
- Domain: CPN
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-CPN-001, SPEC-CPN-003, SPEC-CHK-002
- Related Tasks: TASK-CPN-002

## 2. Purpose

Defines how FLAT and PERCENT coupons compute a discount.

## 3. Scope

### In Scope
- `FLAT` and `PERCENT` calculations in `PricingService.applyCoupon`.

### Out of Scope
- `FREESHIP` (SPEC-CPN-003).

## 4. Functional Requirements

- **FR-CPN-002.1** — FLAT: discount = min(coupon value, subtotal), scaled to 2 decimals (HALF_UP).
- **FR-CPN-002.2** — PERCENT: discount = subtotal × value ÷ 100 (2 decimals, HALF_UP), capped at `max_discount` when that is set.

## 5. Business Rules

- **BR-CPN-002.1** — The discount is deducted before gift points and tax.
- **BR-CPN-002.2** — Percent discounts are not capped when `max_discount` is null.

## 6. User Workflow

1. Coupon passes validation (SPEC-CPN-001).
2. Discount is computed from the pre-discount subtotal.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

`coupons.type`, `value`, `max_discount`.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — `applyCoupon` switch on `Coupon.Type`.
- `backend/src/main/java/com/bookworm/order/entity/Coupon.java` — Coupon entity.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a FLAT 100 coupon and a subtotal of 400
WHEN applyCoupon is evaluated
THEN the discount is 100.00

GIVEN a PERCENT 10 coupon with max 150 and a subtotal of 2000
WHEN applyCoupon is evaluated
THEN the discount is 150.00

## 14. Existing Test Coverage

- `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` → `applyCoupon_ValidCoupon_ReturnsDiscount` — one discount scenario `[NOT VERIFIED IN SOURCE CODE: which type]`
- Coverage gap: PERCENT capping is not individually tested.

## 15. Dependencies

- SPEC-CPN-001

## 16. Traceability

- Specification ID: SPEC-CPN-002
- Requirement IDs: FR-CPN-002.1, FR-CPN-002.2, BR-CPN-002.1, BR-CPN-002.2
- Backend source files: `backend/src/main/java/com/bookworm/order/service/PricingService.java`; `backend/src/main/java/com/bookworm/order/entity/Coupon.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: `Coupon` → `coupons` (V1__schema.sql; V2__reference_data.sql)
- Test files: `backend/src/test/java/com/bookworm/order/PricingServiceTest.java :: applyCoupon_ValidCoupon_ReturnsDiscount` — one discount scenario `[NOT VERIFIED IN SOURCE CODE: which type]`

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Seeded coupon values differ between PostgreSQL migrations and the H2 seeder.
