# SPEC-SHIP-003: Shipment Data Model

## 1. Specification Metadata

- Specification ID: SPEC-SHIP-003
- Feature Name: Shipment Data Model
- Domain: SHIP
- Version: 1.0
- Status: Partially Implemented
- Priority: Low
- Related Specifications: SPEC-SHIP-002, SPEC-ORDER-007
- Related Tasks: TASK-SHIP-003

## 2. Purpose

Records the persistence model for shipments so that tracking can be read.

## 3. Scope

### In Scope
- `Shipment` entity, `shipments` table and `Shipment.Status` enum.

### Out of Scope
- Creation or update workflows `[NOT IMPLEMENTED]`.

## 4. Functional Requirements

- **FR-SHIP-003.1** — The system shall store at most one shipment per order (`shipments_order_id_uk`).
- **FR-SHIP-003.2** — The shipment status shall be one of PENDING, DISPATCHED, IN_TRANSIT, DELIVERED, RETURNED (default PENDING), enforced by a CHECK constraint.
- **FR-SHIP-003.3** — The entity shall maintain `created_at`/`updated_at` with `@PrePersist`/`@PreUpdate` callbacks.

## 5. Business Rules

- **BR-SHIP-003.1** — Shipments are inserted only by seed data (V3 SQL and the H2 seeder).

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

`shipments`: `order_id` NOT NULL unique, `courier_name`, `tracking_number`, `status`, `shipped_at`, `expected_delivery_date`, `delivered_at`, timestamps.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/shipping/entity/Shipment.java` — Entity.
- `backend/src/main/java/com/bookworm/shipping/repository/ShipmentRepository.java` — Repository.
- `backend/src/main/java/com/bookworm/config/H2DataSeeder.java` — Seeds shipments for the H2 profile `[NOT VERIFIED IN SOURCE CODE: exact rows]`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN the schema migration V1
WHEN it is applied
THEN a `shipments` table with a unique `order_id` and a status CHECK exists

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-DB-001

## 16. Traceability

- Specification ID: SPEC-SHIP-003
- Requirement IDs: FR-SHIP-003.1, FR-SHIP-003.2, FR-SHIP-003.3, BR-SHIP-003.1
- Backend source files: `backend/src/main/java/com/bookworm/shipping/entity/Shipment.java`; `backend/src/main/java/com/bookworm/shipping/repository/ShipmentRepository.java`; `backend/src/main/java/com/bookworm/config/H2DataSeeder.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: `Shipment` → `shipments` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. Entity, table and enum exist; there is no application workflow that creates or advances shipments

## 18. Constraints and Limitations

- No lifecycle code.
