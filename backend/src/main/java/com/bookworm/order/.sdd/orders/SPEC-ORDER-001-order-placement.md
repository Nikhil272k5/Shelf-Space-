# SPEC-ORDER-001: Order Placement

## 1. Specification Metadata

- Specification ID: SPEC-ORDER-001
- Feature Name: Order Placement
- Domain: ORDER
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-ORDER-006, SPEC-CHK-001, SPEC-CART-002, SPEC-PAY-001, SPEC-CPN-005, SPEC-CPN-006, SPEC-SHIP-001
- Related Tasks: TASK-ORDER-001

## 2. Purpose

Converts the authenticated user's cart into a persisted order with server-computed totals, stock decrement and snapshots of title and price.

## 3. Scope

### In Scope
- `POST /api/v1/orders`.
- Stock locking and decrement.
- Gift point debit, coupon usage increment and cart clearing.

### Out of Scope
- Payment (SPEC-PAY-001).
- Idempotent replay (SPEC-ORDER-006).
- Quote calculation (SPEC-CHK-001).

## 4. Functional Requirements

- **FR-ORDER-001.1** — The system shall expose `POST /api/v1/orders` requiring the `Idempotency-Key` header and an authenticated user.
- **FR-ORDER-001.2** — The request shall carry `addressId` (not null), `pin` (exactly six digits), optional `couponCode` and `giftPointsUsed` (minimum 0).
- **FR-ORDER-001.3** — The system shall return 404 if the address does not exist or belongs to another user.
- **FR-ORDER-001.4** — The system shall return 422 "Cart is empty" when the resolved cart has no items.
- **FR-ORDER-001.5** — The system shall compute totals with the pricing service using the user's stored gift-point balance as available points.
- **FR-ORDER-001.6** — The system shall lock the involved `books` rows with `PESSIMISTIC_WRITE`, in ascending id order.
- **FR-ORDER-001.7** — The system shall create an `orders` row in status CREATED copying the address into the `shipping_*` columns and `placed_at` = now and `cancellable_until` = now + 48 hours.
- **FR-ORDER-001.8** — For each cart item the system shall return 409 "Insufficient stock for: {title}" if stock is lower than the quantity, otherwise decrement stock and persist an `order_items` row with title snapshot, current book price as unit price, line total and expected delivery date.
- **FR-ORDER-001.9** — If gift points were used the system shall decrease the user balance and write a DEBIT `wallet_transactions` row "Redeemed for order {number}".
- **FR-ORDER-001.10** — If a coupon was applied the system shall increment `coupons.times_used` by one.
- **FR-ORDER-001.11** — The system shall clear the cart items and respond 201 with an `OrderResponse`.

## 5. Business Rules

- **BR-ORDER-001.1** — Order number format is `BW-{year}-{6-digit sequence}`; the sequence comes from an in-memory `AtomicInteger` starting at 200 and incremented before use (first number is 201), so it resets on restart (D-13).
- **BR-ORDER-001.2** — `orders.discount` stores the coupon discount only; redeemed points are in `gift_points_redeemed`.
- **BR-ORDER-001.3** — The order is created in status CREATED; it becomes PAID only through a successful payment.
- **BR-ORDER-001.4** — The cart row itself stays ACTIVE; only its items are removed.
- **BR-ORDER-001.5** — A failed stock check throws after the order row was saved; the surrounding transaction is rolled back `[NOT VERIFIED IN SOURCE CODE: runtime behaviour]`.
- **BR-ORDER-001.6** — Delivery date is computed from the shipping rate of `pin` (SPEC-SHIP-001).

## 6. User Workflow

1. On the cart page the user selects an address and PIN and clicks the place-order button.
2. Frontend calls `orderApi.placeOrder` with a generated idempotency key.
3. Backend replays if the key is known; else validates address and cart, computes quote, locks books, saves order and items.
4. Backend debits points, increments coupon use, clears the cart and returns the order.
5. Frontend navigates to `/payment/:orderNumber`.

## 7. API Specification

### POST `/api/v1/orders`
- Controller method: `OrderController.placeOrder`
- Authentication: Bearer JWT
- Request headers: `Idempotency-Key` (required)
- Request: `PlaceOrderRequest{addressId, pin, couponCode, giftPointsUsed}`
- Response: `OrderResponse{id, orderNumber, status, items[], subtotal, couponCode, discount, giftPointsRedeemed, tax, deliveryCharge, totalAmount, shippingAddress, placedAt, cancellableUntil}`
- Status codes: 201; 400 validation; 401; 404 address; 409 stock; 422 empty cart or coupon rule; 200 replay (SPEC-ORDER-006)
- Validation: `addressId` @NotNull; `pin` @NotBlank and @Pattern `\d{6}`; `giftPointsUsed` @Min(0)

## 8. Data Model

Writes `orders`, `order_items`, `wallet_transactions`, updates `books.stock_quantity`, `users.gift_points`, `coupons.times_used` and deletes `cart_items`. `orders.idempotency_key` VARCHAR(36) unique; `orders.order_number` unique.

## 9. Frontend Integration

`CartPage` collects address, PIN, coupon and gift points and calls `orderApi.placeOrder` (see SPEC-CHK-005 and SPEC-CART-002).

## 10. Backend Implementation Mapping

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

## 11. Error Handling

400 validation; 404 address; 409 insufficient stock; 422 empty cart / coupon rule violations; 500 if no default shipping rate exists.

## 12. Security Considerations

Authentication is required; the address must belong to the caller; totals are computed server-side from the cart and ignore client-supplied prices; stock rows are pessimistically locked.

## 13. Acceptance Criteria

GIVEN an authenticated user with a non-empty cart and an owned address
WHEN POST /api/v1/orders is called with a new Idempotency-Key
THEN HTTP 201 is returned, the order has status CREATED, stock is reduced and the cart is empty

GIVEN an empty cart
WHEN POST /api/v1/orders is called
THEN HTTP 422 "Cart is empty" is returned

GIVEN an address of another user
WHEN POST /api/v1/orders is called
THEN HTTP 404 is returned

GIVEN a cart quantity above stock
WHEN POST /api/v1/orders is called
THEN HTTP 409 is returned and no stock changes

## 14. Existing Test Coverage

- None verified. No automated test calls `OrderService.placeOrder`; `PricingServiceTest` covers only coupon rules.

## 15. Dependencies

- SPEC-CHK-001
- SPEC-CART-002
- SPEC-SHIP-001

## 16. Traceability

- Specification ID: SPEC-ORDER-001
- Requirement IDs: FR-ORDER-001.1, FR-ORDER-001.2, FR-ORDER-001.3, FR-ORDER-001.4, FR-ORDER-001.5, FR-ORDER-001.6, FR-ORDER-001.7, FR-ORDER-001.8, FR-ORDER-001.9, FR-ORDER-001.10, FR-ORDER-001.11, BR-ORDER-001.1, BR-ORDER-001.2, BR-ORDER-001.3, BR-ORDER-001.4, BR-ORDER-001.5, BR-ORDER-001.6
- Backend source files: `backend/src/main/java/com/bookworm/order/controller/OrderController.java`; `backend/src/main/java/com/bookworm/order/service/OrderService.java`; `backend/src/main/java/com/bookworm/order/entity/Order.java`; `backend/src/main/java/com/bookworm/order/entity/OrderItem.java`; `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`; `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java`; `backend/src/main/java/com/bookworm/order/dto/PlaceOrderRequest.java`; `backend/src/main/java/com/bookworm/order/service/PricingService.java`; `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java`; `backend/src/main/java/com/bookworm/cart/service/CartService.java`; `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java`
- Frontend source files: `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`; `frontend/src/features/cart/CartPage.tsx`
- API endpoints: `POST /api/v1/orders` → `OrderController#placeOrder`
- Entities and tables: `Order` → `orders` (V1__schema.sql); `OrderItem` → `order_items` (V1__schema.sql); `WalletTransaction` → `wallet_transactions` (V1__schema.sql); `Book` → `books (stock_quantity)` (V1__schema.sql); `Coupon` → `coupons (times_used)` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Order number sequence is not persisted (D-13).
- Placing an order does not check that the cart books are still active `[NOT VERIFIED IN SOURCE CODE]`.
