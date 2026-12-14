# TASK-AUTH-006: Current User Profile — Documentation

## 1. Task Information

- Task ID: TASK-AUTH-006
- Related Specification: SPEC-AUTH-006
- Domain: AUTH
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-AUTH-006 (Current User Profile). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Returns the authenticated user's identity, role and gift-point balance for UI display.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/member/controller/AuthController.java` — Maps `GET /me`.
- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — `currentUserProfile`, `toProfile`.
- `backend/src/main/java/com/bookworm/member/dto/UserProfileResponse.java` — Response record.

## 4. Requirements Covered

- FR-AUTH-006.1
- FR-AUTH-006.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/member/controller/AuthController.java`
- `backend/src/main/java/com/bookworm/member/service/AuthService.java`
- `backend/src/main/java/com/bookworm/member/dto/UserProfileResponse.java`
- `frontend/src/context/AuthContext.tsx`
- `frontend/src/components/Header.tsx`
- `frontend/src/types/index.ts`

### Newly created documentation files
- `.sdd/specs/01-user-authentication/SPEC-AUTH-006-current-user-profile.md`
- `.sdd/tasks/TASK-AUTH-006-current-user-profile-documentation.md`

## 6. Execution Workflow

1. App starts or user logs in.
2. `AuthContext.fetchProfile` calls `authApi.getProfile` when an access token exists.
3. Backend resolves the user by principal email.
4. Frontend stores the profile in state and `bw_user`.
5. Header displays the user and gift points.

## 7. Acceptance Criteria

- SPEC-AUTH-006 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-AUTH-006 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-AUTH-006 matches the code.
2. Compare the endpoints in SPEC-AUTH-006 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-AUTH-006 (`.sdd/specs/01-user-authentication/SPEC-AUTH-006-current-user-profile.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
