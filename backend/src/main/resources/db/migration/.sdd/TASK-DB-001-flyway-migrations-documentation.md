# TASK-DB-001: Flyway Schema Migrations — Documentation

## 1. Task Information

- Task ID: TASK-DB-001
- Related Specification: SPEC-DB-001
- Domain: DB
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-DB-001 (Flyway Schema Migrations). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Creates and versions the PostgreSQL schema and reference data on application start.

Implementation files and their responsibilities:

- `backend/src/main/resources/db/migration/V1__schema.sql` — Schema DDL.
- `backend/src/main/resources/db/migration/V2__reference_data.sql` — Reference data.
- `backend/src/main/resources/db/migration/V3__seed_data.sql` — Seed data.
- `backend/src/main/resources/application.yml` — Flyway and JPA settings.
- `backend/pom.xml` — Dependencies `flyway-core`, `flyway-database-postgresql`.

## 4. Requirements Covered

- FR-DB-001.1
- FR-DB-001.2
- FR-DB-001.3
- FR-DB-001.4
- FR-DB-001.5
- BR-DB-001.1
- BR-DB-001.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/resources/db/migration/V1__schema.sql`
- `backend/src/main/resources/db/migration/V2__reference_data.sql`
- `backend/src/main/resources/db/migration/V3__seed_data.sql`
- `backend/src/main/resources/application.yml`
- `backend/pom.xml`

### Newly created documentation files
- `.sdd/specs/18-database-and-persistence/SPEC-DB-001-flyway-migrations.md`
- `.sdd/tasks/TASK-DB-001-flyway-migrations-documentation.md`

## 6. Execution Workflow

1. Application starts with a PostgreSQL datasource.
2. Flyway applies pending migrations.
3. Hibernate validates the schema.

## 7. Acceptance Criteria

- SPEC-DB-001 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-DB-001 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-DB-001 matches the code.
2. Compare the endpoints in SPEC-DB-001 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that the tests named in SPEC-DB-001 section 14 exist in the referenced test files.

## 9. Dependencies

- Specification: SPEC-DB-001 (`.sdd/specs/18-database-and-persistence/SPEC-DB-001-flyway-migrations.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
