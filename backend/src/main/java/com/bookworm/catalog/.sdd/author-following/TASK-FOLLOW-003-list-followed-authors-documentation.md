# TASK-FOLLOW-003: List Followed Authors (My Writers) — Documentation

## 1. Task Information

- Task ID: TASK-FOLLOW-003
- Related Specification: SPEC-FOLLOW-003
- Domain: FOLLOW
- Task Type: Documentation
- Priority: Low
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-FOLLOW-003 (List Followed Authors (My Writers)). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Shows the authors the user follows, with their bios and a link to their books.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — Follow endpoints in the catalogue controller.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — Follow logic using native SQL on `author_follows`.
- `backend/src/main/java/com/bookworm/catalog/entity/Author.java` — Author entity.
- `backend/src/main/java/com/bookworm/catalog/dto/AuthorDetailResponse.java` — Response record with the `followed` flag.

## 4. Requirements Covered

- FR-FOLLOW-003.1
- FR-FOLLOW-003.2
- BR-FOLLOW-003.1
- BR-FOLLOW-003.2
- BR-FOLLOW-003.3

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`
- `backend/src/main/java/com/bookworm/catalog/entity/Author.java`
- `backend/src/main/java/com/bookworm/catalog/dto/AuthorDetailResponse.java`
- `frontend/src/api/catalog.ts`
- `frontend/src/types/index.ts`
- `frontend/src/features/writers/MyWritersPage.tsx`

### Newly created documentation files
- `.sdd/specs/13-author-following/SPEC-FOLLOW-003-list-followed-authors.md`
- `.sdd/tasks/TASK-FOLLOW-003-list-followed-authors-documentation.md`

## 6. Execution Workflow

1. User opens My Writers.
2. Frontend loads the list.
3. User may unfollow or browse books.

## 7. Acceptance Criteria

- SPEC-FOLLOW-003 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-FOLLOW-003 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-FOLLOW-003 matches the code.
2. Compare the endpoints in SPEC-FOLLOW-003 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-FOLLOW-003 (`.sdd/specs/13-author-following/SPEC-FOLLOW-003-list-followed-authors.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Partially Implemented.
