# SPEC-ORDER-004: Order Cancellation

## 1. Specification Metadata

- Specification ID: SPEC-ORDER-004
- Feature Name: Order Cancellation
- Domain: ORDER
- Version: 1.0
- Status: Partially Implemented
- Priority: High
- Related Specifications: SPEC-ORDER-001, SPEC-ORDER-007, SPEC-CPN-006, SPEC-PAY-004
- Related Tasks: TASK-ORDER-004

## 2. Purpose

Lets the owner cancel an order within 48 hours of placement while it is still in an early status.

## 3. Scope

### In Scope
- `POST /api/v1/orders/{orderNumber}/cancel`.
- Stock restoration and return of redeemed points.

### Out of Scope
- Payment refund (SPEC-PAY-004).

## 4. Functional Requirements

- **FR-ORDER-004.1** — The system shall expose `POST /api/v1/orders/{orderNumber}/cancel`.
- **FR-ORDER-004.2** — The system shall return 404 if the order is missing or belongs to another user.
- **FR-ORDER-004.3** — The system shall return 422 "Order {n} cannot be cancelled in status {s}" unless the status is CREATED, PAID or CONFIRMED.
- **FR-ORDER-004.4** — The system shall return 422 "Cancellation window has expired for order {n}" when the current time is after `cancellable_until`.
- **FR-ORDER-004.5** — The system shall add the ordered quantity back to the stock of each existing book (rows locked `PESSIMISTIC_WRITE`).
- **FR-ORDER-004.6** — If points were redeemed the system shall add them back to the user balance and write a CREDIT wallet row "Refund for cancelled order {n}".
- **FR-ORDER-004.7** — The system shall set the order status to CANCELLED and return the `OrderResponse`.

## 5. Business Rules

- **BR-ORDER-004.1** — Cancellation window = 48 hours from `placed_at` (stored as `cancellable_until`).
- **BR-ORDER-004.2** — Gift points earned through payment are not revoked.
- **BR-ORDER-004.3** — The payment is not refunded or changed; the coupon `times_used` is not decremented.
- **BR-ORDER-004.4** — The Javadoc says "marks refunded"; the code only sets CANCELLED.
- **BR-ORDER-004.5** — The frontend considers an order cancellable when status is neither CANCELLED nor DELIVERED and `cancellableUntil` is in the future.

## 6. User Workflow

1. User clicks cancel on My Orders or the success page.
2. A confirmation modal appears (My Orders) stating that points and inventory will be refunded.
3. Frontend posts to the cancel endpoint and refreshes the list.
4. On failure the success page shows "Order cannot be cancelled at this stage."

## 7. API Specification

### POST `/api/v1/orders/{orderNumber}/cancel`
- Controller method: `OrderController.cancelOrder`
- Authentication: Bearer JWT
- Request headers: None specific
- Request: None
- Response: `OrderResponse` with status CANCELLED
- Status codes: 200; 401; 404; 422
- Validation: None declared

## 8. Data Model

Updates `orders.status`, `books.stock_quantity`, `users.gift_points`; inserts `wallet_transactions`.

## 9. Frontend Integration

`MyOrdersPage` (modal + `isCancellable`) and `OrderSuccessPage` (cancel link while cancellable).

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/controller/OrderController.java` — Order REST endpoints under `/api/v1`.
- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — Order business logic.
- `backend/src/main/java/com/bookworm/order/entity/Order.java` — JPA entity `orders` with `Status` enum.
- `backend/src/main/java/com/bookworm/order/entity/OrderItem.java` — JPA entity `order_items`.
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java` — Order queries.
- `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java` — Response record with nested `OrderItemResponse`.
- `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java` — Ledger row for returned points.

## 11. Error Handling

404; 422 wrong status; 422 window expired.

## 12. Security Considerations

Ownership enforced; transactional update with row locks.

## 13. Acceptance Criteria

GIVEN a CREATED order inside its window
WHEN POST .../cancel is called
THEN the status becomes CANCELLED and stock is restored

GIVEN an order placed more than 48 hours ago
WHEN POST .../cancel is called
THEN HTTP 422 is returned

GIVEN a SHIPPED order
WHEN POST .../cancel is called
THEN HTTP 422 is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-ORDER-001

## 16. Traceability

- Specification ID: SPEC-ORDER-004
- Requirement IDs: FR-ORDER-004.1, FR-ORDER-004.2, FR-ORDER-004.3, FR-ORDER-004.4, FR-ORDER-004.5, FR-ORDER-004.6, FR-ORDER-004.7, BR-ORDER-004.1, BR-ORDER-004.2, BR-ORDER-004.3, BR-ORDER-004.4, BR-ORDER-004.5
- Backend source files: `backend/src/main/java/com/bookworm/order/controller/OrderController.java`; `backend/src/main/java/com/bookworm/order/service/OrderService.java`; `backend/src/main/java/com/bookworm/order/entity/Order.java`; `backend/src/main/java/com/bookworm/order/entity/OrderItem.java`; `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`; `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java`; `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java`
- Frontend source files: `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`; `frontend/src/features/order/MyOrdersPage.tsx`; `frontend/src/features/order/OrderSuccessPage.tsx`
- API endpoints: `POST /api/v1/orders/{orderNumber}/cancel` → `OrderController#cancelOrder`
- Entities and tables: `Order` → `orders` (V1__schema.sql); `OrderItem` → `order_items` (V1__schema.sql); `WalletTransaction` → `wallet_transactions` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. Cancellation works but does not refund the payment, revoke earned points or decrement coupon usage

## 18. Constraints and Limitations

- Payment is not refunded on cancellation (D-11).
- The confirmation text in the UI over-states what the backend does.
