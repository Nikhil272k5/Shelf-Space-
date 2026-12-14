# SPEC-CAT-004: Author Profile

## 1. Specification Metadata

- Specification ID: SPEC-CAT-004
- Feature Name: Author Profile
- Domain: CAT
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-FOLLOW-001, SPEC-FOLLOW-003
- Related Tasks: TASK-CAT-004

## 2. Purpose

Returns an author's profile with their active books and the caller's follow status.

## 3. Scope

### In Scope
- `GET /api/v1/authors/{slug}`.

### Out of Scope
- Follow/unfollow (SPEC-FOLLOW-001, SPEC-FOLLOW-002).

## 4. Functional Requirements

- **FR-CAT-004.1** — The system shall expose `GET /api/v1/authors/{slug}` returning `AuthorDetailResponse{id, name, slug, bio, photoUrl, city, followed, books[]}`.
- **FR-CAT-004.2** — The system shall return 404 when the slug is unknown.
- **FR-CAT-004.3** — The system shall list the author's active books ordered by published date descending (nulls last).
- **FR-CAT-004.4** — When the caller is authenticated the system shall set `followed` from `author_follows`.

## 5. Business Rules

- None identified in source code beyond the functional requirements above.

## 6. User Workflow

1. User opens a book detail or Writers page.
2. Frontend loads the author by slug.
3. Backend returns the author with books and follow status.

## 7. API Specification

### GET `/api/v1/authors/{slug}`
- Controller method: `CatalogController.getAuthor`
- Authentication: Public (GET `/api/v1/authors/**` permitAll); a Bearer token, when sent, enables `followed`
- Request headers: None specific
- Request: None
- Response: `AuthorDetailResponse`
- Status codes: 200; 404
- Validation: None declared

## 8. Data Model

Entity `Author` → `authors` (unique `slug`); follow state from `author_follows` (native SQL).

## 9. Frontend Integration

`catalogApi.getAuthorBySlug`; `ProductDetailPage` shows the author block.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — Public catalogue endpoints under `/api/v1`.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — Catalogue queries, mapping to DTOs.
- `backend/src/main/java/com/bookworm/catalog/entity/Author.java` — JPA entity.
- `backend/src/main/java/com/bookworm/catalog/repository/AuthorRepository.java` — `findBySlug`.
- `backend/src/main/java/com/bookworm/catalog/dto/AuthorDetailResponse.java` — Response record.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Public read.

## 13. Acceptance Criteria

GIVEN an existing author slug
WHEN GET /api/v1/authors/{slug} is called
THEN the author with their active books is returned

GIVEN an unknown slug
WHEN GET /api/v1/authors/{slug} is called
THEN a 404 is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-FOLLOW-003

## 16. Traceability

- Specification ID: SPEC-CAT-004
- Requirement IDs: FR-CAT-004.1, FR-CAT-004.2, FR-CAT-004.3, FR-CAT-004.4
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/entity/Author.java`; `backend/src/main/java/com/bookworm/catalog/repository/AuthorRepository.java`; `backend/src/main/java/com/bookworm/catalog/dto/AuthorDetailResponse.java`
- Frontend source files: `frontend/src/api/catalog.ts`; `frontend/src/features/product/ProductDetailPage.tsx`
- API endpoints: `GET /api/v1/authors/{slug}` → `CatalogController#getAuthor`
- Entities and tables: `Author` → `authors` (V1__schema.sql; V3__seed_data.sql (25 authors))
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- `GET /api/v1/authors/followed` matches the same permitAll rule (see SPEC-FOLLOW-003).
