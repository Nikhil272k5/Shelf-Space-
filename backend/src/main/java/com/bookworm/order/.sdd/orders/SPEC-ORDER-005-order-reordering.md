# SPEC-ORDER-005: Order Reordering

## 1. Specification Metadata

- Specification ID: SPEC-ORDER-005
- Feature Name: Order Reordering
- Domain: ORDER
- Version: 1.0
- Status: Partially Implemented
- Priority: Low
- Related Specifications: SPEC-ORDER-002, SPEC-CART-003
- Related Tasks: TASK-ORDER-005

## 2. Purpose

Adds the items of a past order to the active cart.

## 3. Scope

### In Scope
- `POST /api/v1/orders/{orderNumber}/reorder`.
- The "Buy It Again" button.

### Out of Scope
- Cart item rules (SPEC-CART-003).

## 4. Functional Requirements

- **FR-ORDER-005.1** — The system shall expose `POST /api/v1/orders/{orderNumber}/reorder` with optional `X-Session-Key` header.
- **FR-ORDER-005.2** — The system shall return 404 if the order is missing or not owned by the caller.
- **FR-ORDER-005.3** — For each order item whose book exists, is active and has stock > 0 the system shall add the item to the cart with quantity `min(orderQty, stock)`; a `ConflictException` for an item is ignored.
- **FR-ORDER-005.4** — The system shall return the resulting `CartResponse`.
- **FR-ORDER-005.5** — "Buy It Again" in `MyOrdersPage` shall add each item with `cartApi.addItem` and navigate to `/cart`.

## 5. Business Rules

- **BR-ORDER-005.1** — Current book prices are used, not the order's snapshot prices.
- **BR-ORDER-005.2** — Items that are inactive or out of stock are silently skipped.
- **BR-ORDER-005.3** — The frontend flow does not call the reorder endpoint and `orderApi` has no reorder function (D-16).

## 6. User Workflow

1. User clicks "Buy It Again".
2. Frontend loops over the order items calling add-to-cart.
3. Frontend navigates to the cart page.

## 7. API Specification

### POST `/api/v1/orders/{orderNumber}/reorder`
- Controller method: `OrderController.reorder`
- Authentication: Bearer JWT
- Request headers: `X-Session-Key` (optional)
- Request: None
- Response: `CartResponse`
- Status codes: 200; 401; 404
- Validation: None declared

## 8. Data Model

Reads `orders`/`order_items`; writes `cart_items`.

## 9. Frontend Integration

`MyOrdersPage` "Buy It Again" button (does not use the endpoint).

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/controller/OrderController.java` — Order REST endpoints under `/api/v1`.
- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — Order business logic.
- `backend/src/main/java/com/bookworm/order/entity/Order.java` — JPA entity `orders` with `Status` enum.
- `backend/src/main/java/com/bookworm/order/entity/OrderItem.java` — JPA entity `order_items`.
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java` — Order queries.
- `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java` — Response record with nested `OrderItemResponse`.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — `addItem` and `getOrCreateCart`.

## 11. Error Handling

404; 401.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a past order whose books are in stock
WHEN POST .../reorder is called
THEN the cart contains those books with quantities capped to stock

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-ORDER-002
- SPEC-CART-003

## 16. Traceability

- Specification ID: SPEC-ORDER-005
- Requirement IDs: FR-ORDER-005.1, FR-ORDER-005.2, FR-ORDER-005.3, FR-ORDER-005.4, FR-ORDER-005.5, BR-ORDER-005.1, BR-ORDER-005.2, BR-ORDER-005.3
- Backend source files: `backend/src/main/java/com/bookworm/order/controller/OrderController.java`; `backend/src/main/java/com/bookworm/order/service/OrderService.java`; `backend/src/main/java/com/bookworm/order/entity/Order.java`; `backend/src/main/java/com/bookworm/order/entity/OrderItem.java`; `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`; `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java`; `backend/src/main/java/com/bookworm/cart/service/CartService.java`
- Frontend source files: `frontend/src/features/order/MyOrdersPage.tsx`; `frontend/src/api/endpoints.ts`
- API endpoints: `POST /api/v1/orders/{orderNumber}/reorder` → `OrderController#reorder`
- Entities and tables: `OrderItem` → `order_items` (V1__schema.sql); `CartItem` → `cart_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. Backend endpoint exists; the frontend does not call it

## 18. Constraints and Limitations

- Endpoint unused by the shipped UI.
