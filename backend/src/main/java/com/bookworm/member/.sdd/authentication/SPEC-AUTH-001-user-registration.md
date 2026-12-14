# SPEC-AUTH-001: User Registration

## 1. Specification Metadata

- Specification ID: SPEC-AUTH-001
- Feature Name: User Registration
- Domain: AUTH
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-AUTH-003, SPEC-AUTH-007, SPEC-AUTH-008
- Related Tasks: TASK-AUTH-001

## 2. Purpose

Allows a visitor to create a CUSTOMER account and immediately receive an access/refresh token pair so the visitor is signed in after registration.

## 3. Scope

### In Scope
- Account creation with first name, last name, email and password.
- Email uniqueness check.
- Token issuance after registration.

### Out of Scope
- Password hashing details (SPEC-AUTH-007).
- Token structure (SPEC-AUTH-003, SPEC-AUTH-004).
- Frontend session handling (SPEC-AUTH-008).

## 4. Functional Requirements

- **FR-AUTH-001.1** — The system shall expose `POST /api/v1/auth/register` that accepts `firstName`, `lastName`, `email` and `password`.
- **FR-AUTH-001.2** — The system shall reject a registration whose email already exists (`UserRepository.existsByEmail`) with a 409 conflict.
- **FR-AUTH-001.3** — The system shall store the email in lower case and always assign the role CUSTOMER.
- **FR-AUTH-001.4** — The system shall persist the BCrypt hash of the password and never the plain password.
- **FR-AUTH-001.5** — The system shall respond with HTTP 201 and a `TokenResponse` (`accessToken`, `refreshToken`, `expiresIn`).

## 5. Business Rules

- **BR-AUTH-001.1** — Email uniqueness is checked with the email exactly as submitted, then the email is stored lower-cased; a differently-cased duplicate is therefore guarded only by the database unique constraint `users_email_uk` `[NOT VERIFIED IN SOURCE CODE: runtime behaviour for case-variant duplicates]`.
- **BR-AUTH-001.2** — Self-registration cannot create an ADMIN user (role fixed to CUSTOMER in `AuthService.register`).

## 6. User Workflow

1. User opens the Login page and switches to the register mode (`LoginPage`).
2. User submits first name, last name, email and password.
3. Frontend calls `authApi.register` which posts to `/auth/register`.
4. Backend validates the request body (`@Valid RegisterRequest`).
5. `AuthService.register` checks email uniqueness.
6. A `User` is created with role CUSTOMER and a BCrypt-hashed password and saved.
7. `issueTokenPair` creates the access JWT and a stored refresh token.
8. Frontend stores tokens and loads the profile (`AuthContext.register`).

## 7. API Specification

### POST `/api/v1/auth/register`
- Controller method: `AuthController.register`
- Authentication: None (`/api/v1/auth/**` is permitAll)
- Request headers: `Content-Type: application/json`
- Request: `RegisterRequest{firstName, lastName, email, password}`
- Response: `TokenResponse{accessToken, refreshToken, expiresIn}`
- Status codes: 201 created; 400 validation failure; 409 email already registered
- Validation: `firstName`/`lastName`: `@NotBlank`, size 1-100; `email`: `@NotBlank @Email`; `password`: `@NotBlank`, size 8-72

## 8. Data Model

Entity `User` → table `users` (unique `email`, `password_hash` VARCHAR(72), `role` CHECK GUEST/CUSTOMER/ADMIN default CUSTOMER, `gift_points` default 0). Refresh token row created in `refresh_tokens` (SPEC-AUTH-004).

## 9. Frontend Integration

Register mode of `LoginPage` calls `useAuth().register`, which calls `authApi.register`, stores tokens in localStorage and fetches the profile.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/member/controller/AuthController.java` — Maps `POST /register`, returns 201.
- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — `register` creates the user and issues tokens.
- `backend/src/main/java/com/bookworm/member/dto/RegisterRequest.java` — Request record with validation annotations.
- `backend/src/main/java/com/bookworm/member/dto/TokenResponse.java` — Response record.
- `backend/src/main/java/com/bookworm/member/entity/User.java` — JPA entity for `users`.
- `backend/src/main/java/com/bookworm/member/repository/UserRepository.java` — `existsByEmail`, `findByEmail`.
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — permitAll for `/api/v1/auth/**`; `BCryptPasswordEncoder(12)` bean.

## 11. Error Handling

Validation failures → 400 with `violations`. Duplicate email → 409 `ConflictException("Email already registered: ...")`.

## 12. Security Considerations

Password is hashed with BCrypt (strength 12). The endpoint is public by design. The conflict message echoes the submitted email.

## 13. Acceptance Criteria

GIVEN a visitor submits a valid first name, last name, unused email and an 8+ character password
WHEN POST /api/v1/auth/register is called
THEN a user with role CUSTOMER is created and a 201 response with access and refresh tokens is returned

GIVEN an account already exists for the submitted email
WHEN POST /api/v1/auth/register is called with the same email
THEN a 409 problem response is returned and no second user is created

GIVEN a password shorter than 8 characters
WHEN POST /api/v1/auth/register is called
THEN a 400 problem response with a violations list is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-003
- SPEC-AUTH-004
- SPEC-AUTH-007
- SPEC-FOUND-003

## 16. Traceability

- Specification ID: SPEC-AUTH-001
- Requirement IDs: FR-AUTH-001.1, FR-AUTH-001.2, FR-AUTH-001.3, FR-AUTH-001.4, FR-AUTH-001.5, BR-AUTH-001.1, BR-AUTH-001.2
- Backend source files: `backend/src/main/java/com/bookworm/member/controller/AuthController.java`; `backend/src/main/java/com/bookworm/member/service/AuthService.java`; `backend/src/main/java/com/bookworm/member/dto/RegisterRequest.java`; `backend/src/main/java/com/bookworm/member/dto/TokenResponse.java`; `backend/src/main/java/com/bookworm/member/entity/User.java`; `backend/src/main/java/com/bookworm/member/repository/UserRepository.java`; `backend/src/main/java/com/bookworm/config/SecurityConfig.java`
- Frontend source files: `frontend/src/features/auth/LoginPage.tsx`; `frontend/src/context/AuthContext.tsx`; `frontend/src/api/index.ts`; `frontend/src/api/endpoints.ts`
- API endpoints: `POST /api/v1/auth/register` → `AuthController#register`
- Entities and tables: `User` → `users` (V1__schema.sql); `RefreshToken` → `refresh_tokens` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No email verification or password-strength rule beyond length 8-72.
- Registration does not capture phone number although `users.phone` exists.
