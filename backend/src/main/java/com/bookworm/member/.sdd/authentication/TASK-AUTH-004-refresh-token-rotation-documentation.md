# TASK-AUTH-004: Refresh Token Rotation — Documentation

## 1. Task Information

- Task ID: TASK-AUTH-004
- Related Specification: SPEC-AUTH-004
- Domain: AUTH
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-AUTH-004 (Refresh Token Rotation). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Lets a client exchange a valid refresh token for a new access/refresh token pair; each refresh token is single-use.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/member/controller/AuthController.java` — Maps `POST /refresh`.
- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — `refresh`, `issueTokenPair`, `generateSecureToken`, `sha256`.
- `backend/src/main/java/com/bookworm/member/entity/RefreshToken.java` — JPA entity.
- `backend/src/main/java/com/bookworm/member/repository/RefreshTokenRepository.java` — `findByTokenHash`; `revokeAllForUser` (unused).
- `backend/src/main/java/com/bookworm/member/dto/RefreshRequest.java` — Request record.

## 4. Requirements Covered

- FR-AUTH-004.1
- FR-AUTH-004.2
- FR-AUTH-004.3
- FR-AUTH-004.4
- FR-AUTH-004.5
- BR-AUTH-004.1
- BR-AUTH-004.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/member/controller/AuthController.java`
- `backend/src/main/java/com/bookworm/member/service/AuthService.java`
- `backend/src/main/java/com/bookworm/member/entity/RefreshToken.java`
- `backend/src/main/java/com/bookworm/member/repository/RefreshTokenRepository.java`
- `backend/src/main/java/com/bookworm/member/dto/RefreshRequest.java`
- `frontend/src/api/client.ts`
- `frontend/src/context/AuthContext.tsx`

### Newly created documentation files
- `.sdd/specs/01-user-authentication/SPEC-AUTH-004-refresh-token-rotation.md`
- `.sdd/tasks/TASK-AUTH-004-refresh-token-rotation-documentation.md`

## 6. Execution Workflow

1. Access token expires; a protected call returns 401.
2. The axios response interceptor posts the stored refresh token to `/auth/refresh`.
3. `AuthService.refresh` hashes the token and loads the row.
4. Revoked or expired rows are rejected.
5. The old row is revoked and a new pair is issued.
6. The interceptor stores the new tokens and retries the original request.

## 7. Acceptance Criteria

- SPEC-AUTH-004 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-AUTH-004 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-AUTH-004 matches the code.
2. Compare the endpoints in SPEC-AUTH-004 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-AUTH-004 (`.sdd/specs/01-user-authentication/SPEC-AUTH-004-refresh-token-rotation.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
