# SPEC-REV-003: Average Rating Calculation

## 1. Specification Metadata

- Specification ID: SPEC-REV-003
- Feature Name: Average Rating Calculation
- Domain: REV
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-REV-002, SPEC-CAT-001, SPEC-REC-001
- Related Tasks: TASK-REV-003

## 2. Purpose

Keeps the stored average rating of a book in step with its reviews.

## 3. Scope

### In Scope
- `ReviewService.updateAverageRating`.

### Out of Scope
- Display of star ratings (SPEC-UI-005).

## 4. Functional Requirements

- **FR-REV-003.1** — After a review is saved the system shall load up to 10000 reviews of the book, compute the mean rating and store it in `books.average_rating` with scale 1 and HALF_UP rounding.
- **FR-REV-003.2** — If the book has no reviews the average shall be 0.

## 5. Business Rules

- **BR-REV-003.1** — The recalculation runs only on review submission; seed data computes averages in SQL at the end of V3.
- **BR-REV-003.2** — Averages feed sorting BEST_RATED, recommendations and top-rated fallback.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

`books.average_rating`.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/review/service/ReviewService.java` — `updateAverageRating` (private).
- `backend/src/main/java/com/bookworm/catalog/entity/Book.java` — Holds `averageRating`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN reviews with ratings 5 and 4
WHEN a new review is saved
THEN the book's average equals the mean rounded to one decimal

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-REV-002

## 16. Traceability

- Specification ID: SPEC-REV-003
- Requirement IDs: FR-REV-003.1, FR-REV-003.2, BR-REV-003.1, BR-REV-003.2
- Backend source files: `backend/src/main/java/com/bookworm/review/service/ReviewService.java`; `backend/src/main/java/com/bookworm/catalog/entity/Book.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: `Book` → `books (average_rating)` (V1__schema.sql; V3__seed_data.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Loads all reviews into memory (capped at 10000).
