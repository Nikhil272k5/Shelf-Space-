# TASK-PROFILE-002: Create Address — Documentation

## 1. Task Information

- Task ID: TASK-PROFILE-002
- Related Specification: SPEC-PROFILE-002
- Domain: PROFILE
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-PROFILE-002 (Create Address). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Lets a signed-in user save a new delivery address.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/member/controller/AddressController.java` — Address REST endpoints (`/api/v1/addresses`).
- `backend/src/main/java/com/bookworm/member/service/AddressService.java` — Address business logic and ownership checks.
- `backend/src/main/java/com/bookworm/member/entity/Address.java` — JPA entity for `addresses`.
- `backend/src/main/java/com/bookworm/member/repository/AddressRepository.java` — Spring Data repository.
- `backend/src/main/java/com/bookworm/member/dto/AddressRequest.java` — Request record with validation.
- `backend/src/main/java/com/bookworm/member/dto/AddressResponse.java` — Response record.

## 4. Requirements Covered

- FR-PROFILE-002.1
- FR-PROFILE-002.2
- FR-PROFILE-002.3
- BR-PROFILE-002.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/member/controller/AddressController.java`
- `backend/src/main/java/com/bookworm/member/service/AddressService.java`
- `backend/src/main/java/com/bookworm/member/entity/Address.java`
- `backend/src/main/java/com/bookworm/member/repository/AddressRepository.java`
- `backend/src/main/java/com/bookworm/member/dto/AddressRequest.java`
- `backend/src/main/java/com/bookworm/member/dto/AddressResponse.java`
- `frontend/src/features/cart/CartPage.tsx`
- `frontend/src/api/index.ts`

### Newly created documentation files
- `.sdd/specs/02-user-profile-and-addresses/SPEC-PROFILE-002-create-address.md`
- `.sdd/tasks/TASK-PROFILE-002-create-address-documentation.md`

## 6. Execution Workflow

1. User fills the address form on the cart/checkout page.
2. Frontend calls `addressApi.createAddress`.
3. Backend validates, clears the old default if needed and saves.
4. The new address is returned and selected.

## 7. Acceptance Criteria

- SPEC-PROFILE-002 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-PROFILE-002 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-PROFILE-002 matches the code.
2. Compare the endpoints in SPEC-PROFILE-002 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-PROFILE-002 (`.sdd/specs/02-user-profile-and-addresses/SPEC-PROFILE-002-create-address.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
