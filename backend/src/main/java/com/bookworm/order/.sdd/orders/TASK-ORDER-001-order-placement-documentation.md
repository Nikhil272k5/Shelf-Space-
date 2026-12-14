# TASK-ORDER-001: Order Placement — Documentation

## 1. Task Information

- Task ID: TASK-ORDER-001
- Related Specification: SPEC-ORDER-001
- Domain: ORDER
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-ORDER-001 (Order Placement). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Converts the authenticated user's cart into a persisted order with server-computed totals, stock decrement and snapshots of title and price.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/order/controller/OrderController.java` — Order REST endpoints under `/api/v1`.
- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — Order business logic.
- `backend/src/main/java/com/bookworm/order/entity/Order.java` — JPA entity `orders` with `Status` enum.
- `backend/src/main/java/com/bookworm/order/entity/OrderItem.java` — JPA entity `order_items`.
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java` — Order queries.
- `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java` — Response record with nested `OrderItemResponse`.
- `backend/src/main/java/com/bookworm/order/dto/PlaceOrderRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — Totals.
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java` — Rate and delivery date.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — `resolveCartForOrder`, `clearCart`.
- `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java` — Points ledger entity.

## 4. Requirements Covered

- FR-ORDER-001.1
- FR-ORDER-001.2
- FR-ORDER-001.3
- FR-ORDER-001.4
- FR-ORDER-001.5
- FR-ORDER-001.6
- FR-ORDER-001.7
- FR-ORDER-001.8
- FR-ORDER-001.9
- FR-ORDER-001.10
- FR-ORDER-001.11
- BR-ORDER-001.1
- BR-ORDER-001.2
- BR-ORDER-001.3
- BR-ORDER-001.4
- BR-ORDER-001.5
- BR-ORDER-001.6

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/order/controller/OrderController.java`
- `backend/src/main/java/com/bookworm/order/service/OrderService.java`
- `backend/src/main/java/com/bookworm/order/entity/Order.java`
- `backend/src/main/java/com/bookworm/order/entity/OrderItem.java`
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`
- `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java`
- `backend/src/main/java/com/bookworm/order/dto/PlaceOrderRequest.java`
- `backend/src/main/java/com/bookworm/order/service/PricingService.java`
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java`
- `backend/src/main/java/com/bookworm/cart/service/CartService.java`
- `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java`
- `frontend/src/api/endpoints.ts`
- `frontend/src/types/index.ts`
- `frontend/src/features/cart/CartPage.tsx`

### Newly created documentation files
- `.sdd/specs/09-order-management/SPEC-ORDER-001-order-placement.md`
- `.sdd/tasks/TASK-ORDER-001-order-placement-documentation.md`

## 6. Execution Workflow

1. On the cart page the user selects an address and PIN and clicks the place-order button.
2. Frontend calls `orderApi.placeOrder` with a generated idempotency key.
3. Backend replays if the key is known; else validates address and cart, computes quote, locks books, saves order and items.
4. Backend debits points, increments coupon use, clears the cart and returns the order.
5. Frontend navigates to `/payment/:orderNumber`.

## 7. Acceptance Criteria

- SPEC-ORDER-001 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-ORDER-001 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-ORDER-001 matches the code.
2. Compare the endpoints in SPEC-ORDER-001 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-ORDER-001 (`.sdd/specs/09-order-management/SPEC-ORDER-001-order-placement.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
