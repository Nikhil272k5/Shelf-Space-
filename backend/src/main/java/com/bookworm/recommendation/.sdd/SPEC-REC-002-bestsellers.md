# SPEC-REC-002: Bestsellers

## 1. Specification Metadata

- Specification ID: SPEC-REC-002
- Feature Name: Bestsellers
- Domain: REC
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-REC-004
- Related Tasks: TASK-REC-002

## 2. Purpose

Lists the best-selling active books.

## 3. Scope

### In Scope
- `GET /api/v1/recommendations/bestsellers`.

### Out of Scope
- Other recommendation lists.

## 4. Functional Requirements

- **FR-REC-002.1** — The system shall expose `GET /api/v1/recommendations/bestsellers` with `size` (default 10) and optional `pin`.
- **FR-REC-002.2** — The system shall return active books ordered by `copiesSold` descending.

## 5. Business Rules

- **BR-REC-002.1** — The operation summary says "this month" but no time filter is applied; ordering uses the cumulative `copies_sold` value.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

### GET `/api/v1/recommendations/bestsellers?size=&pin=`
- Controller method: `RecommendationController.bestsellers`
- Authentication: Public
- Request headers: None specific
- Request: None
- Response: `BookSummaryResponse[]`
- Status codes: 200
- Validation: None declared

## 8. Data Model

Reads `books.copies_sold`.

## 9. Frontend Integration

See SPEC-REC-004.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` — Endpoints under `/api/v1/recommendations`.
- `backend/src/main/java/com/bookworm/recommendation/service/RecommendationService.java` — Recommendation logic.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — JPQL queries `findTopBestsellers`, `findNewLaunches`, `findTopRated`, `findByCategoriesExcluding`.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — `toSummary`, `deliveryDateFor`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN active books with different sales counts
WHEN the endpoint is called with size 3
THEN the three with the highest `copies_sold` are returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CAT-001

## 16. Traceability

- Specification ID: SPEC-REC-002
- Requirement IDs: FR-REC-002.1, FR-REC-002.2, BR-REC-002.1
- Backend source files: `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java`; `backend/src/main/java/com/bookworm/recommendation/service/RecommendationService.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`
- Frontend source files: None
- API endpoints: `GET /api/v1/recommendations/bestsellers` → `RecommendationController#bestsellers`
- Entities and tables: `Book` → `books` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- `copies_sold` is not updated by order placement in the service code `[NOT VERIFIED IN SOURCE CODE: no increment found in OrderService]`.
