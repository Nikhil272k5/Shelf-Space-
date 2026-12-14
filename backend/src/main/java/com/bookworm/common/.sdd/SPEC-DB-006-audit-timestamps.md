# SPEC-DB-006: Audit Timestamps

## 1. Specification Metadata

- Specification ID: SPEC-DB-006
- Feature Name: Audit Timestamps
- Domain: DB
- Version: 1.0
- Status: Implemented
- Priority: Low
- Related Specifications: SPEC-DB-002
- Related Tasks: TASK-DB-006

## 2. Purpose

Keeps creation and update times on core entities.

## 3. Scope

### In Scope
- `AuditableEntity` mapped superclass and per-entity callbacks.

### Out of Scope
- Business timestamps like `placed_at`.

## 4. Functional Requirements

- **FR-DB-006.1** — `AuditableEntity` shall provide `createdAt` (Hibernate `@CreationTimestamp`, not updatable) and `updatedAt` (`@UpdateTimestamp`) and is extended by `Cart`, `Book`, `User` and `Order`.
- **FR-DB-006.2** — `Shipment` shall maintain its own `createdAt`/`updatedAt` through `@PrePersist` / `@PreUpdate`.
- **FR-DB-006.3** — Database columns `created_at` and `updated_at` default to `NOW()`.

## 5. Business Rules

- **BR-DB-006.1** — Other tables (for example `reviews`, `payments`, `coupons`) have only `created_at` set by the database default or no audit column at all.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Columns `created_at`, `updated_at` on `users`, `books`, `carts`, `orders`, `shipments`.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/common/AuditableEntity.java` — Mapped superclass.
- `backend/src/main/java/com/bookworm/shipping/entity/Shipment.java` — Own callbacks.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a newly saved Book
WHEN it is persisted
THEN `createdAt` and `updatedAt` are set

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-DB-002

## 16. Traceability

- Specification ID: SPEC-DB-006
- Requirement IDs: FR-DB-006.1, FR-DB-006.2, FR-DB-006.3, BR-DB-006.1
- Backend source files: `backend/src/main/java/com/bookworm/common/AuditableEntity.java`; `backend/src/main/java/com/bookworm/shipping/entity/Shipment.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: `User` → `users` (V1__schema.sql); `Book` → `books` (V1__schema.sql); `Cart` → `carts` (V1__schema.sql); `Order` → `orders` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No test.
