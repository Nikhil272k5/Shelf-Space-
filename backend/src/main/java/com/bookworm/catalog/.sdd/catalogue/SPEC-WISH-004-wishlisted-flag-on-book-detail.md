# SPEC-WISH-004: Wishlisted Flag on Book Detail

## 1. Specification Metadata

- Specification ID: SPEC-WISH-004
- Feature Name: Wishlisted Flag on Book Detail
- Domain: WISH
- Version: 1.0
- Status: Implemented
- Priority: Low
- Related Specifications: SPEC-WISH-002, SPEC-CAT-002
- Related Tasks: TASK-WISH-004

## 2. Purpose

Tells the product page whether the current user already saved the book.

## 3. Scope

### In Scope
- The `wishlisted` value computed in `CatalogService.getBook`.

### Out of Scope
- Wishlist endpoints.

## 4. Functional Requirements

- **FR-WISH-004.1** — When an authenticated user requests `GET /api/v1/books/{slug}` the system shall set the wishlisted flag to true if the user's wishlist contains the book; otherwise (anonymous, no wishlist, not saved) false.
- **FR-WISH-004.2** — The frontend reads the flag as `book.isWishlisted` and switches the button text between "Add to Wishlist" and "Wishlisted".

## 5. Business Rules

- **BR-WISH-004.1** — The last constructor argument of `BookDetailResponse` carries the flag; the record component is named `isWishlisted` and the frontend type `Book.isWishlisted` uses the same name.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Reads `wishlists`, `wishlist_items`.

## 9. Frontend Integration

`ProductDetailPage` toggle.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — `getBook` computes the flag.
- `backend/src/main/java/com/bookworm/catalog/dto/BookDetailResponse.java` — Response record.
- `backend/src/main/java/com/bookworm/wishlist/repository/WishlistItemRepository.java` — `existsByWishlistAndBook`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a signed-in user who saved a book
WHEN the book detail is requested
THEN the flag is true

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-WISH-002
- SPEC-CAT-002

## 16. Traceability

- Specification ID: SPEC-WISH-004
- Requirement IDs: FR-WISH-004.1, FR-WISH-004.2, BR-WISH-004.1
- Backend source files: `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/dto/BookDetailResponse.java`; `backend/src/main/java/com/bookworm/wishlist/repository/WishlistItemRepository.java`
- Frontend source files: `frontend/src/features/product/ProductDetailPage.tsx`; `frontend/src/types/index.ts`
- API endpoints: `GET /api/v1/books/{slug}` → `CatalogController#getBook`
- Entities and tables: `Wishlist` → `wishlists` (V1__schema.sql); `WishlistItem` → `wishlist_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The detail page is public; the flag is false for anonymous requests.
