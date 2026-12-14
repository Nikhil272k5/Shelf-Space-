# SPEC-CAT-003: Publisher List

## 1. Specification Metadata

- Specification ID: SPEC-CAT-003
- Feature Name: Publisher List
- Domain: CAT
- Version: 1.0
- Status: Implemented
- Priority: Low
- Related Specifications: SPEC-SEARCH-002
- Related Tasks: TASK-CAT-003

## 2. Purpose

Lists all publishers, sorted by name, so clients can filter by publisher.

## 3. Scope

### In Scope
- `GET /api/v1/publishers`.

### Out of Scope
- Publisher filter in search (SPEC-SEARCH-002).

## 4. Functional Requirements

- **FR-CAT-003.1** — The system shall expose `GET /api/v1/publishers` returning `PublisherSummaryResponse[]{id, name}` sorted by name ascending.

## 5. Business Rules

- None identified in source code beyond the functional requirements above.

## 6. User Workflow

1. Client requests the list.
2. Backend returns all publishers ordered by name.

## 7. API Specification

### GET `/api/v1/publishers`
- Controller method: `CatalogController.listPublishers`
- Authentication: Public
- Request headers: None specific
- Request: None
- Response: `PublisherSummaryResponse[]`
- Status codes: 200
- Validation: None declared

## 8. Data Model

Entity `Publisher` → `publishers` (id, name). V2 seeds 8 publishers.

## 9. Frontend Integration

`CataloguePage` loads publishers with `catalogApi.getPublishers` and passes them to `FilterRow`, which renders the "Publisher" select (id sent as `publisherId`).

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — Public catalogue endpoints under `/api/v1`.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — Catalogue queries, mapping to DTOs.
- `backend/src/main/java/com/bookworm/catalog/entity/Publisher.java` — JPA entity.
- `backend/src/main/java/com/bookworm/catalog/repository/PublisherRepository.java` — Repository.
- `backend/src/main/java/com/bookworm/catalog/dto/PublisherSummaryResponse.java` — Response record.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Public read.

## 13. Acceptance Criteria

GIVEN seeded publishers
WHEN GET /api/v1/publishers is called
THEN publishers are returned in alphabetical order

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- None

## 16. Traceability

- Specification ID: SPEC-CAT-003
- Requirement IDs: FR-CAT-003.1
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/entity/Publisher.java`; `backend/src/main/java/com/bookworm/catalog/repository/PublisherRepository.java`; `backend/src/main/java/com/bookworm/catalog/dto/PublisherSummaryResponse.java`
- Frontend source files: `frontend/src/api/catalog.ts`; `frontend/src/features/catalogue/CataloguePage.tsx`; `frontend/src/components/FilterRow.tsx`
- API endpoints: `GET /api/v1/publishers` → `CatalogController#listPublishers`
- Entities and tables: `Publisher` → `publishers` (V1__schema.sql; V2__reference_data.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No pagination.
