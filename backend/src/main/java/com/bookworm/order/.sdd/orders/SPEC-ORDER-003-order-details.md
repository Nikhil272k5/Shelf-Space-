# SPEC-ORDER-003: Order Details

## 1. Specification Metadata

- Specification ID: SPEC-ORDER-003
- Feature Name: Order Details
- Domain: ORDER
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-ORDER-002, SPEC-PAY-005
- Related Tasks: TASK-ORDER-003

## 2. Purpose

Returns one order by its number for its owner.

## 3. Scope

### In Scope
- `GET /api/v1/orders/{orderNumber}`.

### Out of Scope
- Listing (SPEC-ORDER-002).

## 4. Functional Requirements

- **FR-ORDER-003.1** — The system shall expose `GET /api/v1/orders/{orderNumber}` returning the `OrderResponse`.
- **FR-ORDER-003.2** — The system shall return 404 "Order not found" if the order does not exist or belongs to another user.
- **FR-ORDER-003.3** — The response shall include line items with a book summary (when the book still exists), title snapshot, quantity, unit price, line total and expected delivery date, plus the shipping address (the linked address, or the `shipping_*` snapshot columns if the address was deleted).

## 5. Business Rules

- **BR-ORDER-003.1** — Existence of other users' orders is not disclosed (same 404 for both cases).

## 6. User Workflow

1. PaymentPage and OrderSuccessPage call `orderApi.getOrder(orderNumber)`.
2. Backend returns the order or 404.

## 7. API Specification

### GET `/api/v1/orders/{orderNumber}`
- Controller method: `OrderController.getOrder`
- Authentication: Bearer JWT
- Request headers: None specific
- Request: None
- Response: `OrderResponse`
- Status codes: 200; 401; 404
- Validation: None declared

## 8. Data Model

Reads `orders`, `order_items`, `addresses`.

## 9. Frontend Integration

`PaymentPage` and `OrderSuccessPage` use `orderApi.getOrder`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/controller/OrderController.java` — Order REST endpoints under `/api/v1`.
- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — Order business logic.
- `backend/src/main/java/com/bookworm/order/entity/Order.java` — JPA entity `orders` with `Status` enum.
- `backend/src/main/java/com/bookworm/order/entity/OrderItem.java` — JPA entity `order_items`.
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java` — Order queries.
- `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java` — Response record with nested `OrderItemResponse`.

## 11. Error Handling

404 not found or not owned; 401 unauthenticated.

## 12. Security Considerations

Ownership is checked by comparing the order's user id with the caller.

## 13. Acceptance Criteria

GIVEN an order owned by the caller
WHEN GET /api/v1/orders/{orderNumber} is called
THEN the order is returned

GIVEN an order owned by another user
WHEN the same call is made
THEN HTTP 404 is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-ORDER-001

## 16. Traceability

- Specification ID: SPEC-ORDER-003
- Requirement IDs: FR-ORDER-003.1, FR-ORDER-003.2, FR-ORDER-003.3, BR-ORDER-003.1
- Backend source files: `backend/src/main/java/com/bookworm/order/controller/OrderController.java`; `backend/src/main/java/com/bookworm/order/service/OrderService.java`; `backend/src/main/java/com/bookworm/order/entity/Order.java`; `backend/src/main/java/com/bookworm/order/entity/OrderItem.java`; `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`; `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java`
- Frontend source files: `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`; `frontend/src/features/payment/PaymentPage.tsx`; `frontend/src/features/order/OrderSuccessPage.tsx`
- API endpoints: `GET /api/v1/orders/{orderNumber}` → `OrderController#getOrder`
- Entities and tables: `Order` → `orders` (V1__schema.sql); `OrderItem` → `order_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- None identified beyond the cross-cutting items in `.sdd/IMPLEMENTATION_BASELINE.md`.
