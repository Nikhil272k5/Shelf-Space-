# SPEC-CPN-006: Gift Points Earning

## 1. Specification Metadata

- Specification ID: SPEC-CPN-006
- Feature Name: Gift Points Earning
- Domain: CPN
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-PAY-001, SPEC-CPN-005
- Related Tasks: TASK-CPN-006

## 2. Purpose

Rewards a successful payment with gift points equal to 2% of the order total.

## 3. Scope

### In Scope
- `PaymentService.creditGiftPoints`.

### Out of Scope
- Redemption (SPEC-CPN-005).

## 4. Functional Requirements

- **FR-CPN-006.1** — On payment success the system shall credit round-half-up(order.totalAmount × 0.02) points (integer) to the user.
- **FR-CPN-006.2** — The system shall skip the credit when the computed points are 0 or less.
- **FR-CPN-006.3** — The system shall write a CREDIT wallet transaction with reason "Earned on order {orderNumber}".

## 5. Business Rules

- **BR-CPN-006.1** — Points are earned on the amount paid, including tax and delivery.
- **BR-CPN-006.2** — Cancelling an order does not revoke earned points (no code path).

## 6. User Workflow

1. Payment succeeds.
2. Points are added to `users.gift_points`.
3. A wallet row is saved.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

`users.gift_points`, `wallet_transactions` (`points > 0` CHECK).

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` — `creditGiftPoints`.
- `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java` — JPA entity for `wallet_transactions` (Type CREDIT/DEBIT).
- `backend/src/main/java/com/bookworm/payment/repository/WalletTransactionRepository.java` — Repository including `calculateBalance` query.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN an order total of ₹615.73
WHEN payment succeeds
THEN 12 points are credited

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-PAY-001

## 16. Traceability

- Specification ID: SPEC-CPN-006
- Requirement IDs: FR-CPN-006.1, FR-CPN-006.2, FR-CPN-006.3, BR-CPN-006.1, BR-CPN-006.2
- Backend source files: `backend/src/main/java/com/bookworm/payment/service/PaymentService.java`; `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java`; `backend/src/main/java/com/bookworm/payment/repository/WalletTransactionRepository.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: `WalletTransaction` → `wallet_transactions` (V1__schema.sql); `User` → `users (gift_points)` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- A refund (SPEC-PAY-004) does not reverse the earned points.
