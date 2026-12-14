# TASK-UI-002: Protected Routes and Login Redirect — Documentation

## 1. Task Information

- Task ID: TASK-UI-002
- Related Specification: SPEC-UI-002
- Domain: UI
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-UI-002 (Protected Routes and Login Redirect). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Restricts account-specific pages to signed-in users and returns them to their target after login.

Implementation files and their responsibilities:

- No backend source file. Implementation is in the frontend files listed in section 9.

## 4. Requirements Covered

- FR-UI-002.1
- FR-UI-002.2
- FR-UI-002.3
- FR-UI-002.4
- BR-UI-002.1
- BR-UI-002.2
- BR-UI-002.3

## 5. Files Involved

### Existing source files (read-only, not modified)
- `frontend/src/components/ProtectedRoute.tsx`
- `frontend/src/features/auth/LoginPage.tsx`
- `frontend/src/context/AuthContext.tsx`

### Newly created documentation files
- `.sdd/specs/16-frontend-experience/SPEC-UI-002-protected-routes.md`
- `.sdd/tasks/TASK-UI-002-protected-routes-documentation.md`

## 6. Execution Workflow

1. Signed-out user opens a protected URL.
2. Guard redirects to login with the origin.
3. After login the user returns to the original path.

## 7. Acceptance Criteria

- SPEC-UI-002 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-UI-002 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-UI-002 matches the code.
2. Compare the endpoints in SPEC-UI-002 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-UI-002 (`.sdd/specs/16-frontend-experience/SPEC-UI-002-protected-routes.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
