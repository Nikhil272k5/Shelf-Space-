# TASK-SEC-001: URL Authorization Rules — Documentation

## 1. Task Information

- Task ID: TASK-SEC-001
- Related Specification: SPEC-SEC-001
- Domain: SEC
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-SEC-001 (URL Authorization Rules). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Declares which HTTP requests are public, which need authentication and which need the ADMIN role.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — URL rules, CORS, password encoder, authentication manager.
- `backend/src/main/java/com/bookworm/security/JwtAuthenticationFilter.java` — Populates the security context.

## 4. Requirements Covered

- FR-SEC-001.1
- FR-SEC-001.2
- FR-SEC-001.3
- FR-SEC-001.4
- FR-SEC-001.5
- FR-SEC-001.6
- BR-SEC-001.1
- BR-SEC-001.2
- BR-SEC-001.3
- BR-SEC-001.4
- BR-SEC-001.5

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java`
- `backend/src/main/java/com/bookworm/security/JwtAuthenticationFilter.java`

### Newly created documentation files
- `.sdd/specs/17-security-and-authorization/SPEC-SEC-001-url-authorization-rules.md`
- `.sdd/tasks/TASK-SEC-001-url-authorization-rules-documentation.md`

## 6. Execution Workflow

1. A request reaches the filter chain.
2. The JWT filter authenticates a Bearer token if present.
3. Authorization rules decide access.

## 7. Acceptance Criteria

- SPEC-SEC-001 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-SEC-001 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-SEC-001 matches the code.
2. Compare the endpoints in SPEC-SEC-001 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-SEC-001 (`.sdd/specs/17-security-and-authorization/SPEC-SEC-001-url-authorization-rules.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
