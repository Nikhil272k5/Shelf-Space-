# SPEC-PROFILE-004: Delete Address

## 1. Specification Metadata

- Specification ID: SPEC-PROFILE-004
- Feature Name: Delete Address
- Domain: PROFILE
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-PROFILE-003
- Related Tasks: TASK-PROFILE-004

## 2. Purpose

Allows a user to remove a saved address they own.

## 3. Scope

### In Scope
- `DELETE /api/v1/addresses/{id}`.

### Out of Scope
- No frontend caller exists.

## 4. Functional Requirements

- **FR-PROFILE-004.1** — The system shall expose `DELETE /api/v1/addresses/{id}` returning 204.
- **FR-PROFILE-004.2** — The system shall return 404 when the address does not exist or belongs to another user.

## 5. Business Rules

- **BR-PROFILE-004.1** — `orders.address_id` is `ON DELETE SET NULL`, so deleting an address does not delete past orders; the order retains its shipping snapshot columns.

## 6. User Workflow

1. Client sends DELETE.
2. Backend verifies ownership and deletes the row.

## 7. API Specification

### DELETE `/api/v1/addresses/{id}`
- Controller method: `AddressController.deleteAddress`
- Authentication: Bearer JWT
- Request headers: None specific
- Request: None
- Response: Empty
- Status codes: 204; 401; 404
- Validation: None declared

## 8. Data Model

Deletes from `addresses`; `orders.address_id` is nulled by the FK rule.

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

Not found / not owner → 404.

## 12. Security Considerations

Ownership enforced.

## 13. Acceptance Criteria

GIVEN an address owned by the caller
WHEN DELETE /api/v1/addresses/{id} is called
THEN a 204 is returned and the address no longer appears in the list

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-003
- SPEC-ORDER-001

## 16. Traceability

- Specification ID: SPEC-PROFILE-004
- Requirement IDs: FR-PROFILE-004.1, FR-PROFILE-004.2, BR-PROFILE-004.1
- Backend source files: `backend/src/main/java/com/bookworm/member/controller/AddressController.java`; `backend/src/main/java/com/bookworm/member/service/AddressService.java`; `backend/src/main/java/com/bookworm/member/entity/Address.java`; `backend/src/main/java/com/bookworm/member/repository/AddressRepository.java`; `backend/src/main/java/com/bookworm/member/dto/AddressRequest.java`; `backend/src/main/java/com/bookworm/member/dto/AddressResponse.java`
- Frontend source files: None
- API endpoints: `DELETE /api/v1/addresses/{id}` → `AddressController#deleteAddress`
- Entities and tables: `Address` → `addresses` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Deleting the default address does not promote another address.
