# TASK-AUTH-002: User Login — Documentation

## 1. Task Information

- Task ID: TASK-AUTH-002
- Related Specification: SPEC-AUTH-002
- Domain: AUTH
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-AUTH-002 (User Login). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Authenticates an existing user with email and password and returns a fresh token pair.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/member/controller/AuthController.java` — Maps `POST /login`.
- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — `login` authenticates and issues tokens.
- `backend/src/main/java/com/bookworm/security/BookwormUserDetailsService.java` — Loads `UserDetails` with authority `ROLE_<role>` and enabled flag from `is_active`.
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — Exposes `AuthenticationManager` and the password encoder.
- `backend/src/main/java/com/bookworm/member/dto/LoginRequest.java` — Request record.

## 4. Requirements Covered

- FR-AUTH-002.1
- FR-AUTH-002.2
- FR-AUTH-002.3
- FR-AUTH-002.4
- FR-AUTH-002.5
- BR-AUTH-002.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/member/controller/AuthController.java`
- `backend/src/main/java/com/bookworm/member/service/AuthService.java`
- `backend/src/main/java/com/bookworm/security/BookwormUserDetailsService.java`
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java`
- `backend/src/main/java/com/bookworm/member/dto/LoginRequest.java`
- `frontend/src/features/auth/LoginPage.tsx`
- `frontend/src/context/AuthContext.tsx`
- `frontend/src/context/CartContext.tsx`
- `frontend/src/api/index.ts`

### Newly created documentation files
- `.sdd/specs/01-user-authentication/SPEC-AUTH-002-user-login.md`
- `.sdd/tasks/TASK-AUTH-002-user-login-documentation.md`

## 6. Execution Workflow

1. User enters email and password on the Login page (or uses a demo-login button).
2. Frontend calls `authApi.login`.
3. Backend validates the body.
4. `AuthService.login` calls `authManager.authenticate`.
5. On success the user is loaded and `issueTokenPair` returns tokens.
6. Frontend stores tokens, fetches `/auth/me`, stores the profile and merges any guest cart (SPEC-CART-006).

## 7. Acceptance Criteria

- SPEC-AUTH-002 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-AUTH-002 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-AUTH-002 matches the code.
2. Compare the endpoints in SPEC-AUTH-002 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-AUTH-002 (`.sdd/specs/01-user-authentication/SPEC-AUTH-002-user-login.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
