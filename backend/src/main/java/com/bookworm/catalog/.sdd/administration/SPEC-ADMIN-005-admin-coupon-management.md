# SPEC-ADMIN-005: Admin: Coupon Management

## 1. Specification Metadata

- Specification ID: SPEC-ADMIN-005
- Feature Name: Admin: Coupon Management
- Domain: ADMIN
- Version: 1.0
- Status: Not Implemented
- Priority: Low
- Related Specifications: SPEC-CPN-001, SPEC-FOUND-004
- Related Tasks: TASK-ADMIN-005

## 2. Purpose

Records that coupon administration is described in the OpenAPI document but is not implemented.

## 3. Scope

### In Scope
- Documentation of the gap only.

### Out of Scope
- Any coupon creation or editing code. Coupons exist only through seed data.

## 4. Functional Requirements

- **FR-ADMIN-005.1** — `[NOT IMPLEMENTED]` No controller or service method creates, updates or deletes coupons (D-08).

## 5. Business Rules

- **BR-ADMIN-005.1** — Coupons are inserted by Flyway V2/V3 and the H2 seeder only.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

`[NOT IMPLEMENTED]` — no controller mapping for `/api/v1/admin/coupons`.

## 8. Data Model

`coupons` table exists (SPEC-CPN-001).

## 9. Frontend Integration

None.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/entity/Coupon.java` — Entity (read-only usage in services).
- `backend/src/main/java/com/bookworm/order/repository/CouponRepository.java` — `findByCodeIgnoreCase`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN the current backend
WHEN the controllers are inspected
THEN no mapping for `/admin/coupons` is found

## 14. Existing Test Coverage

- None verified. Not applicable (nothing implemented).

## 15. Dependencies

- SPEC-CPN-001

## 16. Traceability

- Specification ID: SPEC-ADMIN-005
- Requirement IDs: FR-ADMIN-005.1, BR-ADMIN-005.1
- Backend source files: `backend/src/main/java/com/bookworm/order/entity/Coupon.java`; `backend/src/main/java/com/bookworm/order/repository/CouponRepository.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Not Implemented. `api-spec/openapi.yaml` lists `/admin/coupons` but no controller maps it

## 18. Constraints and Limitations

- Listed here only for traceability to the OpenAPI document.
