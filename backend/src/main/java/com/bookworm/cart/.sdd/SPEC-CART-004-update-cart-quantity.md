# SPEC-CART-004: Update Cart Quantity

## 1. Specification Metadata

- Specification ID: SPEC-CART-004
- Feature Name: Update Cart Quantity
- Domain: CART
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-CART-003, SPEC-CART-005, SPEC-CART-007
- Related Tasks: TASK-CART-004

## 2. Purpose

Changes the quantity of a cart line.

## 3. Scope

### In Scope
- `PATCH /api/v1/cart/items/{itemId}`.

### Out of Scope
- Removal (SPEC-CART-005).

## 4. Functional Requirements

- **FR-CART-004.1** — The system shall expose `PATCH /api/v1/cart/items/{itemId}` with `{quantity}` (minimum 1) and return the updated cart.
- **FR-CART-004.2** — The system shall return 404 when the item does not exist.
- **FR-CART-004.3** — The system shall verify cart ownership (SPEC-CART-007) before changing the quantity.
- **FR-CART-004.4** — The frontend `CartContext.updateItem` shall call `removeItem` instead when the requested quantity is 0 or less.

## 5. Business Rules

- **BR-CART-004.1** — `updateItem` does not re-check available stock (verified in `CartService.updateItem`); a quantity above stock is only rejected at order placement.

## 6. User Workflow

1. User changes the quantity with the stepper.
2. Frontend calls PATCH (or DELETE when ≤ 0).
3. Backend checks ownership and saves.

## 7. API Specification

### PATCH `/api/v1/cart/items/{itemId}`
- Controller method: `CartController.updateItem`
- Authentication: Public (permitAll); ownership by JWT or session key
- Request headers: `X-Session-Key` (guest identity, optional), `Authorization: Bearer` (optional)
- Request: `CartItemPatch{quantity}`
- Response: `CartResponse`
- Status codes: 200; 400; 404; 422 ownership failure
- Validation: `quantity` @Min(1)

## 8. Data Model

Updates `cart_items.quantity`.

## 9. Frontend Integration

`QuantityStepper` in `CartPage` → `CartContext.updateItem`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/cart/controller/CartController.java` — Cart REST endpoints under `/api/v1/cart`.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — Cart business logic.
- `backend/src/main/java/com/bookworm/cart/entity/Cart.java` — JPA entity for `carts` (extends `AuditableEntity`).
- `backend/src/main/java/com/bookworm/cart/entity/CartItem.java` — JPA entity for `cart_items`.
- `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java` — Cart lookups by user/status and session key/status.
- `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java` — Item lookups and `deleteByCart`.
- `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java` — Cart response record with nested `CartItemResponse`.

## 11. Error Handling

404 item; 422 "Cart item does not belong to your cart".

## 12. Security Considerations

Ownership check by user id or session key.

## 13. Acceptance Criteria

GIVEN an item in the caller's cart
WHEN PATCH /api/v1/cart/items/{id} with quantity 3 is called
THEN the line quantity becomes 3

GIVEN an item in someone else's cart
WHEN the PATCH is called
THEN a 422 response is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CART-007

## 16. Traceability

- Specification ID: SPEC-CART-004
- Requirement IDs: FR-CART-004.1, FR-CART-004.2, FR-CART-004.3, FR-CART-004.4, BR-CART-004.1
- Backend source files: `backend/src/main/java/com/bookworm/cart/controller/CartController.java`; `backend/src/main/java/com/bookworm/cart/service/CartService.java`; `backend/src/main/java/com/bookworm/cart/entity/Cart.java`; `backend/src/main/java/com/bookworm/cart/entity/CartItem.java`; `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java`; `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java`; `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java`
- Frontend source files: `frontend/src/context/CartContext.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/features/cart/CartPage.tsx`; `frontend/src/types/index.ts`; `frontend/src/components/QuantityStepper.tsx`
- API endpoints: `PATCH /api/v1/cart/items/{itemId}` → `CartController#updateItem`
- Entities and tables: `Cart` → `carts` (V1__schema.sql); `CartItem` → `cart_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No stock validation on quantity increase.
