# SPEC-SEARCH-001: Keyword Search

## 1. Specification Metadata

- Specification ID: SPEC-SEARCH-001
- Feature Name: Keyword Search
- Domain: SEARCH
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-SEARCH-002, SPEC-SEARCH-003, SPEC-SEARCH-004
- Related Tasks: TASK-SEARCH-001

## 2. Purpose

Lets visitors find books by typing a keyword that is matched against title, author name and publisher name.

## 3. Scope

### In Scope
- The `q` parameter of `GET /api/v1/books`.
- Search box in `FilterRow`.

### Out of Scope
- Other filters (SPEC-SEARCH-002).

## 4. Functional Requirements

- **FR-SEARCH-001.1** — The system shall match `q` case-insensitively with SQL `LIKE %q%` against book title, author name and publisher name.
- **FR-SEARCH-001.2** — The system shall treat a blank `q` as no keyword filter (`emptyToNull`).
- **FR-SEARCH-001.3** — The system shall only return active books (`b.active = true`).

## 5. Business Rules

- **BR-SEARCH-001.1** — The search placeholder text in the UI mentions "description" but the query does not match description `[discrepancy between UI text and query]`.

## 6. User Workflow

1. User types in the search box on Home or Catalogue.
2. Home navigates to `/catalogue?q=...`; Catalogue updates its URL search params.
3. Frontend calls `catalogApi.getBooks({q, ...})`.
4. Backend runs the JPQL search and returns a page.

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

Reads `books`, `authors`, `publishers`. A trigram GIN index exists on `books.title` (`books_title_trgm_idx`); whether PostgreSQL uses it for the JPQL `LOWER(...) LIKE` expression is `[NOT VERIFIED IN SOURCE CODE]`.

## 9. Frontend Integration

Search input in `FilterRow`; `CataloguePage` stores filters in URL query parameters.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — `listBooks` request mapping and defaults.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — `searchBooks`, `resolveSort`, `emptyToNull`.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — JPQL `search` query.
- `backend/src/main/java/com/bookworm/catalog/dto/BookSummaryResponse.java` — Result item record.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Parameters are bound through JPQL named parameters (no string concatenation).

## 13. Acceptance Criteria

GIVEN active books whose title contains "focus"
WHEN GET /api/v1/books?q=focus is called
THEN the matching books are returned in the page content

GIVEN a book whose author name matches the keyword
WHEN GET /api/v1/books?q={authorName} is called
THEN that author's books are included

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CAT-001

## 16. Traceability

- Specification ID: SPEC-SEARCH-001
- Requirement IDs: FR-SEARCH-001.1, FR-SEARCH-001.2, FR-SEARCH-001.3, BR-SEARCH-001.1
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`; `backend/src/main/java/com/bookworm/catalog/dto/BookSummaryResponse.java`
- Frontend source files: `frontend/src/features/catalogue/CataloguePage.tsx`; `frontend/src/components/FilterRow.tsx`; `frontend/src/api/catalog.ts`; `frontend/src/features/home/HomePage.tsx`
- API endpoints: `GET /api/v1/books` → `CatalogController#listBooks`
- Entities and tables: `Book` → `books` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No relevance ranking: `RELEVANCE` falls back to sorting by copies sold.
- No debouncing is implemented in `FilterRow`: each keystroke triggers a state change; network behaviour is determined by React Query keys `[NOT VERIFIED IN SOURCE CODE]`.
