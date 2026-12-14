# SPEC-WISH-002: Add Book to Wishlist

## 1. Specification Metadata

- Specification ID: SPEC-WISH-002
- Feature Name: Add Book to Wishlist
- Domain: WISH
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-WISH-001, SPEC-WISH-004
- Related Tasks: TASK-WISH-002

## 2. Purpose

Saves a book to the user's wishlist.

## 3. Scope

### In Scope
- `POST /api/v1/wishlist/items`.
- The wishlist toggle on the product page.

### Out of Scope
- Removal (SPEC-WISH-003).

## 4. Functional Requirements

- **FR-WISH-002.1** — The system shall expose `POST /api/v1/wishlist/items` taking a JSON object with `bookId`.
- **FR-WISH-002.2** — The system shall return 404 "Book not found" for an unknown book id.
- **FR-WISH-002.3** — The system shall create the wishlist row if none exists and add the item only if it is not already present.
- **FR-WISH-002.4** — The system shall return the updated `{items: […]}`.

## 5. Business Rules

- **BR-WISH-002.1** — Adding an already-saved book is a no-op (idempotent).
- **BR-WISH-002.2** — The request body is a raw `Map<String, Long>` without validation; a missing `bookId` is not handled specifically `[NOT VERIFIED IN SOURCE CODE: resulting status]`.

## 6. User Workflow

1. User clicks "Add to Wishlist" on the product page.
2. Frontend posts the book id.
3. Frontend invalidates the wishlist query.

## 7. API Specification

### POST `/api/v1/wishlist/items`
- Controller method: `WishlistController.addToWishlist`
- Authentication: Bearer JWT
- Request headers: None specific
- Request: `{"bookId": <number>}`
- Response: `{items: BookSummaryResponse[]}`
- Status codes: 200; 401; 404
- Validation: None declared

## 8. Data Model

Inserts into `wishlists` (if absent) and `wishlist_items`.

## 9. Frontend Integration

`ProductDetailPage` `wishlistMutation` chooses add or remove from `book.isWishlisted`.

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

GIVEN a book not yet saved
WHEN POST /api/v1/wishlist/items is called with its id
THEN the response contains the book

GIVEN the same call is repeated
WHEN the call is made again
THEN no duplicate item is created

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-WISH-001

## 16. Traceability

- Specification ID: SPEC-WISH-002
- Requirement IDs: FR-WISH-002.1, FR-WISH-002.2, FR-WISH-002.3, FR-WISH-002.4, BR-WISH-002.1, BR-WISH-002.2
- Backend source files: `backend/src/main/java/com/bookworm/wishlist/controller/WishlistController.java`; `backend/src/main/java/com/bookworm/wishlist/service/WishlistService.java`; `backend/src/main/java/com/bookworm/wishlist/entity/Wishlist.java`; `backend/src/main/java/com/bookworm/wishlist/entity/WishlistItem.java`; `backend/src/main/java/com/bookworm/wishlist/repository/WishlistRepository.java`; `backend/src/main/java/com/bookworm/wishlist/repository/WishlistItemRepository.java`
- Frontend source files: `frontend/src/features/product/ProductDetailPage.tsx`; `frontend/src/api/endpoints.ts`
- API endpoints: `POST /api/v1/wishlist/items` → `WishlistController#addToWishlist`
- Entities and tables: `Wishlist` → `wishlists` (V1__schema.sql); `WishlistItem` → `wishlist_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Returns 200 (not 201) on creation.
