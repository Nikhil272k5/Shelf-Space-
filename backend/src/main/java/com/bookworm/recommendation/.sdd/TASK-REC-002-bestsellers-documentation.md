# TASK-REC-002: Bestsellers — Documentation

## 1. Task Information

- Task ID: TASK-REC-002
- Related Specification: SPEC-REC-002
- Domain: REC
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-REC-002 (Bestsellers). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Lists the best-selling active books.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` — Endpoints under `/api/v1/recommendations`.
- `backend/src/main/java/com/bookworm/recommendation/service/RecommendationService.java` — Recommendation logic.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — JPQL queries `findTopBestsellers`, `findNewLaunches`, `findTopRated`, `findByCategoriesExcluding`.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — `toSummary`, `deliveryDateFor`.

## 4. Requirements Covered

- FR-REC-002.1
- FR-REC-002.2
- BR-REC-002.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java`
- `backend/src/main/java/com/bookworm/recommendation/service/RecommendationService.java`
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`

### Newly created documentation files
- `.sdd/specs/14-book-recommendations/SPEC-REC-002-bestsellers.md`
- `.sdd/tasks/TASK-REC-002-bestsellers-documentation.md`

## 6. Execution Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. Acceptance Criteria

- SPEC-REC-002 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-REC-002 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-REC-002 matches the code.
2. Compare the endpoints in SPEC-REC-002 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-REC-002 (`.sdd/specs/14-book-recommendations/SPEC-REC-002-bestsellers.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
