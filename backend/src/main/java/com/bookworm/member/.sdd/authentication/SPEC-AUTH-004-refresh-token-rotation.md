# SPEC-AUTH-004: Refresh Token Rotation

## 1. Specification Metadata

- Specification ID: SPEC-AUTH-004
- Feature Name: Refresh Token Rotation
- Domain: AUTH
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-AUTH-003, SPEC-AUTH-005, SPEC-UI-007
- Related Tasks: TASK-AUTH-004

## 2. Purpose

Lets a client exchange a valid refresh token for a new access/refresh token pair; each refresh token is single-use.

## 3. Scope

### In Scope
- Refresh token generation and storage as SHA-256 hash.
- Rotation (revoke old, issue new).
- Rejection of revoked, expired or unknown tokens.

### Out of Scope
- Frontend retry-on-401 logic (SPEC-UI-007).

## 4. Functional Requirements

- **FR-AUTH-004.1** — The system shall generate a refresh token as 32 random bytes encoded as URL-safe Base64 without padding.
- **FR-AUTH-004.2** — The system shall store only the SHA-256 hex hash of the refresh token with `expires_at` = now + `bookworm.jwt.refresh-ttl-days` (default 7).
- **FR-AUTH-004.3** — The system shall expose `POST /api/v1/auth/refresh` accepting `refreshToken`.
- **FR-AUTH-004.4** — The system shall reject unknown, revoked or expired refresh tokens with a 422 business-rule error.
- **FR-AUTH-004.5** — On success the system shall mark the presented token revoked and return a new token pair.

## 5. Business Rules

- **BR-AUTH-004.1** — Refresh tokens are single-use: the presented token is revoked on every successful refresh.
- **BR-AUTH-004.2** — `RefreshTokenRepository.revokeAllForUser` is declared but not called by `AuthService` (verified by search of `backend/src/main/java`).

## 6. User Workflow

1. Access token expires; a protected call returns 401.
2. The axios response interceptor posts the stored refresh token to `/auth/refresh`.
3. `AuthService.refresh` hashes the token and loads the row.
4. Revoked or expired rows are rejected.
5. The old row is revoked and a new pair is issued.
6. The interceptor stores the new tokens and retries the original request.

## 7. API Specification

### POST `/api/v1/auth/refresh`
- Controller method: `AuthController.refresh`
- Authentication: None (permitAll)
- Request headers: None specific
- Request: `RefreshRequest{refreshToken}`
- Response: `TokenResponse`
- Status codes: 200 success; 400 blank token; 422 token not found/revoked/expired
- Validation: `refreshToken`: `@NotBlank`

## 8. Data Model

Entity `RefreshToken` → table `refresh_tokens` (`token_hash` unique VARCHAR(64), `expires_at`, `revoked`, FK `user_id` ON DELETE CASCADE).

## 9. Frontend Integration

Interceptor in `apiClient` implements a single in-flight refresh with a queue for concurrent 401s; on refresh failure it clears storage and dispatches the `auth:logout` window event.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/member/controller/AuthController.java` — Maps `POST /refresh`.
- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — `refresh`, `issueTokenPair`, `generateSecureToken`, `sha256`.
- `backend/src/main/java/com/bookworm/member/entity/RefreshToken.java` — JPA entity.
- `backend/src/main/java/com/bookworm/member/repository/RefreshTokenRepository.java` — `findByTokenHash`; `revokeAllForUser` (unused).
- `backend/src/main/java/com/bookworm/member/dto/RefreshRequest.java` — Request record.

## 11. Error Handling

Unknown token → 422 "Refresh token not found or revoked". Revoked → 422 "Refresh token has been revoked". Expired → 422 "Refresh token has expired".

## 12. Security Considerations

Raw tokens are never stored; only SHA-256 hashes. Rotation limits replay of a stolen token to a single use. Reuse of an already-rotated token does not revoke the user's other tokens.

## 13. Acceptance Criteria

GIVEN a valid unrevoked refresh token
WHEN POST /api/v1/auth/refresh is called
THEN a new pair is returned and the old token row is marked revoked

GIVEN a refresh token that was already used
WHEN POST /api/v1/auth/refresh is called again with it
THEN a 422 response "Refresh token has been revoked" is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-003
- SPEC-FOUND-003

## 16. Traceability

- Specification ID: SPEC-AUTH-004
- Requirement IDs: FR-AUTH-004.1, FR-AUTH-004.2, FR-AUTH-004.3, FR-AUTH-004.4, FR-AUTH-004.5, BR-AUTH-004.1, BR-AUTH-004.2
- Backend source files: `backend/src/main/java/com/bookworm/member/controller/AuthController.java`; `backend/src/main/java/com/bookworm/member/service/AuthService.java`; `backend/src/main/java/com/bookworm/member/entity/RefreshToken.java`; `backend/src/main/java/com/bookworm/member/repository/RefreshTokenRepository.java`; `backend/src/main/java/com/bookworm/member/dto/RefreshRequest.java`
- Frontend source files: `frontend/src/api/client.ts`; `frontend/src/context/AuthContext.tsx`
- API endpoints: `POST /api/v1/auth/refresh` → `AuthController#refresh`
- Entities and tables: `RefreshToken` → `refresh_tokens` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Refresh failures return 422 rather than 401; the frontend interceptor excludes `/auth/login` and `/auth/refresh` URLs from retry.
- Expired refresh-token rows are never purged (no scheduled cleanup found).
