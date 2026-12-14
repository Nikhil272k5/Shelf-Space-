# TASK-CAT-005: Related Books — Documentation

## 1. Task Information

- Task ID: TASK-CAT-005
- Related Specification: SPEC-CAT-005
- Domain: CAT
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CAT-005 (Related Books). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Suggests books related to a given book, using curated relations first and category-based fallback.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — Public catalogue endpoints under `/api/v1`.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — Catalogue queries, mapping to DTOs.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — `findRelatedBooks` (native), `findByCategoriesExcluding`.

## 4. Requirements Covered

- FR-CAT-005.1
- FR-CAT-005.2
- FR-CAT-005.3
- BR-CAT-005.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`
- `frontend/src/features/product/ProductDetailPage.tsx`
- `frontend/src/api/catalog.ts`

### Newly created documentation files
- `.sdd/specs/03-book-catalogue/SPEC-CAT-005-related-books.md`
- `.sdd/tasks/TASK-CAT-005-related-books-documentation.md`

## 6. Execution Workflow

1. Product detail page loads.
2. Frontend calls `catalogApi.getRelatedBooks(id, size)`.
3. Backend fetches curated relations then fills with category matches.

## 7. Acceptance Criteria

- SPEC-CAT-005 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CAT-005 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CAT-005 matches the code.
2. Compare the endpoints in SPEC-CAT-005 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-CAT-005 (`.sdd/specs/03-book-catalogue/SPEC-CAT-005-related-books.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
