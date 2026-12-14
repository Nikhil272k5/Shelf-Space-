# SPEC-CART-005: Remove Cart Item

## 1. Specification Metadata

- Specification ID: SPEC-CART-005
- Feature Name: Remove Cart Item
- Domain: CART
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-CART-004, SPEC-CART-007
- Related Tasks: TASK-CART-005

## 2. Purpose

Deletes a line from the cart.

## 3. Scope

### In Scope
- `DELETE /api/v1/cart/items/{itemId}`.

### Out of Scope
- None

## 4. Functional Requirements

- **FR-CART-005.1** — The system shall expose `DELETE /api/v1/cart/items/{itemId}` and return the updated `CartResponse`.
- **FR-CART-005.2** — The system shall return 404 for an unknown item and apply the ownership check (SPEC-CART-007).

## 5. Business Rules

- None identified in source code beyond the functional requirements above.

## 6. User Workflow

1. User clicks remove.
2. `CartContext.removeItem` calls DELETE.
3. Backend deletes the line and returns the cart.

## 7. API Specification

### DELETE `/api/v1/cart/items/{itemId}`
- Controller method: `CartController.removeItem`
- Authentication: Public (permitAll); ownership by JWT or session key
- Request headers: `X-Session-Key` (guest identity, optional), `Authorization: Bearer` (optional)
- Request: None
- Response: `CartResponse`
- Status codes: 200; 404; 422
- Validation: None declared

## 8. Data Model

Deletes from `cart_items`.

## 9. Frontend Integration

`CartPage` remove button.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/cart/controller/CartController.java` — Cart REST endpoints under `/api/v1/cart`.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — Cart business logic.
- `backend/src/main/java/com/bookworm/cart/entity/Cart.java` — JPA entity for `carts` (extends `AuditableEntity`).
- `backend/src/main/java/com/bookworm/cart/entity/CartItem.java` — JPA entity for `cart_items`.
- `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java` — Cart lookups by user/status and session key/status.
- `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java` — Item lookups and `deleteByCart`.
- `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java` — Cart response record with nested `CartItemResponse`.

## 11. Error Handling

404 item; 422 ownership failure.

## 12. Security Considerations

Ownership check.

## 13. Acceptance Criteria

GIVEN an item in the caller's cart
WHEN DELETE /api/v1/cart/items/{id} is called
THEN the item no longer appears in the returned cart

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CART-007

## 16. Traceability

- Specification ID: SPEC-CART-005
- Requirement IDs: FR-CART-005.1, FR-CART-005.2
- Backend source files: `backend/src/main/java/com/bookworm/cart/controller/CartController.java`; `backend/src/main/java/com/bookworm/cart/service/CartService.java`; `backend/src/main/java/com/bookworm/cart/entity/Cart.java`; `backend/src/main/java/com/bookworm/cart/entity/CartItem.java`; `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java`; `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java`; `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java`
- Frontend source files: `frontend/src/context/CartContext.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/features/cart/CartPage.tsx`; `frontend/src/types/index.ts`
- API endpoints: `DELETE /api/v1/cart/items/{itemId}` → `CartController#removeItem`
- Entities and tables: `Cart` → `carts` (V1__schema.sql); `CartItem` → `cart_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Returns 200 with a body rather than 204.
