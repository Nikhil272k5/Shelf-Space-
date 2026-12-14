# SPEC-PROFILE-001: List Saved Addresses

## 1. Specification Metadata

- Specification ID: SPEC-PROFILE-001
- Feature Name: List Saved Addresses
- Domain: PROFILE
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-PROFILE-002, SPEC-CHK-005, SPEC-ORDER-001
- Related Tasks: TASK-PROFILE-001

## 2. Purpose

Returns the saved delivery addresses of the signed-in user so that one can be chosen at checkout.

## 3. Scope

### In Scope
- `GET /api/v1/addresses`.

### Out of Scope
- Creating, editing and deleting addresses (SPEC-PROFILE-002 to 004).

## 4. Functional Requirements

- **FR-PROFILE-001.1** — The system shall expose `GET /api/v1/addresses` returning the authenticated user's addresses as `AddressResponse[]`.
- **FR-PROFILE-001.2** — The system shall order the list by default flag descending, then id ascending.

## 5. Business Rules

- **BR-PROFILE-001.1** — A user only ever sees their own addresses.

## 6. User Workflow

1. Signed-in user opens the cart/checkout page.
2. Frontend calls `addressApi.getAddresses`.
3. Backend resolves the user from the principal and returns addresses.
4. The page pre-selects an address for checkout.

## 7. API Specification

### GET `/api/v1/addresses`
- Controller method: `AddressController.listAddresses`
- Authentication: Bearer JWT (authenticated)
- Request headers: None specific
- Request: None
- Response: `AddressResponse[]{id, line1, line2, city, state, pin, country, label, isDefault}`
- Status codes: 200; 401 when not authenticated
- Validation: None declared

## 8. Data Model

Entity `Address` → `addresses` (FK `user_id` ON DELETE CASCADE, `pin` VARCHAR(10), `country` default 'India', `is_default`, `label` VARCHAR(50)).

## 9. Frontend Integration

`CartPage` loads addresses for the checkout form/selector via `addressApi`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/member/controller/AddressController.java` — Address REST endpoints (`/api/v1/addresses`).
- `backend/src/main/java/com/bookworm/member/service/AddressService.java` — Address business logic and ownership checks.
- `backend/src/main/java/com/bookworm/member/entity/Address.java` — JPA entity for `addresses`.
- `backend/src/main/java/com/bookworm/member/repository/AddressRepository.java` — Spring Data repository.
- `backend/src/main/java/com/bookworm/member/dto/AddressRequest.java` — Request record with validation.
- `backend/src/main/java/com/bookworm/member/dto/AddressResponse.java` — Response record.

## 11. Error Handling

Unknown user for the principal → 404 (`requireUser`).

## 12. Security Considerations

Results are filtered by the authenticated user. Path is not in the permitAll list, so authentication is required.

## 13. Acceptance Criteria

GIVEN a user with two saved addresses where one is default
WHEN GET /api/v1/addresses is called
THEN the default address is first in the response

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-003

## 16. Traceability

- Specification ID: SPEC-PROFILE-001
- Requirement IDs: FR-PROFILE-001.1, FR-PROFILE-001.2, BR-PROFILE-001.1
- Backend source files: `backend/src/main/java/com/bookworm/member/controller/AddressController.java`; `backend/src/main/java/com/bookworm/member/service/AddressService.java`; `backend/src/main/java/com/bookworm/member/entity/Address.java`; `backend/src/main/java/com/bookworm/member/repository/AddressRepository.java`; `backend/src/main/java/com/bookworm/member/dto/AddressRequest.java`; `backend/src/main/java/com/bookworm/member/dto/AddressResponse.java`
- Frontend source files: `frontend/src/features/cart/CartPage.tsx`; `frontend/src/api/index.ts`; `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`
- API endpoints: `GET /api/v1/addresses` → `AddressController#listAddresses`
- Entities and tables: `Address` → `addresses` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No pagination.
