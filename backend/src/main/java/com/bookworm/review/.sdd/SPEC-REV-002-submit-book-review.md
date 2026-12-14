# SPEC-REV-002: Submit Book Review

## 1. Specification Metadata

- Specification ID: SPEC-REV-002
- Feature Name: Submit Book Review
- Domain: REV
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-REV-001, SPEC-REV-003
- Related Tasks: TASK-REV-002

## 2. Purpose

Lets an authenticated user rate and comment on a book once.

## 3. Scope

### In Scope
- `POST /api/v1/books/{id}/reviews`.
- Review form on the product page.

### Out of Scope
- Average rating recalculation (SPEC-REV-003).

## 4. Functional Requirements

- **FR-REV-002.1** — The system shall expose `POST /api/v1/books/{id}/reviews` for authenticated users.
- **FR-REV-002.2** — The request shall contain `rating` (1 to 5) and `body` (not blank, 1 to 100 characters).
- **FR-REV-002.3** — The system shall return 404 if the book or user does not exist.
- **FR-REV-002.4** — The system shall return 409 "You have already reviewed this book" if the user already has a review for the book.
- **FR-REV-002.5** — The system shall persist the review and respond 201 with a `ReviewResponse`.
- **FR-REV-002.6** — The product page form shall check that the user is signed in and that the text is 1 to 100 characters before submitting, and shall show a character counter.

## 5. Business Rules

- **BR-REV-002.1** — One review per user per book (service check plus unique constraint `reviews_user_book_uk`).
- **BR-REV-002.2** — No purchase requirement exists (the service does not check order history).
- **BR-REV-002.3** — On any submission error the page shows "Failed to submit review. Please try again."

## 6. User Workflow

1. Signed-in user selects stars and enters text.
2. Frontend validates and posts.
3. Backend saves and recalculates the average rating.
4. Frontend clears the text and refetches the review list.

## 7. API Specification

### POST `/api/v1/books/{id}/reviews`
- Controller method: `ReviewController.submitReview`
- Authentication: Bearer JWT
- Request headers: None specific
- Request: `ReviewRequest{rating, body}`
- Response: `ReviewResponse`
- Status codes: 201; 400 validation; 401; 404; 409 duplicate
- Validation: `rating` @Min(1) @Max(5); `body` @NotBlank @Size(1..100)

## 8. Data Model

`reviews`: `rating` CHECK 1–5, `body` VARCHAR(100), unique `(user_id, book_id)`; updates `books.average_rating`.

## 9. Frontend Integration

`ProductDetailPage` review form with `StarRating`, `catalogApi.addReview`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/review/controller/ReviewController.java` — Review REST endpoints under `/api/v1/books/{id}/reviews`.
- `backend/src/main/java/com/bookworm/review/service/ReviewService.java` — Review business logic.
- `backend/src/main/java/com/bookworm/review/entity/Review.java` — JPA entity for `reviews`.
- `backend/src/main/java/com/bookworm/review/repository/ReviewRepository.java` — `findByBookOrderByCreatedAtDesc`, `existsByBookAndUser`.
- `backend/src/main/java/com/bookworm/review/dto/ReviewRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/review/dto/ReviewResponse.java` — Response record.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — Saves the updated average.

## 11. Error Handling

400, 401, 404, 409.

## 12. Security Considerations

Requires authentication; reviewer identity is taken from the JWT principal, not from the body.

## 13. Acceptance Criteria

GIVEN a signed-in user who has not reviewed a book
WHEN POST /api/v1/books/{id}/reviews is called with rating 4 and a short body
THEN HTTP 201 is returned

GIVEN the same user posts again
WHEN the call is repeated
THEN HTTP 409 is returned

GIVEN a body of 101 characters
WHEN the call is made
THEN HTTP 400 is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-REV-003

## 16. Traceability

- Specification ID: SPEC-REV-002
- Requirement IDs: FR-REV-002.1, FR-REV-002.2, FR-REV-002.3, FR-REV-002.4, FR-REV-002.5, FR-REV-002.6, BR-REV-002.1, BR-REV-002.2, BR-REV-002.3
- Backend source files: `backend/src/main/java/com/bookworm/review/controller/ReviewController.java`; `backend/src/main/java/com/bookworm/review/service/ReviewService.java`; `backend/src/main/java/com/bookworm/review/entity/Review.java`; `backend/src/main/java/com/bookworm/review/repository/ReviewRepository.java`; `backend/src/main/java/com/bookworm/review/dto/ReviewRequest.java`; `backend/src/main/java/com/bookworm/review/dto/ReviewResponse.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`
- Frontend source files: `frontend/src/features/product/ProductDetailPage.tsx`; `frontend/src/api/catalog.ts`; `frontend/src/types/index.ts`; `frontend/src/components/StarRating.tsx`
- API endpoints: `POST /api/v1/books/{id}/reviews` → `ReviewController#submitReview`
- Entities and tables: `Review` → `reviews` (V1__schema.sql); `Book` → `books (average_rating)` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No edit or delete of reviews exists.
