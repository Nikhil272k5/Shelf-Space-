# TASK-FOUND-002: Configuration and Spring Profiles — Documentation

## 1. Task Information

- Task ID: TASK-FOUND-002
- Related Specification: SPEC-FOUND-002
- Domain: FOUND
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-FOUND-002 (Configuration and Spring Profiles). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Describes the externalised configuration of the backend: the base `application.yml` and the `h2`, `local` and `docker` profile overlays.

Implementation files and their responsibilities:

- `backend/src/main/resources/application.yml` — base settings.
- `backend/src/main/resources/application-h2.yml` — in-memory profile.
- `backend/src/main/resources/application-local.yml` — local PostgreSQL profile.
- `backend/src/main/resources/application-docker.yml` — Docker Compose profile.

## 4. Requirements Covered

- FR-FOUND-002.1
- FR-FOUND-002.2
- FR-FOUND-002.3
- FR-FOUND-002.4
- FR-FOUND-002.5
- FR-FOUND-002.6
- BR-FOUND-002.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/resources/application.yml`
- `backend/src/main/resources/application-h2.yml`
- `backend/src/main/resources/application-local.yml`
- `backend/src/main/resources/application-docker.yml`

### Newly created documentation files
- `.sdd/specs/00-project-foundation/SPEC-FOUND-002-configuration-and-profiles.md`
- `.sdd/tasks/TASK-FOUND-002-configuration-and-profiles-documentation.md`

## 6. Execution Workflow

1. Developer selects a profile with `SPRING_PROFILES_ACTIVE` (or the startup scripts select one).
2. Spring Boot loads `application.yml` then the profile overlay.
3. Environment variables override placeholders.

## 7. Acceptance Criteria

- SPEC-FOUND-002 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-FOUND-002 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-FOUND-002 matches the code.
2. Compare the endpoints in SPEC-FOUND-002 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that the tests named in SPEC-FOUND-002 section 14 exist in the referenced test files.

## 9. Dependencies

- Specification: SPEC-FOUND-002 (`.sdd/specs/00-project-foundation/SPEC-FOUND-002-configuration-and-profiles.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
