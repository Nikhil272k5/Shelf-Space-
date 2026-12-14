# TASK-CART-003: Add Cart Item — Documentation

## 1. Task Information

- Task ID: TASK-CART-003
- Related Specification: SPEC-CART-003
- Domain: CART
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CART-003 (Add Cart Item). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Adds a quantity of a book to the caller's cart, accumulating if the book is already present.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/cart/controller/CartController.java` — Cart REST endpoints under `/api/v1/cart`.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — Cart business logic.
- `backend/src/main/java/com/bookworm/cart/entity/Cart.java` — JPA entity for `carts` (extends `AuditableEntity`).
- `backend/src/main/java/com/bookworm/cart/entity/CartItem.java` — JPA entity for `cart_items`.
- `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java` — Cart lookups by user/status and session key/status.
- `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java` — Item lookups and `deleteByCart`.
- `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java` — Cart response record with nested `CartItemResponse`.

## 4. Requirements Covered

- FR-CART-003.1
- FR-CART-003.2
- FR-CART-003.3
- FR-CART-003.4
- FR-CART-003.5
- BR-CART-003.1
- BR-CART-003.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/cart/controller/CartController.java`
- `backend/src/main/java/com/bookworm/cart/service/CartService.java`
- `backend/src/main/java/com/bookworm/cart/entity/Cart.java`
- `backend/src/main/java/com/bookworm/cart/entity/CartItem.java`
- `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java`
- `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java`
- `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java`
- `frontend/src/context/CartContext.tsx`
- `frontend/src/api/endpoints.ts`
- `frontend/src/features/cart/CartPage.tsx`
- `frontend/src/types/index.ts`
- `frontend/src/components/BookCard.tsx`
- `frontend/src/features/product/ProductDetailPage.tsx`

### Newly created documentation files
- `.sdd/specs/05-shopping-cart/SPEC-CART-003-add-cart-item.md`
- `.sdd/tasks/TASK-CART-003-add-cart-item-documentation.md`

## 6. Execution Workflow

1. User clicks "Add to cart" on a card or detail page.
2. `CartContext.addItem` ensures a session key and calls the API.
3. Backend resolves the cart (SPEC-CART-001/002), validates the book and stock, saves the line.
4. Frontend stores the returned cart; header badge updates.

## 7. Acceptance Criteria

- SPEC-CART-003 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CART-003 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CART-003 matches the code.
2. Compare the endpoints in SPEC-CART-003 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-CART-003 (`.sdd/specs/05-shopping-cart/SPEC-CART-003-add-cart-item.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
