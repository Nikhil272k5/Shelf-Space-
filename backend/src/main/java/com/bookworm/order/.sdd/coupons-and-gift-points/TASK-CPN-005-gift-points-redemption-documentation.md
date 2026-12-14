# TASK-CPN-005: Gift Points Redemption — Documentation

## 1. Task Information

- Task ID: TASK-CPN-005
- Related Specification: SPEC-CPN-005
- Domain: CPN
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CPN-005 (Gift Points Redemption). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Allows a user to pay part of an order with accumulated gift points (1 point = ₹1).

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — `placeOrder` debit; `cancelOrder` credit.
- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — Cap computation.
- `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java` — JPA entity for `wallet_transactions` (Type CREDIT/DEBIT).
- `backend/src/main/java/com/bookworm/payment/repository/WalletTransactionRepository.java` — Repository including `calculateBalance` query.

## 4. Requirements Covered

- FR-CPN-005.1
- FR-CPN-005.2
- FR-CPN-005.3
- FR-CPN-005.4
- FR-CPN-005.5
- BR-CPN-005.1
- BR-CPN-005.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/order/service/OrderService.java`
- `backend/src/main/java/com/bookworm/order/service/PricingService.java`
- `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java`
- `backend/src/main/java/com/bookworm/payment/repository/WalletTransactionRepository.java`
- `frontend/src/features/cart/CartPage.tsx`
- `frontend/src/context/AuthContext.tsx`

### Newly created documentation files
- `.sdd/specs/07-coupons-and-gift-points/SPEC-CPN-005-gift-points-redemption.md`
- `.sdd/tasks/TASK-CPN-005-gift-points-redemption-documentation.md`

## 6. Execution Workflow

1. User with points enters a value on the cart page.
2. Quote is computed (see D-05).
3. On order placement points are debited and a wallet row is stored.

## 7. Acceptance Criteria

- SPEC-CPN-005 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CPN-005 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CPN-005 matches the code.
2. Compare the endpoints in SPEC-CPN-005 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-CPN-005 (`.sdd/specs/07-coupons-and-gift-points/SPEC-CPN-005-gift-points-redemption.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
