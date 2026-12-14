# SPEC-CAT-005: Related Books

## 1. Specification Metadata

- Specification ID: SPEC-CAT-005
- Feature Name: Related Books
- Domain: CAT
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-CAT-001, SPEC-REC-001
- Related Tasks: TASK-CAT-005

## 2. Purpose

Suggests books related to a given book, using curated relations first and category-based fallback.

## 3. Scope

### In Scope
- `GET /api/v1/books/{id}/related`.

### Out of Scope
- Personalised recommendations (SPEC-REC-001).

## 4. Functional Requirements

- **FR-CAT-005.1** — The system shall expose `GET /api/v1/books/{id}/related?size=` (default 5) returning `BookSummaryResponse[]`.
- **FR-CAT-005.2** — The system shall first return active books linked in `book_related` up to `size`.
- **FR-CAT-005.3** — If fewer than `size` results exist the system shall append active books sharing a category with the source book (excluding itself and those already returned), ordered by average rating descending.

## 5. Business Rules

- **BR-CAT-005.1** — The fallback runs only when the source book has at least one category.

## 6. User Workflow

1. Product detail page loads.
2. Frontend calls `catalogApi.getRelatedBooks(id, size)`.
3. Backend fetches curated relations then fills with category matches.

## 7. API Specification

### GET `/api/v1/books/{id}/related`
- Controller method: `CatalogController.getRelatedBooks`
- Authentication: Public
- Request headers: None specific
- Request: Path `id`; query `size` default 5
- Response: `BookSummaryResponse[]`
- Status codes: 200; 404 only if fallback is needed and the book id is unknown
- Validation: None declared

## 8. Data Model

Table `book_related` (composite PK, CHECK book_id <> related_book_id) read through a native query; categories via `book_categories`.

## 9. Frontend Integration

`ProductDetailPage` "Related Reads".

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — Public catalogue endpoints under `/api/v1`.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — Catalogue queries, mapping to DTOs.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — `findRelatedBooks` (native), `findByCategoriesExcluding`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Public read.

## 13. Acceptance Criteria

GIVEN a book with curated relations
WHEN GET /api/v1/books/{id}/related is called
THEN curated books are returned first

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CAT-001

## 16. Traceability

- Specification ID: SPEC-CAT-005
- Requirement IDs: FR-CAT-005.1, FR-CAT-005.2, FR-CAT-005.3, BR-CAT-005.1
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`
- Frontend source files: `frontend/src/features/product/ProductDetailPage.tsx`; `frontend/src/api/catalog.ts`
- API endpoints: `GET /api/v1/books/{id}/related` → `CatalogController#getRelatedBooks`
- Entities and tables: `(no entity; native query)` → `book_related` (V1__schema.sql; V3__seed_data.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- `book_related` has no JPA entity; it is accessed with native SQL.
