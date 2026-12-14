# SPEC-PROFILE-005: User Profile Management

## 1. Specification Metadata

- Specification ID: SPEC-PROFILE-005
- Feature Name: User Profile Management
- Domain: PROFILE
- Version: 1.0
- Status: Partially Implemented
- Priority: Low
- Related Specifications: SPEC-AUTH-006, SPEC-PROFILE-001
- Related Tasks: TASK-PROFILE-005

## 2. Purpose

Records what the system offers for managing personal profile data so that gaps are explicit.

## 3. Scope

### In Scope
- Read of the profile through `GET /api/v1/auth/me`.
- Address CRUD at API level.

### Out of Scope
- Profile editing `[NOT IMPLEMENTED]`.
- Account deletion `[NOT IMPLEMENTED]`.
- Wallet/gift-point history API `[NOT IMPLEMENTED]` (the repository method `calculateBalance` exists but is not exposed).

## 4. Functional Requirements

- **FR-PROFILE-005.1** — The system shall expose the profile fields id, email, firstName, lastName, phone, role and giftPoints read-only (see SPEC-AUTH-006).
- **FR-PROFILE-005.2** — The frontend shall provide address entry only inside the checkout section of `CartPage`; there is no dedicated profile or address-management page.

## 5. Business Rules

- None identified in source code beyond the functional requirements above.

## 6. User Workflow

1. User signs in; profile is loaded (SPEC-AUTH-006).
2. User enters an address while checking out (SPEC-PROFILE-002).

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Tables `users` and `addresses`.

## 9. Frontend Integration

No profile route exists in `App.tsx`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — `currentUserProfile` is the only profile operation.
- `backend/src/main/java/com/bookworm/member/service/AddressService.java` — Address CRUD.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN the router configuration
WHEN its routes are listed
THEN no route for profile or address management exists

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-006
- SPEC-PROFILE-001

## 16. Traceability

- Specification ID: SPEC-PROFILE-005
- Requirement IDs: FR-PROFILE-005.1, FR-PROFILE-005.2
- Backend source files: `backend/src/main/java/com/bookworm/member/service/AuthService.java`; `backend/src/main/java/com/bookworm/member/service/AddressService.java`
- Frontend source files: `frontend/src/App.tsx`; `frontend/src/features/cart/CartPage.tsx`
- API endpoints: None
- Entities and tables: `User` → `users` (V1__schema.sql); `Address` → `addresses` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. Only profile read (SPEC-AUTH-006) exists. There is no endpoint or UI to edit name, phone or password, and no profile page

## 18. Constraints and Limitations

- No update-profile or change-password endpoint in `backend/src/main/java` `[NOT IMPLEMENTED]`.
