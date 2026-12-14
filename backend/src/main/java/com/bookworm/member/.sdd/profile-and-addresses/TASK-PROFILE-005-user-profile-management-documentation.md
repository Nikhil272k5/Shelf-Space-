# TASK-PROFILE-005: User Profile Management — Documentation

## 1. Task Information

- Task ID: TASK-PROFILE-005
- Related Specification: SPEC-PROFILE-005
- Domain: PROFILE
- Task Type: Documentation
- Priority: Low
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-PROFILE-005 (User Profile Management). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Records what the system offers for managing personal profile data so that gaps are explicit.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — `currentUserProfile` is the only profile operation.
- `backend/src/main/java/com/bookworm/member/service/AddressService.java` — Address CRUD.

## 4. Requirements Covered

- FR-PROFILE-005.1
- FR-PROFILE-005.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/member/service/AuthService.java`
- `backend/src/main/java/com/bookworm/member/service/AddressService.java`
- `frontend/src/App.tsx`
- `frontend/src/features/cart/CartPage.tsx`

### Newly created documentation files
- `.sdd/specs/02-user-profile-and-addresses/SPEC-PROFILE-005-user-profile-management.md`
- `.sdd/tasks/TASK-PROFILE-005-user-profile-management-documentation.md`

## 6. Execution Workflow

1. User signs in; profile is loaded (SPEC-AUTH-006).
2. User enters an address while checking out (SPEC-PROFILE-002).

## 7. Acceptance Criteria

- SPEC-PROFILE-005 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-PROFILE-005 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-PROFILE-005 matches the code.
2. Compare the endpoints in SPEC-PROFILE-005 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-PROFILE-005 (`.sdd/specs/02-user-profile-and-addresses/SPEC-PROFILE-005-user-profile-management.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Partially Implemented.
