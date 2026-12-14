# SPEC-SEARCH-004: Catalogue Pagination

## 1. Specification Metadata

- Specification ID: SPEC-SEARCH-004
- Feature Name: Catalogue Pagination
- Domain: SEARCH
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-SEARCH-003
- Related Tasks: TASK-SEARCH-004

## 2. Purpose

Returns the catalogue in pages and lets the UI navigate between them.

## 3. Scope

### In Scope
- `page` and `size` parameters; Spring `Page` response.
- Pagination controls in `CataloguePage`.

### Out of Scope
- Order history pagination (SPEC-ORDER-002).

## 4. Functional Requirements

- **FR-SEARCH-004.1** — The system shall default `page` to 0 and `size` to 12.
- **FR-SEARCH-004.2** — The response shall be a Spring `Page` including `content`, `totalElements` and `totalPages`.
- **FR-SEARCH-004.3** — The frontend shall request `size = 12`, show "Showing X–Y of N results", and render Previous/Next and numbered page buttons when `totalPages > 1`.

## 5. Business Rules

- **BR-SEARCH-004.1** — No upper bound is enforced on `size` in the controller.

## 6. User Workflow

1. User clicks a page number.
2. Frontend sets `page` in the URL and scrolls to top.
3. Backend returns the requested page.

## 7. API Specification

### GET `/api/v1/books`
- Controller method: `CatalogController.listBooks`
- Authentication: Public (GET `/api/v1/books/**` permitAll)
- Request headers: None specific
- Request: Query: `q`, `categoryId`, `publisherId`, `language`, `format`, `minPrice`, `maxPrice`, `sort` (default RELEVANCE), `page` (default 0), `size` (default 12), `pin`
- Response: Spring `Page<BookSummaryResponse>` JSON (`content`, `totalElements`, `totalPages`, `number`, `size`, ...)
- Status codes: 200; 500 for an unknown `format` value (IllegalArgumentException via catch-all handler)
- Validation: None declared

## 8. Data Model

No additional persistence.

## 9. Frontend Integration

`CataloguePage` pagination block.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — `listBooks` request mapping and defaults.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — `searchBooks`, `resolveSort`, `emptyToNull`.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — JPQL `search` query.
- `backend/src/main/java/com/bookworm/catalog/dto/BookSummaryResponse.java` — Result item record.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN more than 12 active books
WHEN GET /api/v1/books is called with defaults
THEN a page with 12 items and totalPages > 1 is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-SEARCH-002

## 16. Traceability

- Specification ID: SPEC-SEARCH-004
- Requirement IDs: FR-SEARCH-004.1, FR-SEARCH-004.2, FR-SEARCH-004.3, BR-SEARCH-004.1
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`; `backend/src/main/java/com/bookworm/catalog/dto/BookSummaryResponse.java`
- Frontend source files: `frontend/src/features/catalogue/CataloguePage.tsx`; `frontend/src/types/index.ts`
- API endpoints: `GET /api/v1/books` → `CatalogController#listBooks`
- Entities and tables: `Book` → `books` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- A very large `size` value is accepted `[NOT VERIFIED IN SOURCE CODE: any global cap via Spring Data defaults]`.
