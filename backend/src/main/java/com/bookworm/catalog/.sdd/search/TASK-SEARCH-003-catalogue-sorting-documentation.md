# TASK-SEARCH-003: Catalogue Sorting — Documentation

## 1. Task Information

- Task ID: TASK-SEARCH-003
- Related Specification: SPEC-SEARCH-003
- Domain: SEARCH
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-SEARCH-003 (Catalogue Sorting). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Orders catalogue results by price, publication date, rating or popularity.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — `listBooks` request mapping and defaults.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — `searchBooks`, `resolveSort`, `emptyToNull`.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — JPQL `search` query.
- `backend/src/main/java/com/bookworm/catalog/dto/BookSummaryResponse.java` — Result item record.

## 4. Requirements Covered

- FR-SEARCH-003.1
- FR-SEARCH-003.2
- FR-SEARCH-003.3
- BR-SEARCH-003.1
- BR-SEARCH-003.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`
- `backend/src/main/java/com/bookworm/catalog/dto/BookSummaryResponse.java`
- `frontend/src/features/catalogue/CataloguePage.tsx`
- `frontend/src/components/FilterRow.tsx`
- `frontend/src/api/catalog.ts`

### Newly created documentation files
- `.sdd/specs/04-book-search-and-discovery/SPEC-SEARCH-003-catalogue-sorting.md`
- `.sdd/tasks/TASK-SEARCH-003-catalogue-sorting-documentation.md`

## 6. Execution Workflow

1. User changes the sort select.
2. Frontend writes `sort` to the URL (omitted when RELEVANCE).
3. Backend maps the key to a Spring `Sort`.

## 7. Acceptance Criteria

- SPEC-SEARCH-003 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-SEARCH-003 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-SEARCH-003 matches the code.
2. Compare the endpoints in SPEC-SEARCH-003 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-SEARCH-003 (`.sdd/specs/04-book-search-and-discovery/SPEC-SEARCH-003-catalogue-sorting.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Partially Implemented.
