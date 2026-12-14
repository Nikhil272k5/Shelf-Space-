# TASK-REV-003: Average Rating Calculation — Documentation

## 1. Task Information

- Task ID: TASK-REV-003
- Related Specification: SPEC-REV-003
- Domain: REV
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-REV-003 (Average Rating Calculation). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Keeps the stored average rating of a book in step with its reviews.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/review/service/ReviewService.java` — `updateAverageRating` (private).
- `backend/src/main/java/com/bookworm/catalog/entity/Book.java` — Holds `averageRating`.

## 4. Requirements Covered

- FR-REV-003.1
- FR-REV-003.2
- BR-REV-003.1
- BR-REV-003.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/review/service/ReviewService.java`
- `backend/src/main/java/com/bookworm/catalog/entity/Book.java`

### Newly created documentation files
- `.sdd/specs/11-reviews-and-ratings/SPEC-REV-003-average-rating-calculation.md`
- `.sdd/tasks/TASK-REV-003-average-rating-calculation-documentation.md`

## 6. Execution Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. Acceptance Criteria

- SPEC-REV-003 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-REV-003 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-REV-003 matches the code.
2. Compare the endpoints in SPEC-REV-003 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-REV-003 (`.sdd/specs/11-reviews-and-ratings/SPEC-REV-003-average-rating-calculation.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
