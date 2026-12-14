# TASK-ADMIN-005: Admin: Coupon Management — Documentation

## 1. Task Information

- Task ID: TASK-ADMIN-005
- Related Specification: SPEC-ADMIN-005
- Domain: ADMIN
- Task Type: Documentation
- Priority: Low
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-ADMIN-005 (Admin: Coupon Management). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Records that coupon administration is described in the OpenAPI document but is not implemented.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/order/entity/Coupon.java` — Entity (read-only usage in services).
- `backend/src/main/java/com/bookworm/order/repository/CouponRepository.java` — `findByCodeIgnoreCase`.

## 4. Requirements Covered

- FR-ADMIN-005.1
- BR-ADMIN-005.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/order/entity/Coupon.java`
- `backend/src/main/java/com/bookworm/order/repository/CouponRepository.java`

### Newly created documentation files
- `.sdd/specs/15-administration/SPEC-ADMIN-005-admin-coupon-management.md`
- `.sdd/tasks/TASK-ADMIN-005-admin-coupon-management-documentation.md`

## 6. Execution Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. Acceptance Criteria

- SPEC-ADMIN-005 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-ADMIN-005 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-ADMIN-005 matches the code.
2. Compare the endpoints in SPEC-ADMIN-005 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-ADMIN-005 (`.sdd/specs/15-administration/SPEC-ADMIN-005-admin-coupon-management.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Not Implemented.
