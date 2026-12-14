# SPEC-AUTH-006: Current User Profile

## 1. Specification Metadata

- Specification ID: SPEC-AUTH-006
- Feature Name: Current User Profile
- Domain: AUTH
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-AUTH-008, SPEC-PROFILE-005, SPEC-COUPON-005
- Related Tasks: TASK-AUTH-006

## 2. Purpose

Returns the authenticated user's identity, role and gift-point balance for UI display.

## 3. Scope

### In Scope
- `GET /auth/me`.

### Out of Scope
- Profile editing (no endpoint exists; see SPEC-PROFILE-005).

## 4. Functional Requirements

- **FR-AUTH-006.1** — The system shall expose `GET /api/v1/auth/me` returning `UserProfileResponse{id, email, firstName, lastName, phone, role, giftPoints}` for the authenticated principal.
- **FR-AUTH-006.2** — The system shall return 404 if the principal's user row cannot be found.

## 5. Business Rules

- None identified in source code beyond the functional requirements above.

## 6. User Workflow

1. App starts or user logs in.
2. `AuthContext.fetchProfile` calls `authApi.getProfile` when an access token exists.
3. Backend resolves the user by principal email.
4. Frontend stores the profile in state and `bw_user`.
5. Header displays the user and gift points.

## 7. API Specification

### GET `/api/v1/auth/me`
- Controller method: `AuthController.me`
- Authentication: Bearer JWT required in practice. The path is under permitAll `/api/v1/auth/**`, so an anonymous call reaches the controller with a null principal and fails with a server error `[NOT VERIFIED IN SOURCE CODE: runtime status]`
- Request headers: `Authorization: Bearer <token>`
- Request: None
- Response: `UserProfileResponse`
- Status codes: 200 success; 404 user not found; 401/500 when anonymous (see authentication note)
- Validation: None declared

## 8. Data Model

Reads `users` (including `gift_points`).

## 9. Frontend Integration

`AuthContext.fetchProfile` and `refreshProfile`; `Header` shows name and points; failure of the call clears stored session.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/member/controller/AuthController.java` — Maps `GET /me`.
- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — `currentUserProfile`, `toProfile`.
- `backend/src/main/java/com/bookworm/member/dto/UserProfileResponse.java` — Response record.

## 11. Error Handling

Unknown user → 404.

## 12. Security Considerations

Principal comes from the JWT filter. Because `/auth/**` is permitAll, authentication on this endpoint is enforced by the controller dereferencing the principal, not by the URL rule.

## 13. Acceptance Criteria

GIVEN an authenticated user
WHEN GET /api/v1/auth/me is called
THEN the profile including giftPoints and role is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-003

## 16. Traceability

- Specification ID: SPEC-AUTH-006
- Requirement IDs: FR-AUTH-006.1, FR-AUTH-006.2
- Backend source files: `backend/src/main/java/com/bookworm/member/controller/AuthController.java`; `backend/src/main/java/com/bookworm/member/service/AuthService.java`; `backend/src/main/java/com/bookworm/member/dto/UserProfileResponse.java`
- Frontend source files: `frontend/src/context/AuthContext.tsx`; `frontend/src/components/Header.tsx`; `frontend/src/types/index.ts`
- API endpoints: `GET /api/v1/auth/me` → `AuthController#me`
- Entities and tables: `User` → `users` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- `phone` is returned but there is no way to set it through the API.
