# SPEC-WISH-001: View Wishlist

## 1. Specification Metadata

- Specification ID: SPEC-WISH-001
- Feature Name: View Wishlist
- Domain: WISH
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-WISH-002, SPEC-WISH-003
- Related Tasks: TASK-WISH-001

## 2. Purpose

Shows the books saved by the authenticated user.

## 3. Scope

### In Scope
- `GET /api/v1/wishlist`.
- `WishlistPage` at `/wishlist`.

### Out of Scope
- Adding and removing (SPEC-WISH-002/003).

## 4. Functional Requirements

- **FR-WISH-001.1** — The system shall expose `GET /api/v1/wishlist` for authenticated users.
- **FR-WISH-001.2** — The system shall return `{ "items": [BookSummaryResponse…] }`; when the user has no wishlist row the list is empty.
- **FR-WISH-001.3** — `WishlistPage` shall show "Your wishlist is empty" when there are no items and otherwise the items with a remove control.

## 5. Business Rules

- **BR-WISH-001.1** — The wishlist is created lazily on first add.
- **BR-WISH-001.2** — Books are returned regardless of their active flag `[NOT VERIFIED IN SOURCE CODE: filtering]`.

## 6. User Workflow

1. User opens the wishlist from the header or footer.
2. Frontend loads `wishlistApi.getWishlist`.
3. Items are displayed.

## 7. API Specification

### GET `/api/v1/wishlist`
- Controller method: `WishlistController.getWishlist`
- Authentication: Bearer JWT
- Request headers: None specific
- Request: None
- Response: `{items: BookSummaryResponse[]}`
- Status codes: 200; 401
- Validation: None declared

## 8. Data Model

Reads `wishlists` (unique per user) and `wishlist_items` (unique per wishlist and book).

## 9. Frontend Integration

`WishlistPage` (protected route) with React Query key `['wishlist']`; links in `Header` and `Footer`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/wishlist/controller/WishlistController.java` — Wishlist REST endpoints under `/api/v1/wishlist`.
- `backend/src/main/java/com/bookworm/wishlist/service/WishlistService.java` — Wishlist business logic.
- `backend/src/main/java/com/bookworm/wishlist/entity/Wishlist.java` — Entity `wishlists`.
- `backend/src/main/java/com/bookworm/wishlist/entity/WishlistItem.java` — Entity `wishlist_items`.
- `backend/src/main/java/com/bookworm/wishlist/repository/WishlistRepository.java` — `findByUser`.
- `backend/src/main/java/com/bookworm/wishlist/repository/WishlistItemRepository.java` — `existsByWishlistAndBook`, `deleteByWishlistAndBook`.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — `toSummary` mapping.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

User identity from the JWT principal; users can only read their own wishlist.

## 13. Acceptance Criteria

GIVEN a user with two wishlist items
WHEN GET /api/v1/wishlist is called
THEN both books are returned under `items`

GIVEN a user without a wishlist
WHEN the call is made
THEN an empty `items` array is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CAT-001

## 16. Traceability

- Specification ID: SPEC-WISH-001
- Requirement IDs: FR-WISH-001.1, FR-WISH-001.2, FR-WISH-001.3, BR-WISH-001.1, BR-WISH-001.2
- Backend source files: `backend/src/main/java/com/bookworm/wishlist/controller/WishlistController.java`; `backend/src/main/java/com/bookworm/wishlist/service/WishlistService.java`; `backend/src/main/java/com/bookworm/wishlist/entity/Wishlist.java`; `backend/src/main/java/com/bookworm/wishlist/entity/WishlistItem.java`; `backend/src/main/java/com/bookworm/wishlist/repository/WishlistRepository.java`; `backend/src/main/java/com/bookworm/wishlist/repository/WishlistItemRepository.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`
- Frontend source files: `frontend/src/features/wishlist/WishlistPage.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`; `frontend/src/components/Header.tsx`; `frontend/src/components/Footer.tsx`
- API endpoints: `GET /api/v1/wishlist` → `WishlistController#getWishlist`
- Entities and tables: `Wishlist` → `wishlists` (V1__schema.sql); `WishlistItem` → `wishlist_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The unauthenticated call is rejected with 401 by the security chain.
