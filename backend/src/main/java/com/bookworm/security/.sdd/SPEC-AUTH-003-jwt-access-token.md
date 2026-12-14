# SPEC-AUTH-003: JWT Access Token

## 1. Specification Metadata

- Specification ID: SPEC-AUTH-003
- Feature Name: JWT Access Token
- Domain: AUTH
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-AUTH-004, SPEC-SEC-001
- Related Tasks: TASK-AUTH-003

## 2. Purpose

Issues and validates short-lived HMAC-signed JWT access tokens that identify the caller on every protected request.

## 3. Scope

### In Scope
- Token issuance, signing, parsing and validation.
- Servlet filter that populates the Spring `SecurityContext`.

### Out of Scope
- Refresh tokens (SPEC-AUTH-004).
- URL authorization rules (SPEC-SEC-001).

## 4. Functional Requirements

- **FR-AUTH-003.1** — The system shall issue an access JWT with subject = user email, a `role` claim, `iat` and `exp`.
- **FR-AUTH-003.2** — The system shall sign tokens with an HMAC key derived from `bookworm.jwt.secret`.
- **FR-AUTH-003.3** — The system shall set the access-token lifetime from `bookworm.jwt.access-ttl-minutes` (default 15).
- **FR-AUTH-003.4** — `JwtAuthenticationFilter` shall read `Authorization: Bearer <token>`, validate the token and load the user via `BookwormUserDetailsService`.
- **FR-AUTH-003.5** — If the header is missing, not Bearer, or the token is invalid, the filter shall continue the chain without authentication.

## 5. Business Rules

- **BR-AUTH-003.1** — `expiresIn` in `TokenResponse` is the constant `15 * 60` regardless of the configured TTL.

## 6. User Workflow

1. A client sends a request with `Authorization: Bearer <jwt>`.
2. `JwtAuthenticationFilter` extracts and validates the token.
3. The user is loaded by email and an authentication is placed in the `SecurityContext`.
4. Downstream controllers receive the principal through `@AuthenticationPrincipal`.

## 7. API Specification

Not applicable — cross-cutting; the token is returned by the endpoints of SPEC-AUTH-001, SPEC-AUTH-002 and SPEC-AUTH-004.

## 8. Data Model

No token persistence for access tokens. The authority is derived from the database role at request time (`ROLE_<role>`).

## 9. Frontend Integration

`apiClient` request interceptor adds `Authorization: Bearer` from localStorage key `bw_access_token`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/security/JwtTokenProvider.java` — `issueAccessToken`, `parseToken`, `isValid`, `extractEmail`.
- `backend/src/main/java/com/bookworm/security/JwtAuthenticationFilter.java` — `OncePerRequestFilter` that authenticates requests.
- `backend/src/main/java/com/bookworm/security/BookwormUserDetailsService.java` — Loads `UserDetails` by email.
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — Registers the filter before `UsernamePasswordAuthenticationFilter`.
- `backend/src/main/resources/application.yml` — `bookworm.jwt.*` properties.

## 11. Error Handling

An invalid or expired token is ignored by the filter; the request then proceeds as anonymous and is rejected by authorization rules on protected routes. A valid token whose user no longer exists would raise `UsernameNotFoundException` inside the filter `[NOT VERIFIED IN SOURCE CODE: resulting HTTP status]`.

## 12. Security Considerations

Symmetric HMAC signing; secret from configuration. The role claim is written to the token but authorities are loaded from the database, not from the claim.

## 13. Acceptance Criteria

GIVEN a valid, unexpired access token for an existing user
WHEN a protected endpoint such as GET /api/v1/auth/me is called with the Bearer header
THEN the request is authenticated as that user

GIVEN a tampered or expired token
WHEN a protected endpoint is called
THEN the request is treated as unauthenticated

## 14. Existing Test Coverage

- None verified. No unit test covers `JwtTokenProvider` or `JwtAuthenticationFilter`.

## 15. Dependencies

- SPEC-FOUND-002
- SPEC-SEC-001

## 16. Traceability

- Specification ID: SPEC-AUTH-003
- Requirement IDs: FR-AUTH-003.1, FR-AUTH-003.2, FR-AUTH-003.3, FR-AUTH-003.4, FR-AUTH-003.5, BR-AUTH-003.1
- Backend source files: `backend/src/main/java/com/bookworm/security/JwtTokenProvider.java`; `backend/src/main/java/com/bookworm/security/JwtAuthenticationFilter.java`; `backend/src/main/java/com/bookworm/security/BookwormUserDetailsService.java`; `backend/src/main/java/com/bookworm/config/SecurityConfig.java`; `backend/src/main/resources/application.yml`
- Frontend source files: `frontend/src/api/client.ts`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No token revocation list for access tokens (they expire naturally).
- `expiresIn` is hard-coded and may diverge from `JWT_ACCESS_TTL_MINUTES`.
