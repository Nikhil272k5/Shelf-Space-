# SPEC-SEARCH-003: Catalogue Sorting

## 1. Specification Metadata

- Specification ID: SPEC-SEARCH-003
- Feature Name: Catalogue Sorting
- Domain: SEARCH
- Version: 1.0
- Status: Partially Implemented
- Priority: Medium
- Related Specifications: SPEC-SEARCH-002
- Related Tasks: TASK-SEARCH-003

## 2. Purpose

Orders catalogue results by price, publication date, rating or popularity.

## 3. Scope

### In Scope
- `sort` parameter and `CatalogService.resolveSort`.
- `FilterRow` sort select.

### Out of Scope
- Filtering (SPEC-SEARCH-002).

## 4. Functional Requirements

- **FR-SEARCH-003.1** — The system shall map `PRICE_ASC` → price ascending, `PRICE_DESC` → price descending, `NEWEST` → publishedDate descending, `BEST_RATED` → averageRating descending.
- **FR-SEARCH-003.2** — The system shall sort by `copiesSold` descending for `RELEVANCE`, for a null sort and for any unrecognised value.
- **FR-SEARCH-003.3** — The frontend sort select shall offer RELEVANCE, PRICE_ASC, PRICE_DESC, RATING ("Highest Rated") and NEWEST.

## 5. Business Rules

- **BR-SEARCH-003.1** — Sort keys are compared case-insensitively (`toUpperCase`).
- **BR-SEARCH-003.2** — The frontend value `RATING` is not a backend key; the backend therefore applies the default `copiesSold` ordering for "Highest Rated" `[discrepancy D-04]`.

## 6. User Workflow

1. User changes the sort select.
2. Frontend writes `sort` to the URL (omitted when RELEVANCE).
3. Backend maps the key to a Spring `Sort`.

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

Indexes support sorting: `books_price_idx`, `books_published_date_idx`, `books_average_rating_idx`, `books_copies_sold_idx`.

## 9. Frontend Integration

`FilterRow` sort select (`aria-label="Sort books by"`).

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

GIVEN books with different prices
WHEN GET /api/v1/books?sort=PRICE_ASC is called
THEN results are in ascending price order

GIVEN any books
WHEN GET /api/v1/books?sort=BEST_RATED is called
THEN results are in descending averageRating order

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-SEARCH-002

## 16. Traceability

- Specification ID: SPEC-SEARCH-003
- Requirement IDs: FR-SEARCH-003.1, FR-SEARCH-003.2, FR-SEARCH-003.3, BR-SEARCH-003.1, BR-SEARCH-003.2
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`; `backend/src/main/java/com/bookworm/catalog/dto/BookSummaryResponse.java`
- Frontend source files: `frontend/src/features/catalogue/CataloguePage.tsx`; `frontend/src/components/FilterRow.tsx`; `frontend/src/api/catalog.ts`
- API endpoints: `GET /api/v1/books` → `CatalogController#listBooks`
- Entities and tables: `Book` → `books` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. The backend supports five sort keys but the frontend "Highest Rated" option sends `RATING`, which the backend does not recognise

## 18. Constraints and Limitations

- "Highest Rated" in the UI does not produce a rating sort (see D-04).
- Ties are not broken by a secondary key.
