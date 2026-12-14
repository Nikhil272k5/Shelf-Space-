# TASK-AUTH-001: User Registration — Documentation

## 1. Task Information

- Task ID: TASK-AUTH-001
- Related Specification: SPEC-AUTH-001
- Domain: AUTH
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-AUTH-001 (User Registration). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Allows a visitor to create a CUSTOMER account and immediately receive an access/refresh token pair so the visitor is signed in after registration.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/member/controller/AuthController.java` — Maps `POST /register`, returns 201.
- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — `register` creates the user and issues tokens.
- `backend/src/main/java/com/bookworm/member/dto/RegisterRequest.java` — Request record with validation annotations.
- `backend/src/main/java/com/bookworm/member/dto/TokenResponse.java` — Response record.
- `backend/src/main/java/com/bookworm/member/entity/User.java` — JPA entity for `users`.
- `backend/src/main/java/com/bookworm/member/repository/UserRepository.java` — `existsByEmail`, `findByEmail`.
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — permitAll for `/api/v1/auth/**`; `BCryptPasswordEncoder(12)` bean.

## 4. Requirements Covered

- FR-AUTH-001.1
- FR-AUTH-001.2
- FR-AUTH-001.3
- FR-AUTH-001.4
- FR-AUTH-001.5
- BR-AUTH-001.1
- BR-AUTH-001.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/member/controller/AuthController.java`
- `backend/src/main/java/com/bookworm/member/service/AuthService.java`
- `backend/src/main/java/com/bookworm/member/dto/RegisterRequest.java`
- `backend/src/main/java/com/bookworm/member/dto/TokenResponse.java`
- `backend/src/main/java/com/bookworm/member/entity/User.java`
- `backend/src/main/java/com/bookworm/member/repository/UserRepository.java`
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java`
- `frontend/src/features/auth/LoginPage.tsx`
- `frontend/src/context/AuthContext.tsx`
- `frontend/src/api/index.ts`
- `frontend/src/api/endpoints.ts`

### Newly created documentation files
- `.sdd/specs/01-user-authentication/SPEC-AUTH-001-user-registration.md`
- `.sdd/tasks/TASK-AUTH-001-user-registration-documentation.md`

## 6. Execution Workflow

1. User opens the Login page and switches to the register mode (`LoginPage`).
2. User submits first name, last name, email and password.
3. Frontend calls `authApi.register` which posts to `/auth/register`.
4. Backend validates the request body (`@Valid RegisterRequest`).
5. `AuthService.register` checks email uniqueness.
6. A `User` is created with role CUSTOMER and a BCrypt-hashed password and saved.
7. `issueTokenPair` creates the access JWT and a stored refresh token.
8. Frontend stores tokens and loads the profile (`AuthContext.register`).

## 7. Acceptance Criteria

- SPEC-AUTH-001 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-AUTH-001 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-AUTH-001 matches the code.
2. Compare the endpoints in SPEC-AUTH-001 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-AUTH-001 (`.sdd/specs/01-user-authentication/SPEC-AUTH-001-user-registration.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
