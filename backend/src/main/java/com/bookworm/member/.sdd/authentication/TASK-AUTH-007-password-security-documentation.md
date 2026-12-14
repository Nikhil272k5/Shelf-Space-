# TASK-AUTH-007: Password Security — Documentation

## 1. Task Information

- Task ID: TASK-AUTH-007
- Related Specification: SPEC-AUTH-007
- Domain: AUTH
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-AUTH-007 (Password Security). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Defines how passwords are protected at rest and checked at login.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — Declares `BCryptPasswordEncoder(12)`.
- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — Encodes the password at registration.
- `backend/src/main/java/com/bookworm/member/dto/RegisterRequest.java` — `@Size(min = 8, max = 72)`.
- `backend/src/main/java/com/bookworm/member/entity/User.java` — `passwordHash` field.

## 4. Requirements Covered

- FR-AUTH-007.1
- FR-AUTH-007.2
- FR-AUTH-007.3
- FR-AUTH-007.4
- BR-AUTH-007.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java`
- `backend/src/main/java/com/bookworm/member/service/AuthService.java`
- `backend/src/main/java/com/bookworm/member/dto/RegisterRequest.java`
- `backend/src/main/java/com/bookworm/member/entity/User.java`

### Newly created documentation files
- `.sdd/specs/01-user-authentication/SPEC-AUTH-007-password-security.md`
- `.sdd/tasks/TASK-AUTH-007-password-security-documentation.md`

## 6. Execution Workflow

1. Registration submits a password.
2. `AuthService.register` encodes it using the `PasswordEncoder` bean.
3. Login compares the submitted password with the stored hash via the authentication manager.

## 7. Acceptance Criteria

- SPEC-AUTH-007 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-AUTH-007 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-AUTH-007 matches the code.
2. Compare the endpoints in SPEC-AUTH-007 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-AUTH-007 (`.sdd/specs/01-user-authentication/SPEC-AUTH-007-password-security.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
