# SPEC-AUTH-005: User Logout

## 1. Specification Metadata

- Specification ID: SPEC-AUTH-005
- Feature Name: User Logout
- Domain: AUTH
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-AUTH-004, SPEC-AUTH-008
- Related Tasks: TASK-AUTH-005

## 2. Purpose

Revokes the presented refresh token and clears the client session.

## 3. Scope

### In Scope
- Server-side refresh-token revocation.
- Client-side token and profile removal.

### Out of Scope
- Access-token invalidation (not implemented; tokens expire).

## 4. Functional Requirements

- **FR-AUTH-005.1** — The system shall expose `POST /api/v1/auth/logout` accepting `refreshToken` and returning 204.
- **FR-AUTH-005.2** — If the token hash matches a stored row the system shall set `revoked = true`; if not found the system shall do nothing and still return 204.
- **FR-AUTH-005.3** — The frontend shall remove `bw_access_token`, `bw_refresh_token` and `bw_user` from localStorage and clear the user state even if the API call fails.

## 5. Business Rules

- **BR-AUTH-005.1** — Logout is idempotent and silent for unknown tokens.

## 6. User Workflow

1. User clicks logout in the header.
2. `AuthContext.logout` posts the stored refresh token.
3. Backend revokes the matching row if present.
4. Frontend clears localStorage and sets `user` to null.

## 7. API Specification

### POST `/api/v1/auth/logout`
- Controller method: `AuthController.logout`
- Authentication: None (permitAll)
- Request headers: None specific
- Request: `RefreshRequest{refreshToken}`
- Response: Empty body
- Status codes: 204 success; 400 blank token
- Validation: `refreshToken`: `@NotBlank`

## 8. Data Model

Updates `refresh_tokens.revoked`.

## 9. Frontend Integration

`AuthContext.logout` is invoked from `Header`; errors from the API call are ignored.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/member/controller/AuthController.java` — Maps `POST /logout` with `@ResponseStatus(NO_CONTENT)`.
- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — `logout`.
- `backend/src/main/java/com/bookworm/member/repository/RefreshTokenRepository.java` — `findByTokenHash`.

## 11. Error Handling

Blank token → 400. Unknown token → still 204. If the client has no refresh token, `authApi.logout(undefined)` is still invoked `[NOT VERIFIED IN SOURCE CODE: request body in that case]`.

## 12. Security Considerations

Only the refresh token is revoked; a previously issued access token stays valid until it expires.

## 13. Acceptance Criteria

GIVEN a user holding a valid refresh token
WHEN POST /api/v1/auth/logout is called with it
THEN a 204 is returned and the token row is revoked

GIVEN an unknown refresh token
WHEN POST /api/v1/auth/logout is called
THEN a 204 is returned and nothing changes

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-004

## 16. Traceability

- Specification ID: SPEC-AUTH-005
- Requirement IDs: FR-AUTH-005.1, FR-AUTH-005.2, FR-AUTH-005.3, BR-AUTH-005.1
- Backend source files: `backend/src/main/java/com/bookworm/member/controller/AuthController.java`; `backend/src/main/java/com/bookworm/member/service/AuthService.java`; `backend/src/main/java/com/bookworm/member/repository/RefreshTokenRepository.java`
- Frontend source files: `frontend/src/context/AuthContext.tsx`; `frontend/src/components/Header.tsx`; `frontend/src/api/index.ts`
- API endpoints: `POST /api/v1/auth/logout` → `AuthController#logout`
- Entities and tables: `RefreshToken` → `refresh_tokens` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The endpoint is public: possession of the refresh token is the only credential.
