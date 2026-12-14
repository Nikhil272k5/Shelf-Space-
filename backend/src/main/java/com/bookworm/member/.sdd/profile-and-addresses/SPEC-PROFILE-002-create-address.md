# SPEC-PROFILE-002: Create Address

## 1. Specification Metadata

- Specification ID: SPEC-PROFILE-002
- Feature Name: Create Address
- Domain: PROFILE
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-PROFILE-001, SPEC-PROFILE-005, SPEC-CHK-005
- Related Tasks: TASK-PROFILE-002

## 2. Purpose

Lets a signed-in user save a new delivery address.

## 3. Scope

### In Scope
- `POST /api/v1/addresses`.
- Default-address flag handling.

### Out of Scope
- Update and delete.

## 4. Functional Requirements

- **FR-PROFILE-002.1** — The system shall expose `POST /api/v1/addresses` that creates an address for the authenticated user and responds 201.
- **FR-PROFILE-002.2** — The system shall default `country` to "India" when it is not supplied.
- **FR-PROFILE-002.3** — The system shall clear the user's previous default address when the new address has `isDefault = true`.

## 5. Business Rules

- **BR-PROFILE-002.1** — At most one default address is maintained per user through `clearDefaultFlag` (no database constraint enforces this).

## 6. User Workflow

1. User fills the address form on the cart/checkout page.
2. Frontend calls `addressApi.createAddress`.
3. Backend validates, clears the old default if needed and saves.
4. The new address is returned and selected.

## 7. API Specification

### POST `/api/v1/addresses`
- Controller method: `AddressController.createAddress`
- Authentication: Bearer JWT
- Request headers: None specific
- Request: `AddressRequest{line1, line2, city, state, pin, country, label, isDefault}`
- Response: `AddressResponse`
- Status codes: 201; 400 validation; 401
- Validation: `line1` @NotBlank; `city`, `state` @NotBlank size 2-100; `pin` @Pattern `\d{6}` ("Pin must be 6 digits")

## 8. Data Model

Writes `addresses`.

## 9. Frontend Integration

The checkout address form in `CartPage` (create only).

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/member/controller/AddressController.java` — Address REST endpoints (`/api/v1/addresses`).
- `backend/src/main/java/com/bookworm/member/service/AddressService.java` — Address business logic and ownership checks.
- `backend/src/main/java/com/bookworm/member/entity/Address.java` — JPA entity for `addresses`.
- `backend/src/main/java/com/bookworm/member/repository/AddressRepository.java` — Spring Data repository.
- `backend/src/main/java/com/bookworm/member/dto/AddressRequest.java` — Request record with validation.
- `backend/src/main/java/com/bookworm/member/dto/AddressResponse.java` — Response record.

## 11. Error Handling

Validation failure → 400 with violations.

## 12. Security Considerations

The new row is always attached to the authenticated user.

## 13. Acceptance Criteria

GIVEN an authenticated user and a valid address with pin "560001"
WHEN POST /api/v1/addresses is called
THEN a 201 response with the stored address is returned

GIVEN a pin of "12345"
WHEN POST /api/v1/addresses is called
THEN a 400 response mentioning "Pin must be 6 digits" is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-003

## 16. Traceability

- Specification ID: SPEC-PROFILE-002
- Requirement IDs: FR-PROFILE-002.1, FR-PROFILE-002.2, FR-PROFILE-002.3, BR-PROFILE-002.1
- Backend source files: `backend/src/main/java/com/bookworm/member/controller/AddressController.java`; `backend/src/main/java/com/bookworm/member/service/AddressService.java`; `backend/src/main/java/com/bookworm/member/entity/Address.java`; `backend/src/main/java/com/bookworm/member/repository/AddressRepository.java`; `backend/src/main/java/com/bookworm/member/dto/AddressRequest.java`; `backend/src/main/java/com/bookworm/member/dto/AddressResponse.java`
- Frontend source files: `frontend/src/features/cart/CartPage.tsx`; `frontend/src/api/index.ts`
- API endpoints: `POST /api/v1/addresses` → `AddressController#createAddress`
- Entities and tables: `Address` → `addresses` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The frontend offers create-only; there is no address-management page.
