# SPEC-PROFILE-003: Update Address

## 1. Specification Metadata

- Specification ID: SPEC-PROFILE-003
- Feature Name: Update Address
- Domain: PROFILE
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-PROFILE-002, SPEC-PROFILE-004
- Related Tasks: TASK-PROFILE-003

## 2. Purpose

Allows a user to change a saved address they own.

## 3. Scope

### In Scope
- `PUT /api/v1/addresses/{id}`.

### Out of Scope
- No frontend caller exists.

## 4. Functional Requirements

- **FR-PROFILE-003.1** — The system shall expose `PUT /api/v1/addresses/{id}` that replaces the address fields.
- **FR-PROFILE-003.2** — The system shall return 404 when the address does not exist or belongs to another user.
- **FR-PROFILE-003.3** — The system shall clear the previous default when the updated address is marked default.

## 5. Business Rules

- **BR-PROFILE-003.1** — Ownership is enforced inside `AddressService` (404, not 403, for non-owners).

## 6. User Workflow

1. Client sends the PUT with the full address body.
2. Backend loads the address by id and verifies ownership.
3. Fields are overwritten and saved.

## 7. API Specification

### PUT `/api/v1/addresses/{id}`
- Controller method: `AddressController.updateAddress`
- Authentication: Bearer JWT
- Request headers: None specific
- Request: `AddressRequest`
- Response: `AddressResponse`
- Status codes: 200; 400; 401; 404
- Validation: Same as create

## 8. Data Model

Updates `addresses`.

## 9. Frontend Integration

No frontend function calls this endpoint `[NOT IMPLEMENTED in frontend]`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/member/controller/AddressController.java` — Address REST endpoints (`/api/v1/addresses`).
- `backend/src/main/java/com/bookworm/member/service/AddressService.java` — Address business logic and ownership checks.
- `backend/src/main/java/com/bookworm/member/entity/Address.java` — JPA entity for `addresses`.
- `backend/src/main/java/com/bookworm/member/repository/AddressRepository.java` — Spring Data repository.
- `backend/src/main/java/com/bookworm/member/dto/AddressRequest.java` — Request record with validation.
- `backend/src/main/java/com/bookworm/member/dto/AddressResponse.java` — Response record.

## 11. Error Handling

Not found / not owner → 404 "Address not found: {id}".

## 12. Security Considerations

Ownership check prevents cross-user modification.

## 13. Acceptance Criteria

GIVEN an address owned by another user
WHEN PUT /api/v1/addresses/{id} is called
THEN a 404 response is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-003

## 16. Traceability

- Specification ID: SPEC-PROFILE-003
- Requirement IDs: FR-PROFILE-003.1, FR-PROFILE-003.2, FR-PROFILE-003.3, BR-PROFILE-003.1
- Backend source files: `backend/src/main/java/com/bookworm/member/controller/AddressController.java`; `backend/src/main/java/com/bookworm/member/service/AddressService.java`; `backend/src/main/java/com/bookworm/member/entity/Address.java`; `backend/src/main/java/com/bookworm/member/repository/AddressRepository.java`; `backend/src/main/java/com/bookworm/member/dto/AddressRequest.java`; `backend/src/main/java/com/bookworm/member/dto/AddressResponse.java`
- Frontend source files: None
- API endpoints: `PUT /api/v1/addresses/{id}` → `AddressController#updateAddress`
- Entities and tables: `Address` → `addresses` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Orders keep a snapshot of the shipping address, so updates do not alter existing orders.
