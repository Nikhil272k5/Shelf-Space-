# SPEC-ADMIN-002: Admin: Update Book

## 1. Specification Metadata

- Specification ID: SPEC-ADMIN-002
- Feature Name: Admin: Update Book
- Domain: ADMIN
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-ADMIN-001
- Related Tasks: TASK-ADMIN-002

## 2. Purpose

Allows an administrator to change an existing book.

## 3. Scope

### In Scope
- `PUT /api/v1/admin/books/{id}`.

### Out of Scope
- Creation and deactivation.

## 4. Functional Requirements

- **FR-ADMIN-002.1** — The system shall expose `PUT /api/v1/admin/books/{id}` restricted to ADMIN.
- **FR-ADMIN-002.2** — The system shall return 404 if the book id is unknown.
- **FR-ADMIN-002.3** — The system shall apply the same field mapping as creation, including regenerating the slug from the title and setting the book active again.

## 5. Business Rules

- **BR-ADMIN-002.1** — Update is a full overwrite: optional fields absent from the request overwrite stored values with null (language falls back to "English"); stock quantity is overwritten by `stockQuantity` (default 0 when omitted).
- **BR-ADMIN-002.2** — Re-activates a previously deactivated book as a side effect.
- **BR-ADMIN-002.3** — Changing a title changes the slug, which changes the public URL of the book.

## 6. User Workflow

1. Admin sends the full book body.
2. Backend overwrites and saves.

## 7. API Specification

### PUT `/api/v1/admin/books/{id}`
- Controller method: `AdminController.updateBook`
- Authentication: Bearer JWT with role ADMIN
- Request headers: None specific
- Request: `BookWriteRequest{title, authorId, publisherId, categoryIds, description, longDescription, pullQuote, isbn, language, format, price, mrp, coverImageUrl, accentColour, stockQuantity, publishedDate}`
- Response: `BookDetailResponse`
- Status codes: 200; 400; 401; 403; 404; 500 invalid format
- Validation: `title`, `description`, `format` @NotBlank; `authorId`, `publisherId` @NotNull; `price`, `mrp` @NotNull @Positive

## 8. Data Model

Updates `books`, `book_categories`.

## 9. Frontend Integration

No frontend integration.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` — Admin endpoints under `/api/v1/admin`; class-level `@PreAuthorize("hasRole('ADMIN')")`.
- `backend/src/main/java/com/bookworm/catalog/dto/BookWriteRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/catalog/entity/Book.java` — Book entity.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — Persistence.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN an existing book and an admin JWT
WHEN PUT /api/v1/admin/books/{id} is called with a new price
THEN the returned book has the new price

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-ADMIN-001

## 16. Traceability

- Specification ID: SPEC-ADMIN-002
- Requirement IDs: FR-ADMIN-002.1, FR-ADMIN-002.2, FR-ADMIN-002.3, BR-ADMIN-002.1, BR-ADMIN-002.2, BR-ADMIN-002.3
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java`; `backend/src/main/java/com/bookworm/catalog/dto/BookWriteRequest.java`; `backend/src/main/java/com/bookworm/catalog/entity/Book.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`
- Frontend source files: None
- API endpoints: `PUT /api/v1/admin/books/{id}` → `AdminController#updateBook`
- Entities and tables: `Book` → `books` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- None identified beyond the cross-cutting items in `.sdd/IMPLEMENTATION_BASELINE.md`.
