# TASK-SEARCH-006: Home Page Discovery — Documentation

## 1. Task Information

- Task ID: TASK-SEARCH-006
- Related Specification: SPEC-SEARCH-006
- Domain: SEARCH
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-SEARCH-006 (Home Page Discovery). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Landing page that combines category navigation, a quick filter row and curated book sections.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` — Endpoints used by the home page.

## 4. Requirements Covered

- FR-SEARCH-006.1
- FR-SEARCH-006.2
- FR-SEARCH-006.3
- BR-SEARCH-006.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java`
- `frontend/src/features/home/HomePage.tsx`
- `frontend/src/components/HeroStrip.tsx`
- `frontend/src/components/BookCard.tsx`
- `frontend/src/components/Sidebar.tsx`
- `frontend/src/components/FilterRow.tsx`
- `frontend/src/api/endpoints.ts`

### Newly created documentation files
- `.sdd/specs/04-book-search-and-discovery/SPEC-SEARCH-006-home-page-discovery.md`
- `.sdd/tasks/TASK-SEARCH-006-home-page-discovery-documentation.md`

## 6. Execution Workflow

1. User opens `/`.
2. Page issues four parallel queries (categories, personalised, bestsellers, new launches).
3. Sections render when data is available; empty arrays render nothing.

## 7. Acceptance Criteria

- SPEC-SEARCH-006 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-SEARCH-006 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-SEARCH-006 matches the code.
2. Compare the endpoints in SPEC-SEARCH-006 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-SEARCH-006 (`.sdd/specs/04-book-search-and-discovery/SPEC-SEARCH-006-home-page-discovery.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Partially Implemented.
