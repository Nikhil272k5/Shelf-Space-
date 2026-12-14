# TASK-INFRA-003: Nginx Static Hosting and API Proxy — Documentation

## 1. Task Information

- Task ID: TASK-INFRA-003
- Related Specification: SPEC-INFRA-003
- Domain: INFRA
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-INFRA-003 (Nginx Static Hosting and API Proxy). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Serves the built single-page application and proxies API calls in the container deployment.

Implementation files and their responsibilities:

- `frontend/nginx.conf` — Server block.

## 4. Requirements Covered

- FR-INFRA-003.1
- FR-INFRA-003.2
- FR-INFRA-003.3
- BR-INFRA-003.1
- BR-INFRA-003.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `frontend/nginx.conf`

### Newly created documentation files
- `.sdd/specs/19-infrastructure-and-deployment/SPEC-INFRA-003-nginx-reverse-proxy.md`
- `.sdd/tasks/TASK-INFRA-003-nginx-reverse-proxy-documentation.md`

## 6. Execution Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. Acceptance Criteria

- SPEC-INFRA-003 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-INFRA-003 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-INFRA-003 matches the code.
2. Compare the endpoints in SPEC-INFRA-003 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-INFRA-003 (`.sdd/specs/19-infrastructure-and-deployment/SPEC-INFRA-003-nginx-reverse-proxy.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
