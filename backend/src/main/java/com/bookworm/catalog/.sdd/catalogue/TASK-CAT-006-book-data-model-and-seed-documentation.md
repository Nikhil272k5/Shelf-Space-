# TASK-CAT-006: Book Data Model and Seed Catalogue — Documentation

## 1. Task Information

- Task ID: TASK-CAT-006
- Related Specification: SPEC-CAT-006
- Domain: CAT
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CAT-006 (Book Data Model and Seed Catalogue). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Documents the book-related persistent model and the demonstration catalogue shipped with the application.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/catalog/entity/Book.java` — Book entity.
- `backend/src/main/java/com/bookworm/catalog/entity/Author.java` — Author entity.
- `backend/src/main/java/com/bookworm/catalog/entity/Publisher.java` — Publisher entity.
- `backend/src/main/java/com/bookworm/catalog/entity/Category.java` — Category entity.
- `backend/src/main/resources/db/migration/V1__schema.sql` — Table definitions and indexes.
- `backend/src/main/resources/db/migration/V2__reference_data.sql` — Categories, publishers, shipping rates, coupons.
- `backend/src/main/resources/db/migration/V3__seed_data.sql` — Authors, books, users, orders, reviews.
- `backend/src/main/java/com/bookworm/config/H2DataSeeder.java` — Alternative seed for profile h2.

## 4. Requirements Covered

- FR-CAT-006.1
- FR-CAT-006.2
- FR-CAT-006.3
- BR-CAT-006.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/catalog/entity/Book.java`
- `backend/src/main/java/com/bookworm/catalog/entity/Author.java`
- `backend/src/main/java/com/bookworm/catalog/entity/Publisher.java`
- `backend/src/main/java/com/bookworm/catalog/entity/Category.java`
- `backend/src/main/resources/db/migration/V1__schema.sql`
- `backend/src/main/resources/db/migration/V2__reference_data.sql`
- `backend/src/main/resources/db/migration/V3__seed_data.sql`
- `backend/src/main/java/com/bookworm/config/H2DataSeeder.java`
- `frontend/scripts/generate-covers.mjs`

### Newly created documentation files
- `.sdd/specs/03-book-catalogue/SPEC-CAT-006-book-data-model-and-seed.md`
- `.sdd/tasks/TASK-CAT-006-book-data-model-and-seed-documentation.md`

## 6. Execution Workflow

1. Flyway applies V1 (schema), V2 (reference data), V3 (seed data) on PostgreSQL.
2. Under profile `h2`, `H2DataSeeder` seeds an alternative dataset.

## 7. Acceptance Criteria

- SPEC-CAT-006 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CAT-006 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CAT-006 matches the code.
2. Compare the endpoints in SPEC-CAT-006 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-CAT-006 (`.sdd/specs/03-book-catalogue/SPEC-CAT-006-book-data-model-and-seed.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
