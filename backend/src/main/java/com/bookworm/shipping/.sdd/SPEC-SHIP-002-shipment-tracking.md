# SPEC-SHIP-002: Shipment Tracking

## 1. Specification Metadata

- Specification ID: SPEC-SHIP-002
- Feature Name: Shipment Tracking
- Domain: SHIP
- Version: 1.0
- Status: Partially Implemented
- Priority: Medium
- Related Specifications: SPEC-SHIP-003, SPEC-ORDER-002, SPEC-SEC-003
- Related Tasks: TASK-SHIP-002

## 2. Purpose

Shows courier, tracking number and status of an order's shipment.

## 3. Scope

### In Scope
- `GET /api/v1/shipments/{orderNumber}`.
- Tracking block in `MyOrdersPage`.

### Out of Scope
- Shipment creation `[NOT IMPLEMENTED]`.

## 4. Functional Requirements

- **FR-SHIP-002.1** — The system shall expose `GET /api/v1/shipments/{orderNumber}` returning `{orderNumber, courierName, trackingNumber, status, shippedAt, expectedDeliveryDate, deliveredAt}`.
- **FR-SHIP-002.2** — The system shall return 404 "Order not found" for an unknown order number and 404 "Shipment not found for: {n}" when the order has no shipment.
- **FR-SHIP-002.3** — `MyOrdersPage` shall request tracking for the expanded order through `shippingApi.getTracking`.

## 5. Business Rules

- **BR-SHIP-002.1** — The caller is not compared to the order owner: any authenticated user can read any order's shipment (D-12).
- **BR-SHIP-002.2** — The frontend requests `/shipping/tracking/{orderNumber}`, which has no backend mapping, so the call fails (D-01).
- **BR-SHIP-002.3** — Seed data creates shipments only for orders BW-2026-000001 and BW-2026-000002.

## 6. User Workflow

1. User expands an order in My Orders.
2. Frontend calls the tracking function.
3. Because of the URL mismatch the request is not served by the documented endpoint.

## 7. API Specification

### GET `/api/v1/shipments/{orderNumber}`
- Controller method: `ShippingController.getShipment`
- Authentication: Bearer JWT (authenticated; not in permitAll)
- Request headers: None specific
- Request: None
- Response: `ShipmentResponse`
- Status codes: 200; 401; 404
- Validation: None declared

## 8. Data Model

Entity `Shipment` → `shipments` (one-to-one with `orders`, unique `order_id`).

## 9. Frontend Integration

`MyOrdersPage` tracking block; `shippingApi.getTracking`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java` — Tracking endpoint (queries repositories directly).
- `backend/src/main/java/com/bookworm/shipping/entity/Shipment.java` — Entity with `Status` enum.
- `backend/src/main/java/com/bookworm/shipping/repository/ShipmentRepository.java` — `findByOrder`.
- `backend/src/main/java/com/bookworm/shipping/dto/ShipmentResponse.java` — Response record.
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java` — `findByOrderNumber`.

## 11. Error Handling

404 order or shipment missing; 401 unauthenticated.

## 12. Security Considerations

Missing ownership check (see business rules).

## 13. Acceptance Criteria

GIVEN a seeded shipment for an order number
WHEN GET /api/v1/shipments/{orderNumber} is called with a valid JWT
THEN the shipment fields are returned

GIVEN an order without shipment
WHEN the same call is made
THEN HTTP 404 is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-SHIP-003

## 16. Traceability

- Specification ID: SPEC-SHIP-002
- Requirement IDs: FR-SHIP-002.1, FR-SHIP-002.2, FR-SHIP-002.3, BR-SHIP-002.1, BR-SHIP-002.2, BR-SHIP-002.3
- Backend source files: `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java`; `backend/src/main/java/com/bookworm/shipping/entity/Shipment.java`; `backend/src/main/java/com/bookworm/shipping/repository/ShipmentRepository.java`; `backend/src/main/java/com/bookworm/shipping/dto/ShipmentResponse.java`; `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`
- Frontend source files: `frontend/src/features/order/MyOrdersPage.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`
- API endpoints: `GET /api/v1/shipments/{orderNumber}` → `ShippingController#getShipment`
- Entities and tables: `Shipment` → `shipments` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. Backend endpoint works for seeded shipments; the frontend calls a different URL and no code creates shipments

## 18. Constraints and Limitations

- URL mismatch D-01; no ownership check D-12; no shipment creation (D-09).
