# SPEC-FOLLOW-001: Follow Author

## 1. Specification Metadata

- Specification ID: SPEC-FOLLOW-001
- Feature Name: Follow Author
- Domain: FOLLOW
- Version: 1.0
- Status: Implemented
- Priority: Low
- Related Specifications: SPEC-FOLLOW-002, SPEC-FOLLOW-003, SPEC-CAT-005
- Related Tasks: TASK-FOLLOW-001

## 2. Purpose

Lets an authenticated user follow an author.

## 3. Scope

### In Scope
- `POST /api/v1/authors/{id}/follow`.
- The "Follow Author" button on the product page.

### Out of Scope
- Unfollow and listing.

## 4. Functional Requirements

- **FR-FOLLOW-001.1** — The system shall expose `POST /api/v1/authors/{id}/follow` returning 204.
- **FR-FOLLOW-001.2** — The system shall return 404 if the author id is unknown.
- **FR-FOLLOW-001.3** — The system shall return 409 "Already following this author" if the pair already exists.
- **FR-FOLLOW-001.4** — Otherwise the system shall insert `(user_id, author_id)` into `author_follows` using a native `INSERT … ON CONFLICT DO NOTHING`.
- **FR-FOLLOW-001.5** — The author profile response shall carry `followed` = true for a following user.

## 5. Business Rules

- **BR-FOLLOW-001.1** — The native SQL uses `ON CONFLICT`, which is PostgreSQL syntax; whether the H2 profile accepts it is `[NOT VERIFIED IN SOURCE CODE]`.
- **BR-FOLLOW-001.2** — Primary key `(user_id, author_id)` prevents duplicates.

## 6. User Workflow

1. User clicks "Follow Author".
2. Frontend posts to the follow endpoint.
3. Frontend invalidates `followedAuthors` and the book query.

## 7. API Specification

### POST `/api/v1/authors/{id}/follow`
- Controller method: `CatalogController.followAuthor`
- Authentication: Bearer JWT (the path is under the permitAll GET rule only for GET; POST requires authentication)
- Request headers: None specific
- Request: None
- Response: Empty body
- Status codes: 204; 401; 404; 409
- Validation: None declared

## 8. Data Model

Table `author_follows` (composite PK, FKs with ON DELETE CASCADE, `followed_at`).

## 9. Frontend Integration

`ProductDetailPage` `followMutation` switching between follow and unfollow on `author.followed`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — Follow endpoints in the catalogue controller.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — Follow logic using native SQL on `author_follows`.
- `backend/src/main/java/com/bookworm/catalog/entity/Author.java` — Author entity.
- `backend/src/main/java/com/bookworm/catalog/dto/AuthorDetailResponse.java` — Response record with the `followed` flag.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Identity from the JWT principal.

## 13. Acceptance Criteria

GIVEN an authenticated user not following author 3
WHEN POST /api/v1/authors/3/follow is called
THEN HTTP 204 is returned and a row exists

GIVEN the user already follows the author
WHEN the call is repeated
THEN HTTP 409 is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CAT-005

## 16. Traceability

- Specification ID: SPEC-FOLLOW-001
- Requirement IDs: FR-FOLLOW-001.1, FR-FOLLOW-001.2, FR-FOLLOW-001.3, FR-FOLLOW-001.4, FR-FOLLOW-001.5, BR-FOLLOW-001.1, BR-FOLLOW-001.2
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/entity/Author.java`; `backend/src/main/java/com/bookworm/catalog/dto/AuthorDetailResponse.java`
- Frontend source files: `frontend/src/api/catalog.ts`; `frontend/src/types/index.ts`; `frontend/src/features/product/ProductDetailPage.tsx`
- API endpoints: `POST /api/v1/authors/{id}/follow` → `CatalogController#followAuthor`
- Entities and tables: `(join table, no entity)` → `author_follows` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No entity class for the join table.
