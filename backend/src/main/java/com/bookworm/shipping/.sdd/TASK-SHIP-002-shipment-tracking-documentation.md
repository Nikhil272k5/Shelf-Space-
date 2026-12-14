# TASK-SHIP-002: Shipment Tracking — Documentation

## 1. Task Information

- Task ID: TASK-SHIP-002
- Related Specification: SPEC-SHIP-002
- Domain: SHIP
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-SHIP-002 (Shipment Tracking). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Shows courier, tracking number and status of an order's shipment.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java` — Tracking endpoint (queries repositories directly).
- `backend/src/main/java/com/bookworm/shipping/entity/Shipment.java` — Entity with `Status` enum.
- `backend/src/main/java/com/bookworm/shipping/repository/ShipmentRepository.java` — `findByOrder`.
- `backend/src/main/java/com/bookworm/shipping/dto/ShipmentResponse.java` — Response record.
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java` — `findByOrderNumber`.

## 4. Requirements Covered

- FR-SHIP-002.1
- FR-SHIP-002.2
- FR-SHIP-002.3
- BR-SHIP-002.1
- BR-SHIP-002.2
- BR-SHIP-002.3

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java`
- `backend/src/main/java/com/bookworm/shipping/entity/Shipment.java`
- `backend/src/main/java/com/bookworm/shipping/repository/ShipmentRepository.java`
- `backend/src/main/java/com/bookworm/shipping/dto/ShipmentResponse.java`
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`
- `frontend/src/features/order/MyOrdersPage.tsx`
- `frontend/src/api/endpoints.ts`
- `frontend/src/types/index.ts`

### Newly created documentation files
- `.sdd/specs/10-shipping-and-tracking/SPEC-SHIP-002-shipment-tracking.md`
- `.sdd/tasks/TASK-SHIP-002-shipment-tracking-documentation.md`

## 6. Execution Workflow

1. User expands an order in My Orders.
2. Frontend calls the tracking function.
3. Because of the URL mismatch the request is not served by the documented endpoint.

## 7. Acceptance Criteria

- SPEC-SHIP-002 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-SHIP-002 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-SHIP-002 matches the code.
2. Compare the endpoints in SPEC-SHIP-002 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-SHIP-002 (`.sdd/specs/10-shipping-and-tracking/SPEC-SHIP-002-shipment-tracking.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Partially Implemented.
