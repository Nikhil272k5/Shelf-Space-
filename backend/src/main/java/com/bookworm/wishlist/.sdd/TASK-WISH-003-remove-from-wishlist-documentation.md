# TASK-WISH-003: Remove Book from Wishlist — Documentation

## 1. Task Information

- Task ID: TASK-WISH-003
- Related Specification: SPEC-WISH-003
- Domain: WISH
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-WISH-003 (Remove Book from Wishlist). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Removes a saved book.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/wishlist/controller/WishlistController.java` — Wishlist REST endpoints under `/api/v1/wishlist`.
- `backend/src/main/java/com/bookworm/wishlist/service/WishlistService.java` — Wishlist business logic.
- `backend/src/main/java/com/bookworm/wishlist/entity/Wishlist.java` — Entity `wishlists`.
- `backend/src/main/java/com/bookworm/wishlist/entity/WishlistItem.java` — Entity `wishlist_items`.
- `backend/src/main/java/com/bookworm/wishlist/repository/WishlistRepository.java` — `findByUser`.
- `backend/src/main/java/com/bookworm/wishlist/repository/WishlistItemRepository.java` — `existsByWishlistAndBook`, `deleteByWishlistAndBook`.

## 4. Requirements Covered

- FR-WISH-003.1
- FR-WISH-003.2
- FR-WISH-003.3
- BR-WISH-003.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/wishlist/controller/WishlistController.java`
- `backend/src/main/java/com/bookworm/wishlist/service/WishlistService.java`
- `backend/src/main/java/com/bookworm/wishlist/entity/Wishlist.java`
- `backend/src/main/java/com/bookworm/wishlist/entity/WishlistItem.java`
- `backend/src/main/java/com/bookworm/wishlist/repository/WishlistRepository.java`
- `backend/src/main/java/com/bookworm/wishlist/repository/WishlistItemRepository.java`
- `frontend/src/features/wishlist/WishlistPage.tsx`
- `frontend/src/api/endpoints.ts`
- `frontend/src/types/index.ts`
- `frontend/src/features/product/ProductDetailPage.tsx`

### Newly created documentation files
- `.sdd/specs/12-wishlist/SPEC-WISH-003-remove-from-wishlist.md`
- `.sdd/tasks/TASK-WISH-003-remove-from-wishlist-documentation.md`

## 6. Execution Workflow

1. User clicks remove.
2. Frontend calls the delete endpoint and refreshes the list.

## 7. Acceptance Criteria

- SPEC-WISH-003 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-WISH-003 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-WISH-003 matches the code.
2. Compare the endpoints in SPEC-WISH-003 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-WISH-003 (`.sdd/specs/12-wishlist/SPEC-WISH-003-remove-from-wishlist.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
