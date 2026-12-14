# TASK-REV-001: List Book Reviews — Documentation

## 1. Task Information

- Task ID: TASK-REV-001
- Related Specification: SPEC-REV-001
- Domain: REV
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-REV-001 (List Book Reviews). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Shows customer reviews of a book on the product page.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/review/controller/ReviewController.java` — Review REST endpoints under `/api/v1/books/{id}/reviews`.
- `backend/src/main/java/com/bookworm/review/service/ReviewService.java` — Review business logic.
- `backend/src/main/java/com/bookworm/review/entity/Review.java` — JPA entity for `reviews`.
- `backend/src/main/java/com/bookworm/review/repository/ReviewRepository.java` — `findByBookOrderByCreatedAtDesc`, `existsByBookAndUser`.
- `backend/src/main/java/com/bookworm/review/dto/ReviewRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/review/dto/ReviewResponse.java` — Response record.

## 4. Requirements Covered

- FR-REV-001.1
- FR-REV-001.2
- FR-REV-001.3
- FR-REV-001.4
- FR-REV-001.5
- BR-REV-001.1
- BR-REV-001.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/review/controller/ReviewController.java`
- `backend/src/main/java/com/bookworm/review/service/ReviewService.java`
- `backend/src/main/java/com/bookworm/review/entity/Review.java`
- `backend/src/main/java/com/bookworm/review/repository/ReviewRepository.java`
- `backend/src/main/java/com/bookworm/review/dto/ReviewRequest.java`
- `backend/src/main/java/com/bookworm/review/dto/ReviewResponse.java`
- `frontend/src/features/product/ProductDetailPage.tsx`
- `frontend/src/api/catalog.ts`
- `frontend/src/types/index.ts`

### Newly created documentation files
- `.sdd/specs/11-reviews-and-ratings/SPEC-REV-001-list-book-reviews.md`
- `.sdd/tasks/TASK-REV-001-list-book-reviews-documentation.md`

## 6. Execution Workflow

1. User opens a product page.
2. Frontend queries reviews by book id.
3. Backend returns the first page.

## 7. Acceptance Criteria

- SPEC-REV-001 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-REV-001 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-REV-001 matches the code.
2. Compare the endpoints in SPEC-REV-001 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-REV-001 (`.sdd/specs/11-reviews-and-ratings/SPEC-REV-001-list-book-reviews.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Partially Implemented.
