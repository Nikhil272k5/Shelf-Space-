# SPEC-SHIP-001: Shipping Estimate and Delivery Charge

## 1. Specification Metadata

- Specification ID: SPEC-SHIP-001
- Feature Name: Shipping Estimate and Delivery Charge
- Domain: SHIP
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-CHK-001, SPEC-ORDER-001, SPEC-SHIP-002
- Related Tasks: TASK-SHIP-001

## 2. Purpose

Determines delivery time, charge and free-shipping threshold from a six-digit PIN code.

## 3. Scope

### In Scope
- `GET /api/v1/shipping/estimate`.
- Rate lookup by PIN prefix, delivery date and delivery charge calculation.

### Out of Scope
- Shipment tracking (SPEC-SHIP-002).

## 4. Functional Requirements

- **FR-SHIP-001.1** — The system shall expose `GET /api/v1/shipping/estimate?pin=` returning `{pin, etaDays, baseRate, freeAboveAmount, estimatedDelivery}`.
- **FR-SHIP-001.2** — The system shall use the first three characters of the PIN to find a `shipping_rates` row; if the PIN is null, shorter than three characters or has no matching row it shall use the default rate row.
- **FR-SHIP-001.3** — If no default rate row exists the system shall throw `IllegalStateException` "No default shipping rate configured" (HTTP 500).
- **FR-SHIP-001.4** — `deliveryDate(etaDays)` shall advance from today by `etaDays` days, not counting Sundays.
- **FR-SHIP-001.5** — `formatDeliveryDate` shall format the date as `EEE, d MMM` in English.
- **FR-SHIP-001.6** — `deliveryCharge(rate, subtotal)` shall return 0 when `subtotal >= freeAboveAmount`, else `baseRate`.
- **FR-SHIP-001.7** — The product detail page shall call the estimate endpoint for the entered PIN.

## 5. Business Rules

- **BR-SHIP-001.1** — The estimate endpoint does not validate the PIN format.
- **BR-SHIP-001.2** — Delivery date skips Sundays only; no holidays.
- **BR-SHIP-001.3** — During checkout the delivery charge is computed on the pre-discount subtotal (SPEC-CHK-001).

## 6. User Workflow

1. User enters a PIN on the product page.
2. Frontend calls the estimate endpoint.
3. Backend finds the rate and returns the estimate.
4. UI shows the estimated delivery date and charge text.

## 7. API Specification

### GET `/api/v1/shipping/estimate?pin=`
- Controller method: `ShippingController.estimateShipping`
- Authentication: Public (permitAll GET)
- Request headers: None specific
- Request: None
- Response: `ShippingEstimateResponse`
- Status codes: 200; 400 missing `pin`; 500 no default rate
- Validation: None declared

## 8. Data Model

Entity `ShippingRate` → `shipping_rates` (`pin_prefix` unique, `base_rate`, `free_above_amount`, `eta_days`, `is_default` with partial unique index `shipping_rates_default_idx`).

## 9. Frontend Integration

`ProductDetailPage` PIN check calls `shippingApi.getEstimate`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java` — Estimate endpoint.
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java` — Rate lookup, delivery date, charge.
- `backend/src/main/java/com/bookworm/shipping/entity/ShippingRate.java` — Entity.
- `backend/src/main/java/com/bookworm/shipping/repository/ShippingRateRepository.java` — `findByPinPrefix`, `findFirstByDefaultRateTrue`.
- `backend/src/main/java/com/bookworm/shipping/dto/ShippingEstimateResponse.java` — Response record.

## 11. Error Handling

500 when the default rate is missing; framework 400 when `pin` is absent.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a PIN whose prefix has a rate row
WHEN GET /api/v1/shipping/estimate is called
THEN that row's eta and rate are returned

GIVEN a PIN with no matching prefix
WHEN the same call is made
THEN the default rate is returned

GIVEN a subtotal at or above the free threshold
WHEN `deliveryCharge` is evaluated
THEN it returns 0

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-DB-004

## 16. Traceability

- Specification ID: SPEC-SHIP-001
- Requirement IDs: FR-SHIP-001.1, FR-SHIP-001.2, FR-SHIP-001.3, FR-SHIP-001.4, FR-SHIP-001.5, FR-SHIP-001.6, FR-SHIP-001.7, BR-SHIP-001.1, BR-SHIP-001.2, BR-SHIP-001.3
- Backend source files: `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java`; `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java`; `backend/src/main/java/com/bookworm/shipping/entity/ShippingRate.java`; `backend/src/main/java/com/bookworm/shipping/repository/ShippingRateRepository.java`; `backend/src/main/java/com/bookworm/shipping/dto/ShippingEstimateResponse.java`
- Frontend source files: `frontend/src/features/product/ProductDetailPage.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`
- API endpoints: `GET /api/v1/shipping/estimate` → `ShippingController#estimateShipping`
- Entities and tables: `ShippingRate` → `shipping_rates` (V1__schema.sql; V3__seed_data.sql (rows))
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Seeded rate rows differ between PostgreSQL migrations and the H2 seeder (D-21).
