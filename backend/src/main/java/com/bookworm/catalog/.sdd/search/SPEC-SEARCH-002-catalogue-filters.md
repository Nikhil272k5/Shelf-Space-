# SPEC-SEARCH-002: Catalogue Filters

## 1. Specification Metadata

- Specification ID: SPEC-SEARCH-002
- Feature Name: Catalogue Filters
- Domain: SEARCH
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-SEARCH-001, SPEC-SEARCH-003, SPEC-CAT-002, SPEC-CAT-003
- Related Tasks: TASK-SEARCH-002

## 2. Purpose

Narrows the catalogue by category, publisher, language, format and price range.

## 3. Scope

### In Scope
- `categoryId`, `publisherId`, `language`, `format`, `minPrice`, `maxPrice` parameters.
- Frontend filter row and sidebar.

### Out of Scope
- Sorting and paging (SPEC-SEARCH-003/004).

## 4. Functional Requirements

- **FR-SEARCH-002.1** — The system shall filter by `categoryId` through the `book_categories` join.
- **FR-SEARCH-002.2** — The system shall filter by exact `publisherId`, exact `language` (case-sensitive equality), and `format` converted with `Book.Format.valueOf(format.toUpperCase())`.
- **FR-SEARCH-002.3** — The system shall filter price with `price >= minPrice` and `price <= maxPrice` when each is supplied.
- **FR-SEARCH-002.4** — The frontend shall offer languages English, Hindi, Tamil, French; formats Paperback, Hardcover, eBook; and price bands "0-300", "300-600", "600-1000", "1000-".
- **FR-SEARCH-002.5** — `CataloguePage` shall split the `priceRange` value on "-" into `minPrice`/`maxPrice`, and shall resolve `/catalogue/:categorySlug` to a category id from the category tree (roots and first-level children).

## 5. Business Rules

- **BR-SEARCH-002.1** — An unrecognised `format` value results in `IllegalArgumentException` and therefore a 500 response (not a validation error).

## 6. User Workflow

1. User selects filters or a category in the sidebar.
2. Catalogue page writes the filters into the URL.
3. Query is re-run with the new parameters; page resets to 0.
4. Active filters appear as removable chips with a "Clear all" action.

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

Reads `books`, `book_categories`, `categories`, `publishers`. Indexes: `books_language_idx`, `books_format_idx`, `books_price_idx`, `book_categories` PK.

## 9. Frontend Integration

`FilterRow` (language, format, price, publisher), `Sidebar` (categories), `CataloguePage` (URL state, chips).

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — `listBooks` request mapping and defaults.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — `searchBooks`, `resolveSort`, `emptyToNull`.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — JPQL `search` query.
- `backend/src/main/java/com/bookworm/catalog/dto/BookSummaryResponse.java` — Result item record.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Bound parameters only.

## 13. Acceptance Criteria

GIVEN books in several formats
WHEN GET /api/v1/books?format=EBOOK is called
THEN only EBOOK books are returned

GIVEN books priced between 300 and 600
WHEN GET /api/v1/books?minPrice=300&maxPrice=600 is called
THEN only books within the inclusive range are returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CAT-002
- SPEC-CAT-003

## 16. Traceability

- Specification ID: SPEC-SEARCH-002
- Requirement IDs: FR-SEARCH-002.1, FR-SEARCH-002.2, FR-SEARCH-002.3, FR-SEARCH-002.4, FR-SEARCH-002.5, BR-SEARCH-002.1
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`; `backend/src/main/java/com/bookworm/catalog/dto/BookSummaryResponse.java`
- Frontend source files: `frontend/src/features/catalogue/CataloguePage.tsx`; `frontend/src/components/FilterRow.tsx`; `frontend/src/api/catalog.ts`; `frontend/src/components/Sidebar.tsx`
- API endpoints: `GET /api/v1/books` → `CatalogController#listBooks`
- Entities and tables: `Book` → `books` (V1__schema.sql); `Category` → `book_categories` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- A book belonging to several categories is deduplicated by `SELECT DISTINCT`; combined with `JOIN FETCH` and paging, in-memory pagination warnings are possible `[NOT VERIFIED IN SOURCE CODE]`.
- Language options are hard-coded in the frontend.
