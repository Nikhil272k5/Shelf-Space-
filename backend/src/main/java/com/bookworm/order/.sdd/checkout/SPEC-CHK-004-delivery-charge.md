# SPEC-CHK-004: Delivery Charge Calculation

## 1. Specification Metadata

- Specification ID: SPEC-CHK-004
- Feature Name: Delivery Charge Calculation
- Domain: CHK
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-CHK-002, SPEC-SHIP-001, SPEC-CPN-003
- Related Tasks: TASK-CHK-004

## 2. Purpose

Determines the delivery fee from the PIN-based shipping rate and the order subtotal.

## 3. Scope

### In Scope
- `ShippingService.deliveryCharge`.
- FREESHIP coupon override.

### Out of Scope
- ETA and delivery date (SPEC-SHIP-001).

## 4. Functional Requirements

- **FR-CHK-004.1** — The system shall select the rate whose `pin_prefix` equals the first 3 digits of the PIN, otherwise the default rate.
- **FR-CHK-004.2** — The system shall charge 0 when subtotal ≥ the rate's `free_above_amount`, otherwise the rate's `base_rate`.
- **FR-CHK-004.3** — The system shall charge 0 when the applied coupon is of type FREESHIP.

## 5. Business Rules

- **BR-CHK-004.1** — The threshold test uses the pre-discount subtotal.
- **BR-CHK-004.2** — If no default rate row exists and the prefix has no row, `IllegalStateException("No default shipping rate configured")` is thrown (500).

## 6. User Workflow

1. PIN is supplied in the quote or order request.
2. Rate is resolved; charge computed; coupon override applied.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

`shipping_rates` (unique `pin_prefix`, partial unique index on `is_default`).

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — `quoteCheckout`, `applyCoupon`; constants `TAX_RATE` 0.1236 and `GIFT_POINT_CAP_RATE` 0.20.
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java` — `rateForPin`, `deliveryCharge`.
- `backend/src/main/java/com/bookworm/shipping/repository/ShippingRateRepository.java` — `findByPinPrefix`, `findFirstByDefaultRateTrue`.
- `backend/src/main/java/com/bookworm/shipping/entity/ShippingRate.java` — JPA entity.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a rate with base 60 and free-above 700
WHEN subtotal is 500
THEN the delivery charge is 60

GIVEN the same rate
WHEN subtotal is 700
THEN the delivery charge is 0

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-SHIP-001

## 16. Traceability

- Specification ID: SPEC-CHK-004
- Requirement IDs: FR-CHK-004.1, FR-CHK-004.2, FR-CHK-004.3, BR-CHK-004.1, BR-CHK-004.2
- Backend source files: `backend/src/main/java/com/bookworm/order/service/PricingService.java`; `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java`; `backend/src/main/java/com/bookworm/shipping/repository/ShippingRateRepository.java`; `backend/src/main/java/com/bookworm/shipping/entity/ShippingRate.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: `ShippingRate` → `shipping_rates` (V1__schema.sql; V2__reference_data.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- V2 seeds 8 PIN-prefix rates plus a default; the H2 seeder seeds only prefixes 560 (default) and 110.
