# SPEC-CART-006: Guest Cart Merge

## 1. Specification Metadata

- Specification ID: SPEC-CART-006
- Feature Name: Guest Cart Merge
- Domain: CART
- Version: 1.0
- Status: Partially Implemented
- Priority: High
- Related Specifications: SPEC-CART-001, SPEC-CART-002, SPEC-AUTH-002
- Related Tasks: TASK-CART-006

## 2. Purpose

After login, moves the guest cart's items into the user's cart so nothing the visitor added is lost.

## 3. Scope

### In Scope
- `POST /api/v1/cart/merge`.
- Frontend trigger in `CartContext`.

### Out of Scope
- None

## 4. Functional Requirements

- **FR-CART-006.1** — The system shall expose `POST /api/v1/cart/merge` with `{sessionKey}` and return the user's `CartResponse`.
- **FR-CART-006.2** — The system shall create the user's cart if none exists.
- **FR-CART-006.3** — For each guest item the system shall add its quantity to a line for the same book in the user cart, otherwise move the line to the user cart.
- **FR-CART-006.4** — The system shall mark the guest cart status MERGED.
- **FR-CART-006.5** — The system shall do nothing to the guest cart if no ACTIVE cart with the key exists.
- **FR-CART-006.6** — The frontend shall call merge whenever `isAuthenticated` becomes true and `bw_session_key` exists, then remove `bw_session_key`; on failure it shall fall back to `fetchCart`.

## 5. Business Rules

- **BR-CART-006.1** — Merged quantities are summed without a stock check.
- **BR-CART-006.2** — Guest cart rows are kept (status MERGED) rather than deleted.

## 6. User Workflow

1. Guest adds items; signs in.
2. `AuthProvider` sets `isAuthenticated`.
3. `CartProvider` posts `{sessionKey}` to `/cart/merge`.
4. Backend merges, marks guest cart MERGED.
5. Frontend replaces its cart and removes the stored session key.

## 7. API Specification

### POST `/api/v1/cart/merge`
- Controller method: `CartController.mergeCarts`
- Authentication: Declared permitAll (`/api/v1/cart/**`) but the controller calls `principal.getUsername()`; an anonymous call would hit a null principal `[NOT VERIFIED IN SOURCE CODE: resulting status]`
- Request headers: None specific
- Request: `CartMergeRequest{sessionKey}` (`@NotBlank`)
- Response: `CartResponse`
- Status codes: 200; 400; 404 user not found
- Validation: None declared

## 8. Data Model

Updates `cart_items.cart_id` and `carts.status`. Constraint `cart_items_cart_book_uk` (cart_id, book_id).

## 9. Frontend Integration

`CartContext` effect on `isAuthenticated`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/cart/controller/CartController.java` — Cart REST endpoints under `/api/v1/cart`.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — Cart business logic.
- `backend/src/main/java/com/bookworm/cart/entity/Cart.java` — JPA entity for `carts` (extends `AuditableEntity`).
- `backend/src/main/java/com/bookworm/cart/entity/CartItem.java` — JPA entity for `cart_items`.
- `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java` — Cart lookups by user/status and session key/status.
- `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java` — Item lookups and `deleteByCart`.
- `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java` — Cart response record with nested `CartItemResponse`.

## 11. Error Handling

404 if the authenticated user cannot be loaded.

## 12. Security Considerations

Any authenticated user who knows a guest session key can absorb that guest cart; the key is the only proof of ownership.

## 13. Acceptance Criteria

GIVEN a guest cart with two items and a signed-in user with an existing line for one of them
WHEN POST /api/v1/cart/merge is called with the guest key
THEN quantities are summed for the shared book, the other book is moved, and the guest cart is MERGED

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CART-001
- SPEC-CART-002
- SPEC-AUTH-002

## 16. Traceability

- Specification ID: SPEC-CART-006
- Requirement IDs: FR-CART-006.1, FR-CART-006.2, FR-CART-006.3, FR-CART-006.4, FR-CART-006.5, FR-CART-006.6, BR-CART-006.1, BR-CART-006.2
- Backend source files: `backend/src/main/java/com/bookworm/cart/controller/CartController.java`; `backend/src/main/java/com/bookworm/cart/service/CartService.java`; `backend/src/main/java/com/bookworm/cart/entity/Cart.java`; `backend/src/main/java/com/bookworm/cart/entity/CartItem.java`; `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java`; `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java`; `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java`
- Frontend source files: `frontend/src/context/CartContext.tsx`; `frontend/src/api/endpoints.ts`
- API endpoints: `POST /api/v1/cart/merge` → `CartController#mergeCarts`
- Entities and tables: `Cart` → `carts` (V1__schema.sql); `CartItem` → `cart_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. Merge works for authenticated callers; the endpoint is under permitAll and dereferences the principal, so anonymous calls fail

## 18. Constraints and Limitations

- Missing authentication enforcement on the path (D-07).
- No stock validation for merged quantity.
