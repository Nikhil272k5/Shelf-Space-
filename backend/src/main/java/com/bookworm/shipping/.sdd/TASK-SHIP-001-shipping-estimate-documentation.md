# TASK-SHIP-001: Shipping Estimate and Delivery Charge — Documentation

## 1. Task Information

- Task ID: TASK-SHIP-001
- Related Specification: SPEC-SHIP-001
- Domain: SHIP
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-SHIP-001 (Shipping Estimate and Delivery Charge). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Determines delivery time, charge and free-shipping threshold from a six-digit PIN code.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java` — Estimate endpoint.
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java` — Rate lookup, delivery date, charge.
- `backend/src/main/java/com/bookworm/shipping/entity/ShippingRate.java` — Entity.
- `backend/src/main/java/com/bookworm/shipping/repository/ShippingRateRepository.java` — `findByPinPrefix`, `findFirstByDefaultRateTrue`.
- `backend/src/main/java/com/bookworm/shipping/dto/ShippingEstimateResponse.java` — Response record.

## 4. Requirements Covered

- FR-SHIP-001.1
- FR-SHIP-001.2
- FR-SHIP-001.3
- FR-SHIP-001.4
- FR-SHIP-001.5
- FR-SHIP-001.6
- FR-SHIP-001.7
- BR-SHIP-001.1
- BR-SHIP-001.2
- BR-SHIP-001.3

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java`
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java`
- `backend/src/main/java/com/bookworm/shipping/entity/ShippingRate.java`
- `backend/src/main/java/com/bookworm/shipping/repository/ShippingRateRepository.java`
- `backend/src/main/java/com/bookworm/shipping/dto/ShippingEstimateResponse.java`
- `frontend/src/features/product/ProductDetailPage.tsx`
- `frontend/src/api/endpoints.ts`
- `frontend/src/types/index.ts`

### Newly created documentation files
- `.sdd/specs/10-shipping-and-tracking/SPEC-SHIP-001-shipping-estimate.md`
- `.sdd/tasks/TASK-SHIP-001-shipping-estimate-documentation.md`

## 6. Execution Workflow

1. User enters a PIN on the product page.
2. Frontend calls the estimate endpoint.
3. Backend finds the rate and returns the estimate.
4. UI shows the estimated delivery date and charge text.

## 7. Acceptance Criteria

- SPEC-SHIP-001 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-SHIP-001 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-SHIP-001 matches the code.
2. Compare the endpoints in SPEC-SHIP-001 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-SHIP-001 (`.sdd/specs/10-shipping-and-tracking/SPEC-SHIP-001-shipping-estimate.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
