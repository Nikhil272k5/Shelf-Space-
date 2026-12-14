# TASK-AUTH-005: User Logout — Documentation

## 1. Task Information

- Task ID: TASK-AUTH-005
- Related Specification: SPEC-AUTH-005
- Domain: AUTH
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-AUTH-005 (User Logout). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Revokes the presented refresh token and clears the client session.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/member/controller/AuthController.java` — Maps `POST /logout` with `@ResponseStatus(NO_CONTENT)`.
- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — `logout`.
- `backend/src/main/java/com/bookworm/member/repository/RefreshTokenRepository.java` — `findByTokenHash`.

## 4. Requirements Covered

- FR-AUTH-005.1
- FR-AUTH-005.2
- FR-AUTH-005.3
- BR-AUTH-005.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/member/controller/AuthController.java`
- `backend/src/main/java/com/bookworm/member/service/AuthService.java`
- `backend/src/main/java/com/bookworm/member/repository/RefreshTokenRepository.java`
- `frontend/src/context/AuthContext.tsx`
- `frontend/src/components/Header.tsx`
- `frontend/src/api/index.ts`

### Newly created documentation files
- `.sdd/specs/01-user-authentication/SPEC-AUTH-005-user-logout.md`
- `.sdd/tasks/TASK-AUTH-005-user-logout-documentation.md`

## 6. Execution Workflow

1. User clicks logout in the header.
2. `AuthContext.logout` posts the stored refresh token.
3. Backend revokes the matching row if present.
4. Frontend clears localStorage and sets `user` to null.

## 7. Acceptance Criteria

- SPEC-AUTH-005 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-AUTH-005 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-AUTH-005 matches the code.
2. Compare the endpoints in SPEC-AUTH-005 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-AUTH-005 (`.sdd/specs/01-user-authentication/SPEC-AUTH-005-user-logout.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
