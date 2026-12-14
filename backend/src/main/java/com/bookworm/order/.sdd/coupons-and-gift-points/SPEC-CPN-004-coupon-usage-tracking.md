# SPEC-CPN-004: Coupon Usage Tracking

## 1. Specification Metadata

- Specification ID: SPEC-CPN-004
- Feature Name: Coupon Usage Tracking
- Domain: CPN
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-CPN-001, SPEC-ORDER-001
- Related Tasks: TASK-CPN-004

## 2. Purpose

Counts how many times each coupon was used so `usage_limit` can be enforced.

## 3. Scope

### In Scope
- `times_used` increment during order placement.

### Out of Scope
- None

## 4. Functional Requirements

- **FR-CPN-004.1** — During order placement the system shall execute `UPDATE Coupon c SET c.timesUsed = c.timesUsed + 1 WHERE c.code = :code` for the applied coupon.
- **FR-CPN-004.2** — The system shall reject a coupon with `usage_limit > 0` once `times_used >= usage_limit`.

## 5. Business Rules

- **BR-CPN-004.1** — `times_used` has CHECK `>= 0`.
- **BR-CPN-004.2** — Order cancellation does not decrement `times_used` (no code in `cancelOrder` touches coupons).

## 6. User Workflow

1. Order is placed with a coupon.
2. Quote validates the limit.
3. Counter is incremented within the order transaction.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

`coupons.times_used`, `usage_limit`.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — `placeOrder` increments usage.
- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — Limit check.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a coupon with usage_limit 5 and times_used 5
WHEN a quote is requested with that coupon
THEN a 422 "usage limit reached" response is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-ORDER-001

## 16. Traceability

- Specification ID: SPEC-CPN-004
- Requirement IDs: FR-CPN-004.1, FR-CPN-004.2, BR-CPN-004.1, BR-CPN-004.2
- Backend source files: `backend/src/main/java/com/bookworm/order/service/OrderService.java`; `backend/src/main/java/com/bookworm/order/service/PricingService.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: `Coupon` → `coupons` (V1__schema.sql; V2__reference_data.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The limit check and increment are not performed under a lock on the coupon row; concurrent redemptions near the limit could exceed it `[NOT VERIFIED IN SOURCE CODE: runtime behaviour]`.
- The increment matches on `code` exactly as stored (`quote.couponCode()` is the stored code).
