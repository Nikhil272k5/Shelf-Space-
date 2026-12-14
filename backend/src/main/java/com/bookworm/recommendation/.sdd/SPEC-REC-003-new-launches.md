# SPEC-REC-003: New Launches

## 1. Specification Metadata

- Specification ID: SPEC-REC-003
- Feature Name: New Launches
- Domain: REC
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-REC-004
- Related Tasks: TASK-REC-003

## 2. Purpose

Lists the most recently published active books.

## 3. Scope

### In Scope
- `GET /api/v1/recommendations/new-launches`.

### Out of Scope
- Other recommendation lists.

## 4. Functional Requirements

- **FR-REC-003.1** — The system shall expose `GET /api/v1/recommendations/new-launches` with `size` (default 10) and optional `pin`.
- **FR-REC-003.2** — The system shall return active books ordered by `publishedDate` descending with nulls last.

## 5. Business Rules

- None identified in source code beyond the functional requirements above.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

### GET `/api/v1/recommendations/new-launches?size=&pin=`
- Controller method: `RecommendationController.newLaunches`
- Authentication: Public
- Request headers: None specific
- Request: None
- Response: `BookSummaryResponse[]`
- Status codes: 200
- Validation: None declared

## 8. Data Model

Reads `books.published_date`.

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

GIVEN books with different published dates
WHEN the endpoint is called
THEN the most recent are returned first

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CAT-001

## 16. Traceability

- Specification ID: SPEC-REC-003
- Requirement IDs: FR-REC-003.1, FR-REC-003.2
- Backend source files: `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java`; `backend/src/main/java/com/bookworm/recommendation/service/RecommendationService.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`
- Frontend source files: None
- API endpoints: `GET /api/v1/recommendations/new-launches` → `RecommendationController#newLaunches`
- Entities and tables: `Book` → `books` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- None identified beyond the cross-cutting items in `.sdd/IMPLEMENTATION_BASELINE.md`.
