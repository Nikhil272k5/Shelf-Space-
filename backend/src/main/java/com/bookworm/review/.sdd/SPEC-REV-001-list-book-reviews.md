# SPEC-REV-001: List Book Reviews

## 1. Specification Metadata

- Specification ID: SPEC-REV-001
- Feature Name: List Book Reviews
- Domain: REV
- Version: 1.0
- Status: Partially Implemented
- Priority: Medium
- Related Specifications: SPEC-REV-002, SPEC-CAT-002
- Related Tasks: TASK-REV-001

## 2. Purpose

Shows customer reviews of a book on the product page.

## 3. Scope

### In Scope
- `GET /api/v1/books/{id}/reviews`.
- Review list in `ProductDetailPage`.

### Out of Scope
- Submitting reviews (SPEC-REV-002).

## 4. Functional Requirements

- **FR-REV-001.1** — The system shall expose `GET /api/v1/books/{id}/reviews` with `page` (default 0) and `size` (default 10).
- **FR-REV-001.2** — The system shall return 404 "Book not found" if the book id does not exist (active flag is not checked).
- **FR-REV-001.3** — The system shall return reviews of the book newest first as a `Page<ReviewResponse{id, reviewerName, rating, body, createdAt}>`.
- **FR-REV-001.4** — `reviewerName` shall be `firstName` followed by the first letter of `lastName` and a dot.
- **FR-REV-001.5** — `ProductDetailPage` shall render the list, a count in the heading and the text "Be the first to review this book!" when empty.

## 5. Business Rules

- **BR-REV-001.1** — The endpoint is public (permitAll for GET `/books/**`).
- **BR-REV-001.2** — The frontend `catalogApi.getReviews` is typed `Review[]` but the backend returns a page object with a `content` array, so the page cannot read the list as written `[behaviour at runtime NOT VERIFIED IN SOURCE CODE]` (D-03).

## 6. User Workflow

1. User opens a product page.
2. Frontend queries reviews by book id.
3. Backend returns the first page.

## 7. API Specification

### GET `/api/v1/books/{id}/reviews?page=&size=`
- Controller method: `ReviewController.listReviews`
- Authentication: Public
- Request headers: None specific
- Request: None
- Response: Spring `Page<ReviewResponse>`
- Status codes: 200; 404
- Validation: None declared

## 8. Data Model

Reads `reviews` joined with `users`; index `reviews_book_id_idx`.

## 9. Frontend Integration

`ProductDetailPage` uses React Query key `['reviews', book.id]` and `catalogApi.getReviews`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/review/controller/ReviewController.java` — Review REST endpoints under `/api/v1/books/{id}/reviews`.
- `backend/src/main/java/com/bookworm/review/service/ReviewService.java` — Review business logic.
- `backend/src/main/java/com/bookworm/review/entity/Review.java` — JPA entity for `reviews`.
- `backend/src/main/java/com/bookworm/review/repository/ReviewRepository.java` — `findByBookOrderByCreatedAtDesc`, `existsByBookAndUser`.
- `backend/src/main/java/com/bookworm/review/dto/ReviewRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/review/dto/ReviewResponse.java` — Response record.

## 11. Error Handling

404 book not found.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a book with reviews
WHEN GET /api/v1/books/{id}/reviews is called
THEN a page of reviews, newest first, is returned

GIVEN an unknown book id
WHEN the same call is made
THEN HTTP 404 is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CAT-002

## 16. Traceability

- Specification ID: SPEC-REV-001
- Requirement IDs: FR-REV-001.1, FR-REV-001.2, FR-REV-001.3, FR-REV-001.4, FR-REV-001.5, BR-REV-001.1, BR-REV-001.2
- Backend source files: `backend/src/main/java/com/bookworm/review/controller/ReviewController.java`; `backend/src/main/java/com/bookworm/review/service/ReviewService.java`; `backend/src/main/java/com/bookworm/review/entity/Review.java`; `backend/src/main/java/com/bookworm/review/repository/ReviewRepository.java`; `backend/src/main/java/com/bookworm/review/dto/ReviewRequest.java`; `backend/src/main/java/com/bookworm/review/dto/ReviewResponse.java`
- Frontend source files: `frontend/src/features/product/ProductDetailPage.tsx`; `frontend/src/api/catalog.ts`; `frontend/src/types/index.ts`
- API endpoints: `GET /api/v1/books/{id}/reviews` → `ReviewController#listReviews`
- Entities and tables: `Review` → `reviews` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. Backend returns a Spring Page while the frontend client types the response as an array (D-03)

## 18. Constraints and Limitations

- Frontend ignores pagination and renders what it receives.
