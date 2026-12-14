# TASK-PROFILE-003: Update Address — Documentation

## 1. Task Information

- Task ID: TASK-PROFILE-003
- Related Specification: SPEC-PROFILE-003
- Domain: PROFILE
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-PROFILE-003 (Update Address). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Allows a user to change a saved address they own.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/member/controller/AddressController.java` — Address REST endpoints (`/api/v1/addresses`).
- `backend/src/main/java/com/bookworm/member/service/AddressService.java` — Address business logic and ownership checks.
- `backend/src/main/java/com/bookworm/member/entity/Address.java` — JPA entity for `addresses`.
- `backend/src/main/java/com/bookworm/member/repository/AddressRepository.java` — Spring Data repository.
- `backend/src/main/java/com/bookworm/member/dto/AddressRequest.java` — Request record with validation.
- `backend/src/main/java/com/bookworm/member/dto/AddressResponse.java` — Response record.

## 4. Requirements Covered

- FR-PROFILE-003.1
- FR-PROFILE-003.2
- FR-PROFILE-003.3
- BR-PROFILE-003.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/member/controller/AddressController.java`
- `backend/src/main/java/com/bookworm/member/service/AddressService.java`
- `backend/src/main/java/com/bookworm/member/entity/Address.java`
- `backend/src/main/java/com/bookworm/member/repository/AddressRepository.java`
- `backend/src/main/java/com/bookworm/member/dto/AddressRequest.java`
- `backend/src/main/java/com/bookworm/member/dto/AddressResponse.java`

### Newly created documentation files
- `.sdd/specs/02-user-profile-and-addresses/SPEC-PROFILE-003-update-address.md`
- `.sdd/tasks/TASK-PROFILE-003-update-address-documentation.md`

## 6. Execution Workflow

1. Client sends the PUT with the full address body.
2. Backend loads the address by id and verifies ownership.
3. Fields are overwritten and saved.

## 7. Acceptance Criteria

- SPEC-PROFILE-003 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-PROFILE-003 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-PROFILE-003 matches the code.
2. Compare the endpoints in SPEC-PROFILE-003 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-PROFILE-003 (`.sdd/specs/02-user-profile-and-addresses/SPEC-PROFILE-003-update-address.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
