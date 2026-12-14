# SPEC-WISH-003: Remove Book from Wishlist

## 1. Specification Metadata

- Specification ID: SPEC-WISH-003
- Feature Name: Remove Book from Wishlist
- Domain: WISH
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-WISH-001
- Related Tasks: TASK-WISH-003

## 2. Purpose

Removes a saved book.

## 3. Scope

### In Scope
- `DELETE /api/v1/wishlist/items/{bookId}`.
- Remove controls on the wishlist and product pages.

### Out of Scope
- Adding (SPEC-WISH-002).

## 4. Functional Requirements

- **FR-WISH-003.1** — The system shall expose `DELETE /api/v1/wishlist/items/{bookId}`.
- **FR-WISH-003.2** — The system shall return 404 for an unknown book id.
- **FR-WISH-003.3** — The system shall delete the matching item if the user has a wishlist and return the updated `{items: […]}`; removing a book that is not saved is not an error.

## 5. Business Rules

- **BR-WISH-003.1** — `WishlistPage` calls the removal both through a `useMutation` and an inline handler that awaits `removeFromWishlist` and then invalidates the query.

## 6. User Workflow

1. User clicks remove.
2. Frontend calls the delete endpoint and refreshes the list.

## 7. API Specification

### DELETE `/api/v1/wishlist/items/{bookId}`
- Controller method: `WishlistController.removeFromWishlist`
- Authentication: Bearer JWT
- Request headers: None specific
- Request: None
- Response: `{items: BookSummaryResponse[]}`
- Status codes: 200; 401; 404
- Validation: None declared

## 8. Data Model

Deletes from `wishlist_items`.

## 9. Frontend Integration

`WishlistPage` remove button (aria-label "Remove from wishlist"); `ProductDetailPage` toggle.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/wishlist/controller/WishlistController.java` — Wishlist REST endpoints under `/api/v1/wishlist`.
- `backend/src/main/java/com/bookworm/wishlist/service/WishlistService.java` — Wishlist business logic.
- `backend/src/main/java/com/bookworm/wishlist/entity/Wishlist.java` — Entity `wishlists`.
- `backend/src/main/java/com/bookworm/wishlist/entity/WishlistItem.java` — Entity `wishlist_items`.
- `backend/src/main/java/com/bookworm/wishlist/repository/WishlistRepository.java` — `findByUser`.
- `backend/src/main/java/com/bookworm/wishlist/repository/WishlistItemRepository.java` — `existsByWishlistAndBook`, `deleteByWishlistAndBook`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a saved book
WHEN DELETE /api/v1/wishlist/items/{bookId} is called
THEN the book is absent from the returned list

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-WISH-001

## 16. Traceability

- Specification ID: SPEC-WISH-003
- Requirement IDs: FR-WISH-003.1, FR-WISH-003.2, FR-WISH-003.3, BR-WISH-003.1
- Backend source files: `backend/src/main/java/com/bookworm/wishlist/controller/WishlistController.java`; `backend/src/main/java/com/bookworm/wishlist/service/WishlistService.java`; `backend/src/main/java/com/bookworm/wishlist/entity/Wishlist.java`; `backend/src/main/java/com/bookworm/wishlist/entity/WishlistItem.java`; `backend/src/main/java/com/bookworm/wishlist/repository/WishlistRepository.java`; `backend/src/main/java/com/bookworm/wishlist/repository/WishlistItemRepository.java`
- Frontend source files: `frontend/src/features/wishlist/WishlistPage.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`; `frontend/src/features/product/ProductDetailPage.tsx`
- API endpoints: `DELETE /api/v1/wishlist/items/{bookId}` → `WishlistController#removeFromWishlist`
- Entities and tables: `Wishlist` → `wishlists` (V1__schema.sql); `WishlistItem` → `wishlist_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- None identified beyond the cross-cutting items in `.sdd/IMPLEMENTATION_BASELINE.md`.
