# SPEC-CHK-003: Tax Calculation

## 1. Specification Metadata

- Specification ID: SPEC-CHK-003
- Feature Name: Tax Calculation
- Domain: CHK
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-CHK-002
- Related Tasks: TASK-CHK-003

## 2. Purpose

Applies a single flat tax rate to the taxable amount of an order.

## 3. Scope

### In Scope
- Constant `TAX_RATE = 0.1236`.

### Out of Scope
- None

## 4. Functional Requirements

- **FR-CHK-003.1** — The system shall compute tax as taxableAmount × 0.1236 rounded HALF_UP to 2 decimal places.
- **FR-CHK-003.2** — The system shall compute tax on the amount after coupon and gift-point discounts, excluding delivery.

## 5. Business Rules

- **BR-CHK-003.1** — The tax rate is 12.36% for all items and regions.

## 6. User Workflow

1. Taxable amount is computed.
2. Tax is derived and added to the total.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

`orders.tax` NUMERIC(12,2).

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — TAX_RATE constant and computation.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a taxable amount of ₹500.00
WHEN tax is computed
THEN tax equals 61.80

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CHK-002

## 16. Traceability

- Specification ID: SPEC-CHK-003
- Requirement IDs: FR-CHK-003.1, FR-CHK-003.2, BR-CHK-003.1
- Backend source files: `backend/src/main/java/com/bookworm/order/service/PricingService.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Delivery charge is untaxed.
