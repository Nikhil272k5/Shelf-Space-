# TASK-UI-007: API Client and Token Refresh — Documentation

## 1. Task Information

- Task ID: TASK-UI-007
- Related Specification: SPEC-UI-007
- Domain: UI
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-UI-007 (API Client and Token Refresh). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Central axios client that adds credentials and session key to requests and silently renews expired tokens.

Implementation files and their responsibilities:

- No backend source file. Implementation is in the frontend files listed in section 9.

## 4. Requirements Covered

- FR-UI-007.1
- FR-UI-007.2
- FR-UI-007.3
- FR-UI-007.4
- FR-UI-007.5
- BR-UI-007.1
- BR-UI-007.2
- BR-UI-007.3

## 5. Files Involved

### Existing source files (read-only, not modified)
- `frontend/src/api/client.ts`
- `frontend/src/api/endpoints.ts`
- `frontend/src/api/catalog.ts`
- `frontend/src/api/index.ts`
- `frontend/src/context/AuthContext.tsx`

### Newly created documentation files
- `.sdd/specs/16-frontend-experience/SPEC-UI-007-api-client-and-token-refresh.md`
- `.sdd/tasks/TASK-UI-007-api-client-and-token-refresh-documentation.md`

## 6. Execution Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. Acceptance Criteria

- SPEC-UI-007 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-UI-007 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-UI-007 matches the code.
2. Compare the endpoints in SPEC-UI-007 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-UI-007 (`.sdd/specs/16-frontend-experience/SPEC-UI-007-api-client-and-token-refresh.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
