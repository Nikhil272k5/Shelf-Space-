# SPEC-FOLLOW-003: List Followed Authors (My Writers)

## 1. Specification Metadata

- Specification ID: SPEC-FOLLOW-003
- Feature Name: List Followed Authors (My Writers)
- Domain: FOLLOW
- Version: 1.0
- Status: Partially Implemented
- Priority: Low
- Related Specifications: SPEC-FOLLOW-001, SPEC-FOLLOW-002, SPEC-SEC-001
- Related Tasks: TASK-FOLLOW-003

## 2. Purpose

Shows the authors the user follows, with their bios and a link to their books.

## 3. Scope

### In Scope
- `GET /api/v1/authors/followed`.
- `MyWritersPage`.

### Out of Scope
- Author profile (SPEC-CAT-005).

## 4. Functional Requirements

- **FR-FOLLOW-003.1** — The system shall expose `GET /api/v1/authors/followed` returning a list of `AuthorDetailResponse` with `followed` = true and the author's active books.
- **FR-FOLLOW-003.2** — `MyWritersPage` shall show "No authors followed yet" with a link to the catalogue when the list is empty, and otherwise a card per author with photo, name, city, bio and a link to `/catalogue?q=<author name>`.

## 5. Business Rules

- **BR-FOLLOW-003.1** — `GET /authors/**` is permitAll in `SecurityConfig`, so the endpoint is reachable without a token; the controller then dereferences the null principal and a `NullPointerException` results (500 via the catch-all handler) `[runtime result NOT VERIFIED IN SOURCE CODE]`.
- **BR-FOLLOW-003.2** — The frontend route `/writers` is wrapped by `ProtectedRoute` (SPEC-UI-002).
- **BR-FOLLOW-003.3** — The service issues one author query and one book query per followed author (N+1 pattern).

## 6. User Workflow

1. User opens My Writers.
2. Frontend loads the list.
3. User may unfollow or browse books.

## 7. API Specification

### GET `/api/v1/authors/followed`
- Controller method: `CatalogController.listFollowedAuthors`
- Authentication: Declared permitAll by the URL rule but needs a principal in practice
- Request headers: None specific
- Request: None
- Response: `AuthorDetailResponse[]`
- Status codes: 200; 500 when anonymous
- Validation: None declared

## 8. Data Model

Reads `author_follows`, `authors`, `books`.

## 9. Frontend Integration

`MyWritersPage`; React Query key `followedAuthors`.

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

GIVEN a user following two authors
WHEN GET /api/v1/authors/followed is called with a JWT
THEN two authors are returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-FOLLOW-001

## 16. Traceability

- Specification ID: SPEC-FOLLOW-003
- Requirement IDs: FR-FOLLOW-003.1, FR-FOLLOW-003.2, BR-FOLLOW-003.1, BR-FOLLOW-003.2, BR-FOLLOW-003.3
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/entity/Author.java`; `backend/src/main/java/com/bookworm/catalog/dto/AuthorDetailResponse.java`
- Frontend source files: `frontend/src/api/catalog.ts`; `frontend/src/types/index.ts`; `frontend/src/features/writers/MyWritersPage.tsx`
- API endpoints: `GET /api/v1/authors/followed` → `CatalogController#listFollowedAuthors`
- Entities and tables: `(join table, no entity)` → `author_follows` (V1__schema.sql); `Author` → `authors` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. Works for authenticated users; the route is under a permitAll rule so an anonymous call fails with a server error (D-07)

## 18. Constraints and Limitations

- Anonymous behaviour is D-07.
