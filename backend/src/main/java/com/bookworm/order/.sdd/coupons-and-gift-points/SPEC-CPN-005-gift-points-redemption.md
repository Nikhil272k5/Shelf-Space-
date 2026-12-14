# SPEC-CPN-005: Gift Points Redemption

## 1. Specification Metadata

- Specification ID: SPEC-CPN-005
- Feature Name: Gift Points Redemption
- Domain: CPN
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-CHK-002, SPEC-CPN-006, SPEC-ORDER-001, SPEC-ORDER-004
- Related Tasks: TASK-CPN-005

## 2. Purpose

Allows a user to pay part of an order with accumulated gift points (1 point = ₹1).

## 3. Scope

### In Scope
- Cap, deduction at order placement, wallet DEBIT transaction.

### Out of Scope
- Earning points (SPEC-CPN-006).

## 4. Functional Requirements

- **FR-CPN-005.1** — The system shall limit redeemed points to min(requested, available balance, floor(20% of the post-coupon subtotal)).
- **FR-CPN-005.2** — At order placement the system shall use the stored balance `users.gift_points` as the available balance.
- **FR-CPN-005.3** — The system shall subtract redeemed points from `users.gift_points`, store them in `orders.gift_points_redeemed`, and write a `wallet_transactions` row of type DEBIT with reason "Redeemed for order {orderNumber}".
- **FR-CPN-005.4** — On order cancellation the system shall add the redeemed points back and write a CREDIT row with reason "Refund for cancelled order {orderNumber}".
- **FR-CPN-005.5** — The `CartPage` shall show the points input only when `user.giftPoints > 0` and cap the input at min(balance, floor(20% of quote subtotal)).

## 5. Business Rules

- **BR-CPN-005.1** — `users.gift_points >= 0` is enforced by a CHECK constraint.
- **BR-CPN-005.2** — The quote endpoint receives the available balance from the request body while order placement uses the stored balance; the frontend does not send the balance, so UI quotes show no gift discount (D-05).

## 6. User Workflow

1. User with points enters a value on the cart page.
2. Quote is computed (see D-05).
3. On order placement points are debited and a wallet row is stored.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

`users.gift_points`, `orders.gift_points_redeemed`, `wallet_transactions`.

## 9. Frontend Integration

`CartPage` gift-points control.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — `placeOrder` debit; `cancelOrder` credit.
- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — Cap computation.
- `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java` — JPA entity for `wallet_transactions` (Type CREDIT/DEBIT).
- `backend/src/main/java/com/bookworm/payment/repository/WalletTransactionRepository.java` — Repository including `calculateBalance` query.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a user with 500 points and an order of ₹1000 after coupon
WHEN the order is placed requesting 500 points
THEN 200 points are redeemed and the balance is reduced by 200

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CHK-002
- SPEC-ORDER-001

## 16. Traceability

- Specification ID: SPEC-CPN-005
- Requirement IDs: FR-CPN-005.1, FR-CPN-005.2, FR-CPN-005.3, FR-CPN-005.4, FR-CPN-005.5, BR-CPN-005.1, BR-CPN-005.2
- Backend source files: `backend/src/main/java/com/bookworm/order/service/OrderService.java`; `backend/src/main/java/com/bookworm/order/service/PricingService.java`; `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java`; `backend/src/main/java/com/bookworm/payment/repository/WalletTransactionRepository.java`
- Frontend source files: `frontend/src/features/cart/CartPage.tsx`; `frontend/src/context/AuthContext.tsx`
- API endpoints: None
- Entities and tables: `WalletTransaction` → `wallet_transactions` (V1__schema.sql); `User` → `users (gift_points)` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No endpoint returns wallet history or balance other than `giftPoints` in the profile.
- The cap uses `intValue()` truncation.
