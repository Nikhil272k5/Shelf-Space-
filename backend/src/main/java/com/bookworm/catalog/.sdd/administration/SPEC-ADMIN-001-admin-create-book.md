# SPEC-ADMIN-001: Admin: Create Book

## 1. Specification Metadata

- Specification ID: SPEC-ADMIN-001
- Feature Name: Admin: Create Book
- Domain: ADMIN
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-ADMIN-002, SPEC-SEC-004, SPEC-CAT-001
- Related Tasks: TASK-ADMIN-001

## 2. Purpose

Allows an administrator to add a book to the catalogue through the API.

## 3. Scope

### In Scope
- `POST /api/v1/admin/books`.

### Out of Scope
- An admin user interface `[NOT IMPLEMENTED]` (SPEC-ADMIN-006).

## 4. Functional Requirements

- **FR-ADMIN-001.1** — The system shall expose `POST /api/v1/admin/books` restricted to role ADMIN and respond 201 with a `BookDetailResponse`.
- **FR-ADMIN-001.2** — The system shall return 404 if the author or publisher id does not exist.
- **FR-ADMIN-001.3** — The system shall derive the slug from the title: lower-case, runs of non a-z0-9 replaced by "-", leading and trailing "-" removed.
- **FR-ADMIN-001.4** — The system shall set `language` to "English" when absent, parse `format` with `Book.Format.valueOf(upper-case)`, and force the book active.
- **FR-ADMIN-001.5** — The system shall assign categories only when `categoryIds` is non-empty.

## 5. Business Rules

- **BR-ADMIN-001.1** — Slug uniqueness is not checked; a duplicate slug would violate the database unique constraint `[resulting HTTP status NOT VERIFIED IN SOURCE CODE]`.
- **BR-ADMIN-001.2** — An unrecognised `format` raises `IllegalArgumentException` and results in HTTP 500 via the catch-all handler.
- **BR-ADMIN-001.3** — The returned detail has `followed` false for the author and `isWishlisted` false.

## 6. User Workflow

1. Admin calls the endpoint with a JWT carrying role ADMIN.
2. Backend validates, resolves author/publisher/categories, saves and returns the detail.

## 7. API Specification

### POST `/api/v1/admin/books`
- Controller method: `AdminController.createBook`
- Authentication: Bearer JWT with role ADMIN
- Request headers: None specific
- Request: `BookWriteRequest{title, authorId, publisherId, categoryIds, description, longDescription, pullQuote, isbn, language, format, price, mrp, coverImageUrl, accentColour, stockQuantity, publishedDate}`
- Response: `BookDetailResponse`
- Status codes: 201; 400; 401; 403; 404; 500 invalid format
- Validation: `title`, `description`, `format` @NotBlank; `authorId`, `publisherId` @NotNull; `price`, `mrp` @NotNull @Positive

## 8. Data Model

Writes `books` and `book_categories`.

## 9. Frontend Integration

No frontend integration (D-19).

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` — Admin endpoints under `/api/v1/admin`; class-level `@PreAuthorize("hasRole('ADMIN')")`.
- `backend/src/main/java/com/bookworm/catalog/dto/BookWriteRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/catalog/entity/Book.java` — Book entity.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — Persistence.
- `backend/src/main/java/com/bookworm/catalog/repository/AuthorRepository.java` — Author lookup.
- `backend/src/main/java/com/bookworm/catalog/repository/PublisherRepository.java` — Publisher lookup.
- `backend/src/main/java/com/bookworm/catalog/repository/CategoryRepository.java` — Category lookup.

## 11. Error Handling

400 validation; 401/403 auth; 404 author or publisher; 500 invalid format.

## 12. Security Considerations

Class-level `@PreAuthorize("hasRole('ADMIN')")` plus URL rule `/admin/**` requires ADMIN.

## 13. Acceptance Criteria

GIVEN an admin JWT and a valid body
WHEN POST /api/v1/admin/books is called
THEN HTTP 201 and the created book are returned

GIVEN a customer JWT
WHEN the call is made
THEN HTTP 403 is returned

GIVEN an unknown authorId
WHEN the call is made
THEN HTTP 404 is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-SEC-004
- SPEC-CAT-001

## 16. Traceability

- Specification ID: SPEC-ADMIN-001
- Requirement IDs: FR-ADMIN-001.1, FR-ADMIN-001.2, FR-ADMIN-001.3, FR-ADMIN-001.4, FR-ADMIN-001.5, BR-ADMIN-001.1, BR-ADMIN-001.2, BR-ADMIN-001.3
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java`; `backend/src/main/java/com/bookworm/catalog/dto/BookWriteRequest.java`; `backend/src/main/java/com/bookworm/catalog/entity/Book.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`; `backend/src/main/java/com/bookworm/catalog/repository/AuthorRepository.java`; `backend/src/main/java/com/bookworm/catalog/repository/PublisherRepository.java`; `backend/src/main/java/com/bookworm/catalog/repository/CategoryRepository.java`
- Frontend source files: None
- API endpoints: `POST /api/v1/admin/books` → `AdminController#createBook`
- Entities and tables: `Book` → `books` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Controller accesses repositories directly (no service layer).
