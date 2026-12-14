# TASK-REV-002: Submit Book Review — Documentation

## 1. Task Information

- Task ID: TASK-REV-002
- Related Specification: SPEC-REV-002
- Domain: REV
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-REV-002 (Submit Book Review). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Lets an authenticated user rate and comment on a book once.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/review/controller/ReviewController.java` — Review REST endpoints under `/api/v1/books/{id}/reviews`.
- `backend/src/main/java/com/bookworm/review/service/ReviewService.java` — Review business logic.
- `backend/src/main/java/com/bookworm/review/entity/Review.java` — JPA entity for `reviews`.
- `backend/src/main/java/com/bookworm/review/repository/ReviewRepository.java` — `findByBookOrderByCreatedAtDesc`, `existsByBookAndUser`.
- `backend/src/main/java/com/bookworm/review/dto/ReviewRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/review/dto/ReviewResponse.java` — Response record.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — Saves the updated average.

## 4. Requirements Covered

- FR-REV-002.1
- FR-REV-002.2
- FR-REV-002.3
- FR-REV-002.4
- FR-REV-002.5
- FR-REV-002.6
- BR-REV-002.1
- BR-REV-002.2
- BR-REV-002.3

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/review/controller/ReviewController.java`
- `backend/src/main/java/com/bookworm/review/service/ReviewService.java`
- `backend/src/main/java/com/bookworm/review/entity/Review.java`
- `backend/src/main/java/com/bookworm/review/repository/ReviewRepository.java`
- `backend/src/main/java/com/bookworm/review/dto/ReviewRequest.java`
- `backend/src/main/java/com/bookworm/review/dto/ReviewResponse.java`
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`
- `frontend/src/features/product/ProductDetailPage.tsx`
- `frontend/src/api/catalog.ts`
- `frontend/src/types/index.ts`
- `frontend/src/components/StarRating.tsx`

### Newly created documentation files
- `.sdd/specs/11-reviews-and-ratings/SPEC-REV-002-submit-book-review.md`
- `.sdd/tasks/TASK-REV-002-submit-book-review-documentation.md`

## 6. Execution Workflow

1. Signed-in user selects stars and enters text.
2. Frontend validates and posts.
3. Backend saves and recalculates the average rating.
4. Frontend clears the text and refetches the review list.

## 7. Acceptance Criteria

- SPEC-REV-002 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-REV-002 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-REV-002 matches the code.
2. Compare the endpoints in SPEC-REV-002 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-REV-002 (`.sdd/specs/11-reviews-and-ratings/SPEC-REV-002-submit-book-review.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
