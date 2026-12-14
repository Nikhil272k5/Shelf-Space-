# TASK-CART-006: Guest Cart Merge — Documentation

## 1. Task Information

- Task ID: TASK-CART-006
- Related Specification: SPEC-CART-006
- Domain: CART
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CART-006 (Guest Cart Merge). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

After login, moves the guest cart's items into the user's cart so nothing the visitor added is lost.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/cart/controller/CartController.java` — Cart REST endpoints under `/api/v1/cart`.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — Cart business logic.
- `backend/src/main/java/com/bookworm/cart/entity/Cart.java` — JPA entity for `carts` (extends `AuditableEntity`).
- `backend/src/main/java/com/bookworm/cart/entity/CartItem.java` — JPA entity for `cart_items`.
- `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java` — Cart lookups by user/status and session key/status.
- `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java` — Item lookups and `deleteByCart`.
- `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java` — Cart response record with nested `CartItemResponse`.

## 4. Requirements Covered

- FR-CART-006.1
- FR-CART-006.2
- FR-CART-006.3
- FR-CART-006.4
- FR-CART-006.5
- FR-CART-006.6
- BR-CART-006.1
- BR-CART-006.2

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

### Newly created documentation files
- `.sdd/specs/05-shopping-cart/SPEC-CART-006-guest-cart-merge.md`
- `.sdd/tasks/TASK-CART-006-guest-cart-merge-documentation.md`

## 6. Execution Workflow

1. Guest adds items; signs in.
2. `AuthProvider` sets `isAuthenticated`.
3. `CartProvider` posts `{sessionKey}` to `/cart/merge`.
4. Backend merges, marks guest cart MERGED.
5. Frontend replaces its cart and removes the stored session key.

## 7. Acceptance Criteria

- SPEC-CART-006 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CART-006 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CART-006 matches the code.
2. Compare the endpoints in SPEC-CART-006 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-CART-006 (`.sdd/specs/05-shopping-cart/SPEC-CART-006-guest-cart-merge.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Partially Implemented.
