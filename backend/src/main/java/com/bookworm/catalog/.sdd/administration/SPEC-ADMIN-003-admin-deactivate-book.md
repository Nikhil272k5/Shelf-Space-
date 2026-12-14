# SPEC-ADMIN-003: Admin: Deactivate Book

## 1. Specification Metadata

- Specification ID: SPEC-ADMIN-003
- Feature Name: Admin: Deactivate Book
- Domain: ADMIN
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-ADMIN-001, SPEC-CAT-002
- Related Tasks: TASK-ADMIN-003

## 2. Purpose

Soft-deletes a book so that it disappears from the public catalogue.

## 3. Scope

### In Scope
- `DELETE /api/v1/admin/books/{id}`.

### Out of Scope
- Hard deletion.

## 4. Functional Requirements

- **FR-ADMIN-003.1** — The system shall expose `DELETE /api/v1/admin/books/{id}` restricted to ADMIN and respond 204.
- **FR-ADMIN-003.2** — The system shall return 404 if the id is unknown.
- **FR-ADMIN-003.3** — The system shall set `is_active` to false and save; the row is not deleted.

## 5. Business Rules

- **BR-ADMIN-003.1** — Active-only queries (catalogue, detail by slug, recommendations, related) exclude deactivated books; existing orders and carts keep their references.
- **BR-ADMIN-003.2** — Existing cart items for a deactivated book are not removed `[NOT VERIFIED IN SOURCE CODE]`.

## 6. User Workflow

1. Admin calls the endpoint.
2. Backend flips the flag.

## 7. API Specification

### DELETE `/api/v1/admin/books/{id}`
- Controller method: `AdminController.deactivateBook`
- Authentication: Bearer JWT with role ADMIN
- Request headers: None specific
- Request: None
- Response: Empty body
- Status codes: 204; 401; 403; 404
- Validation: None declared

## 8. Data Model

Updates `books.is_active`.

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

GIVEN an active book
WHEN DELETE /api/v1/admin/books/{id} is called by an admin
THEN HTTP 204 is returned and the book no longer appears in `GET /books`

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-ADMIN-001

## 16. Traceability

- Specification ID: SPEC-ADMIN-003
- Requirement IDs: FR-ADMIN-003.1, FR-ADMIN-003.2, FR-ADMIN-003.3, BR-ADMIN-003.1, BR-ADMIN-003.2
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java`; `backend/src/main/java/com/bookworm/catalog/dto/BookWriteRequest.java`; `backend/src/main/java/com/bookworm/catalog/entity/Book.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`
- Frontend source files: None
- API endpoints: `DELETE /api/v1/admin/books/{id}` → `AdminController#deactivateBook`
- Entities and tables: `Book` → `books` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- None identified beyond the cross-cutting items in `.sdd/IMPLEMENTATION_BASELINE.md`.
