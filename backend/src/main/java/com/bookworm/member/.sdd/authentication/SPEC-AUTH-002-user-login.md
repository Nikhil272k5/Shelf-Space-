# SPEC-AUTH-002: User Login

## 1. Specification Metadata

- Specification ID: SPEC-AUTH-002
- Feature Name: User Login
- Domain: AUTH
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-AUTH-003, SPEC-AUTH-004, SPEC-AUTH-008, SPEC-CART-006
- Related Tasks: TASK-AUTH-002

## 2. Purpose

Authenticates an existing user with email and password and returns a fresh token pair.

## 3. Scope

### In Scope
- Credential verification through Spring `AuthenticationManager`.
- Token pair issuance.

### Out of Scope
- Cart merge after login (SPEC-CART-006).
- Token refresh (SPEC-AUTH-004).

## 4. Functional Requirements

- **FR-AUTH-002.1** — The system shall expose `POST /api/v1/auth/login` accepting `email` and `password`.
- **FR-AUTH-002.2** — The system shall authenticate credentials through `AuthenticationManager` using `BookwormUserDetailsService` and the BCrypt encoder.
- **FR-AUTH-002.3** — The system shall return a 200 `TokenResponse` on success.
- **FR-AUTH-002.4** — The system shall return 401 with detail "Invalid email or password" for bad credentials.
- **FR-AUTH-002.5** — The system shall treat users with `is_active = false` as disabled when loading user details (`enabled` flag).

## 5. Business Rules

- **BR-AUTH-002.1** — The email used to look up the user after authentication is the submitted email without lower-casing; stored emails are lower-case `[NOT VERIFIED IN SOURCE CODE: behaviour with mixed-case input depends on database collation]`.

## 6. User Workflow

1. User enters email and password on the Login page (or uses a demo-login button).
2. Frontend calls `authApi.login`.
3. Backend validates the body.
4. `AuthService.login` calls `authManager.authenticate`.
5. On success the user is loaded and `issueTokenPair` returns tokens.
6. Frontend stores tokens, fetches `/auth/me`, stores the profile and merges any guest cart (SPEC-CART-006).

## 7. API Specification

### POST `/api/v1/auth/login`
- Controller method: `AuthController.login`
- Authentication: None (permitAll)
- Request headers: `Content-Type: application/json`
- Request: `LoginRequest{email, password}`
- Response: `TokenResponse`
- Status codes: 200 success; 400 validation; 401 bad credentials
- Validation: `email`: `@NotBlank @Email`; `password`: `@NotBlank`

## 8. Data Model

Reads `users` (email, password_hash, role, is_active). Creates a `refresh_tokens` row.

## 9. Frontend Integration

`LoginPage` login form and demo-login buttons; `AuthContext.login`; `CartContext` merges the guest cart after authentication; the page reads `error.response.data.detail` for error text.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/member/controller/AuthController.java` — Maps `POST /login`.
- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — `login` authenticates and issues tokens.
- `backend/src/main/java/com/bookworm/security/BookwormUserDetailsService.java` — Loads `UserDetails` with authority `ROLE_<role>` and enabled flag from `is_active`.
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — Exposes `AuthenticationManager` and the password encoder.
- `backend/src/main/java/com/bookworm/member/dto/LoginRequest.java` — Request record.

## 11. Error Handling

Bad credentials → 401 (`BadCredentialsException` mapped by `GlobalExceptionHandler`). Validation → 400.

## 12. Security Considerations

Credentials are verified with BCrypt. The same generic message is returned for unknown email and wrong password.

## 13. Acceptance Criteria

GIVEN a registered user with a correct password
WHEN POST /api/v1/auth/login is called
THEN a 200 response containing accessToken, refreshToken and expiresIn is returned

GIVEN a registered user and a wrong password
WHEN POST /api/v1/auth/login is called
THEN a 401 response with detail "Invalid email or password" is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-003
- SPEC-AUTH-004
- SPEC-AUTH-007
- SPEC-FOUND-003

## 16. Traceability

- Specification ID: SPEC-AUTH-002
- Requirement IDs: FR-AUTH-002.1, FR-AUTH-002.2, FR-AUTH-002.3, FR-AUTH-002.4, FR-AUTH-002.5, BR-AUTH-002.1
- Backend source files: `backend/src/main/java/com/bookworm/member/controller/AuthController.java`; `backend/src/main/java/com/bookworm/member/service/AuthService.java`; `backend/src/main/java/com/bookworm/security/BookwormUserDetailsService.java`; `backend/src/main/java/com/bookworm/config/SecurityConfig.java`; `backend/src/main/java/com/bookworm/member/dto/LoginRequest.java`
- Frontend source files: `frontend/src/features/auth/LoginPage.tsx`; `frontend/src/context/AuthContext.tsx`; `frontend/src/context/CartContext.tsx`; `frontend/src/api/index.ts`
- API endpoints: `POST /api/v1/auth/login` → `AuthController#login`
- Entities and tables: `User` → `users` (V1__schema.sql); `RefreshToken` → `refresh_tokens` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No login throttling or account lockout in source code.
- A disabled account (`is_active=false`) surfaces as an authentication failure whose HTTP mapping other than BadCredentials is `[NOT VERIFIED IN SOURCE CODE]`.
