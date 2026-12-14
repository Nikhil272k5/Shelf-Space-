# TASK-SEC-004: Role-Based Access and Method Security — Documentation

## 1. Task Information

- Task ID: TASK-SEC-004
- Related Specification: SPEC-SEC-004
- Domain: SEC
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-SEC-004 (Role-Based Access and Method Security). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Restricts administrative operations to users holding the ADMIN role.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — `@EnableMethodSecurity` and URL rule.
- `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` — Class-level `@PreAuthorize`.
- `backend/src/main/java/com/bookworm/security/BookwormUserDetailsService.java` — Authorities and enabled flag.
- `backend/src/main/java/com/bookworm/security/JwtAuthenticationFilter.java` — Builds the authentication.
- `backend/src/main/java/com/bookworm/security/JwtTokenProvider.java` — Writes the `role` claim.

## 4. Requirements Covered

- FR-SEC-004.1
- FR-SEC-004.2
- FR-SEC-004.3
- FR-SEC-004.4
- BR-SEC-004.1
- BR-SEC-004.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java`
- `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java`
- `backend/src/main/java/com/bookworm/security/BookwormUserDetailsService.java`
- `backend/src/main/java/com/bookworm/security/JwtAuthenticationFilter.java`
- `backend/src/main/java/com/bookworm/security/JwtTokenProvider.java`

### Newly created documentation files
- `.sdd/specs/17-security-and-authorization/SPEC-SEC-004-role-based-method-security.md`
- `.sdd/tasks/TASK-SEC-004-role-based-method-security-documentation.md`

## 6. Execution Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. Acceptance Criteria

- SPEC-SEC-004 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-SEC-004 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-SEC-004 matches the code.
2. Compare the endpoints in SPEC-SEC-004 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-SEC-004 (`.sdd/specs/17-security-and-authorization/SPEC-SEC-004-role-based-method-security.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
