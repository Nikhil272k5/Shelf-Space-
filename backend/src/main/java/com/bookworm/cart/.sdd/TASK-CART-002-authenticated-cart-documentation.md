# TASK-CART-002: Authenticated Cart — Documentation

## 1. Task Information

- Task ID: TASK-CART-002
- Related Specification: SPEC-CART-002
- Domain: CART
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CART-002 (Authenticated Cart). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Gives each signed-in user one persistent ACTIVE cart tied to their account.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/cart/controller/CartController.java` — Cart REST endpoints under `/api/v1/cart`.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — Cart business logic.
- `backend/src/main/java/com/bookworm/cart/entity/Cart.java` — JPA entity for `carts` (extends `AuditableEntity`).
- `backend/src/main/java/com/bookworm/cart/entity/CartItem.java` — JPA entity for `cart_items`.
- `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java` — Cart lookups by user/status and session key/status.
- `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java` — Item lookups and `deleteByCart`.
- `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java` — Cart response record with nested `CartItemResponse`.
- `backend/src/main/java/com/bookworm/member/repository/UserRepository.java` — User lookup by email.

## 4. Requirements Covered

- FR-CART-002.1
- FR-CART-002.2
- FR-CART-002.3
- BR-CART-002.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/cart/controller/CartController.java`
- `backend/src/main/java/com/bookworm/cart/service/CartService.java`
- `backend/src/main/java/com/bookworm/cart/entity/Cart.java`
- `backend/src/main/java/com/bookworm/cart/entity/CartItem.java`
- `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java`
- `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java`
- `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java`
- `backend/src/main/java/com/bookworm/member/repository/UserRepository.java`
- `frontend/src/context/CartContext.tsx`
- `frontend/src/api/endpoints.ts`
- `frontend/src/features/cart/CartPage.tsx`
- `frontend/src/types/index.ts`

### Newly created documentation files
- `.sdd/specs/05-shopping-cart/SPEC-CART-002-authenticated-cart.md`
- `.sdd/tasks/TASK-CART-002-authenticated-cart-documentation.md`

## 6. Execution Workflow

1. User signs in.
2. `CartProvider` merges the guest cart (SPEC-CART-006) or fetches the cart.
3. All later cart calls resolve the user's cart from the JWT.

## 7. Acceptance Criteria

- SPEC-CART-002 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CART-002 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CART-002 matches the code.
2. Compare the endpoints in SPEC-CART-002 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-CART-002 (`.sdd/specs/05-shopping-cart/SPEC-CART-002-authenticated-cart.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
