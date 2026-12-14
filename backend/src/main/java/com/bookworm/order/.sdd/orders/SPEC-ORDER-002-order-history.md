# SPEC-ORDER-002: Order History

## 1. Specification Metadata

- Specification ID: SPEC-ORDER-002
- Feature Name: Order History
- Domain: ORDER
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-ORDER-003, SPEC-ORDER-004, SPEC-ORDER-005, SPEC-SHIP-002
- Related Tasks: TASK-ORDER-002

## 2. Purpose

Lets a user list their own orders, newest first.

## 3. Scope

### In Scope
- `GET /api/v1/orders`.
- The "My Orders" page.

### Out of Scope
- Single-order retrieval (SPEC-ORDER-003).
- Admin list of all orders (SPEC-ADMIN-004).

## 4. Functional Requirements

- **FR-ORDER-002.1** — The system shall expose `GET /api/v1/orders` with `page` (default 0) and `size` (default 10) parameters.
- **FR-ORDER-002.2** — The system shall return only orders of the authenticated user ordered by `placed_at` descending as a Spring `Page<OrderResponse>`.
- **FR-ORDER-002.3** — `MyOrdersPage` shall load page 0 with size 20 and display each order with status, totals and items.
- **FR-ORDER-002.4** — `MyOrdersPage` shall offer expandable details with a tracking block (SPEC-SHIP-002) and a cancel action (SPEC-ORDER-004).

## 5. Business Rules

- **BR-ORDER-002.1** — Orders of other users are never returned because the query filters by user.
- **BR-ORDER-002.2** — No validation of `page`/`size` values `[NOT VERIFIED IN SOURCE CODE]`.

## 6. User Workflow

1. User opens `/my-orders`.
2. Frontend requests `GET /orders?page=0&size=20`.
3. Backend returns the page.
4. User expands an order to see items and tracking.

## 7. API Specification

### GET `/api/v1/orders?page=&size=`
- Controller method: `OrderController.listOrders`
- Authentication: Bearer JWT
- Request headers: None specific
- Request: None
- Response: Spring `Page<OrderResponse>`
- Status codes: 200; 401
- Validation: None declared

## 8. Data Model

Reads `orders` and `order_items`; index `orders_user_id_idx`, `orders_placed_at_idx`.

## 9. Frontend Integration

`MyOrdersPage` (protected route) with React Query `getMyOrders(0, 20)`; shows a cancel confirmation modal and "Buy It Again" (SPEC-ORDER-005).

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/controller/OrderController.java` — Order REST endpoints under `/api/v1`.
- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — Order business logic.
- `backend/src/main/java/com/bookworm/order/entity/Order.java` — JPA entity `orders` with `Status` enum.
- `backend/src/main/java/com/bookworm/order/entity/OrderItem.java` — JPA entity `order_items`.
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java` — Order queries.
- `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java` — Response record with nested `OrderItemResponse`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a user with three orders
WHEN GET /api/v1/orders is called
THEN the three orders are returned newest first

GIVEN another user's orders exist
WHEN GET /api/v1/orders is called
THEN only the caller's orders appear

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-ORDER-001

## 16. Traceability

- Specification ID: SPEC-ORDER-002
- Requirement IDs: FR-ORDER-002.1, FR-ORDER-002.2, FR-ORDER-002.3, FR-ORDER-002.4, BR-ORDER-002.1, BR-ORDER-002.2
- Backend source files: `backend/src/main/java/com/bookworm/order/controller/OrderController.java`; `backend/src/main/java/com/bookworm/order/service/OrderService.java`; `backend/src/main/java/com/bookworm/order/entity/Order.java`; `backend/src/main/java/com/bookworm/order/entity/OrderItem.java`; `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`; `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java`
- Frontend source files: `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`; `frontend/src/features/order/MyOrdersPage.tsx`
- API endpoints: `GET /api/v1/orders` → `OrderController#listOrders`
- Entities and tables: `Order` → `orders` (V1__schema.sql); `OrderItem` → `order_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The frontend shows only the first 20 orders and has no pagination control.
