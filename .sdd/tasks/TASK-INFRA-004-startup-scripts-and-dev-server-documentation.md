# TASK-INFRA-004: Startup Scripts and Vite Dev Server — Documentation

## 1. Task Information

- Task ID: TASK-INFRA-004
- Related Specification: SPEC-INFRA-004
- Domain: INFRA
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-INFRA-004 (Startup Scripts and Vite Dev Server). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Offers one-command local start-up on Linux/macOS and Windows.

Implementation files and their responsibilities:

- `run.sh` — Bash launcher.
- `run.bat` — Windows launcher.
- `frontend/vite.config.ts` — Dev server, proxy, test and build settings.
- `frontend/scripts/generate-covers.mjs` — Generates SVG covers, portraits and backdrops.

## 4. Requirements Covered

- FR-INFRA-004.1
- FR-INFRA-004.2
- FR-INFRA-004.3
- FR-INFRA-004.4
- BR-INFRA-004.1
- BR-INFRA-004.2
- BR-INFRA-004.3

## 5. Files Involved

### Existing source files (read-only, not modified)
- `run.sh`
- `run.bat`
- `frontend/vite.config.ts`
- `frontend/scripts/generate-covers.mjs`

### Newly created documentation files
- `.sdd/specs/19-infrastructure-and-deployment/SPEC-INFRA-004-startup-scripts-and-dev-server.md`
- `.sdd/tasks/TASK-INFRA-004-startup-scripts-and-dev-server-documentation.md`

## 6. Execution Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. Acceptance Criteria

- SPEC-INFRA-004 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-INFRA-004 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-INFRA-004 matches the code.
2. Compare the endpoints in SPEC-INFRA-004 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-INFRA-004 (`.sdd/specs/19-infrastructure-and-deployment/SPEC-INFRA-004-startup-scripts-and-dev-server.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Partially Implemented.
