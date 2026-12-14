# TASK-ADMIN-003: Admin: Deactivate Book — Documentation

## 1. Task Information

- Task ID: TASK-ADMIN-003
- Related Specification: SPEC-ADMIN-003
- Domain: ADMIN
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-ADMIN-003 (Admin: Deactivate Book). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Soft-deletes a book so that it disappears from the public catalogue.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` — Admin endpoints under `/api/v1/admin`; class-level `@PreAuthorize("hasRole('ADMIN')")`.
- `backend/src/main/java/com/bookworm/catalog/dto/BookWriteRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/catalog/entity/Book.java` — Book entity.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — Persistence.

## 4. Requirements Covered

- FR-ADMIN-003.1
- FR-ADMIN-003.2
- FR-ADMIN-003.3
- BR-ADMIN-003.1
- BR-ADMIN-003.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java`
- `backend/src/main/java/com/bookworm/catalog/dto/BookWriteRequest.java`
- `backend/src/main/java/com/bookworm/catalog/entity/Book.java`
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`

### Newly created documentation files
- `.sdd/specs/15-administration/SPEC-ADMIN-003-admin-deactivate-book.md`
- `.sdd/tasks/TASK-ADMIN-003-admin-deactivate-book-documentation.md`

## 6. Execution Workflow

1. Admin calls the endpoint.
2. Backend flips the flag.

## 7. Acceptance Criteria

- SPEC-ADMIN-003 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-ADMIN-003 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-ADMIN-003 matches the code.
2. Compare the endpoints in SPEC-ADMIN-003 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-ADMIN-003 (`.sdd/specs/15-administration/SPEC-ADMIN-003-admin-deactivate-book.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
