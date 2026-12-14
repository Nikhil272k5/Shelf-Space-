# TASK-AUTH-003: JWT Access Token — Documentation

## 1. Task Information

- Task ID: TASK-AUTH-003
- Related Specification: SPEC-AUTH-003
- Domain: AUTH
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-AUTH-003 (JWT Access Token). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Issues and validates short-lived HMAC-signed JWT access tokens that identify the caller on every protected request.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/security/JwtTokenProvider.java` — `issueAccessToken`, `parseToken`, `isValid`, `extractEmail`.
- `backend/src/main/java/com/bookworm/security/JwtAuthenticationFilter.java` — `OncePerRequestFilter` that authenticates requests.
- `backend/src/main/java/com/bookworm/security/BookwormUserDetailsService.java` — Loads `UserDetails` by email.
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — Registers the filter before `UsernamePasswordAuthenticationFilter`.
- `backend/src/main/resources/application.yml` — `bookworm.jwt.*` properties.

## 4. Requirements Covered

- FR-AUTH-003.1
- FR-AUTH-003.2
- FR-AUTH-003.3
- FR-AUTH-003.4
- FR-AUTH-003.5
- BR-AUTH-003.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/security/JwtTokenProvider.java`
- `backend/src/main/java/com/bookworm/security/JwtAuthenticationFilter.java`
- `backend/src/main/java/com/bookworm/security/BookwormUserDetailsService.java`
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java`
- `backend/src/main/resources/application.yml`
- `frontend/src/api/client.ts`

### Newly created documentation files
- `.sdd/specs/01-user-authentication/SPEC-AUTH-003-jwt-access-token.md`
- `.sdd/tasks/TASK-AUTH-003-jwt-access-token-documentation.md`

## 6. Execution Workflow

1. A client sends a request with `Authorization: Bearer <jwt>`.
2. `JwtAuthenticationFilter` extracts and validates the token.
3. The user is loaded by email and an authentication is placed in the `SecurityContext`.
4. Downstream controllers receive the principal through `@AuthenticationPrincipal`.

## 7. Acceptance Criteria

- SPEC-AUTH-003 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-AUTH-003 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-AUTH-003 matches the code.
2. Compare the endpoints in SPEC-AUTH-003 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-AUTH-003 (`.sdd/specs/01-user-authentication/SPEC-AUTH-003-jwt-access-token.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
