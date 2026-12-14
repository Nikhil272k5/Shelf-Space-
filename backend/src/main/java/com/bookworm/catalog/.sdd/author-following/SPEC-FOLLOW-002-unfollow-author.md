# SPEC-FOLLOW-002: Unfollow Author

## 1. Specification Metadata

- Specification ID: SPEC-FOLLOW-002
- Feature Name: Unfollow Author
- Domain: FOLLOW
- Version: 1.0
- Status: Implemented
- Priority: Low
- Related Specifications: SPEC-FOLLOW-001, SPEC-FOLLOW-003
- Related Tasks: TASK-FOLLOW-002

## 2. Purpose

Lets a user stop following an author.

## 3. Scope

### In Scope
- `DELETE /api/v1/authors/{id}/follow`.
- Unfollow actions on the product and "My Writers" pages.

### Out of Scope
- Follow and listing.

## 4. Functional Requirements

- **FR-FOLLOW-002.1** — The system shall expose `DELETE /api/v1/authors/{id}/follow` returning 204.
- **FR-FOLLOW-002.2** — The system shall run `DELETE FROM author_follows WHERE user_id=? AND author_id=?`; deleting a non-existent follow is not an error and the author id is not checked for existence.
- **FR-FOLLOW-002.3** — `MyWritersPage` shall call this endpoint from its "Unfollow" button and refresh the list.

## 5. Business Rules

- **BR-FOLLOW-002.1** — Idempotent from the caller's point of view.

## 6. User Workflow

1. User clicks Unfollow.
2. Frontend deletes and invalidates queries.

## 7. API Specification

### DELETE `/api/v1/authors/{id}/follow`
- Controller method: `CatalogController.unfollowAuthor`
- Authentication: Bearer JWT
- Request headers: None specific
- Request: None
- Response: Empty body
- Status codes: 204; 401
- Validation: None declared

## 8. Data Model

Deletes from `author_follows`.

## 9. Frontend Integration

`MyWritersPage` and `ProductDetailPage`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — Follow endpoints in the catalogue controller.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — Follow logic using native SQL on `author_follows`.
- `backend/src/main/java/com/bookworm/catalog/entity/Author.java` — Author entity.
- `backend/src/main/java/com/bookworm/catalog/dto/AuthorDetailResponse.java` — Response record with the `followed` flag.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a followed author
WHEN DELETE /api/v1/authors/{id}/follow is called
THEN HTTP 204 is returned and the row is gone

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-FOLLOW-001

## 16. Traceability

- Specification ID: SPEC-FOLLOW-002
- Requirement IDs: FR-FOLLOW-002.1, FR-FOLLOW-002.2, FR-FOLLOW-002.3, BR-FOLLOW-002.1
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/entity/Author.java`; `backend/src/main/java/com/bookworm/catalog/dto/AuthorDetailResponse.java`
- Frontend source files: `frontend/src/api/catalog.ts`; `frontend/src/types/index.ts`; `frontend/src/features/writers/MyWritersPage.tsx`; `frontend/src/features/product/ProductDetailPage.tsx`
- API endpoints: `DELETE /api/v1/authors/{id}/follow` → `CatalogController#unfollowAuthor`
- Entities and tables: `(join table, no entity)` → `author_follows` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- None identified beyond the cross-cutting items in `.sdd/IMPLEMENTATION_BASELINE.md`.
