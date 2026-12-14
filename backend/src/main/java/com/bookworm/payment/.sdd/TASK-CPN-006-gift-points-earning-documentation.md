# TASK-CPN-006: Gift Points Earning — Documentation

## 1. Task Information

- Task ID: TASK-CPN-006
- Related Specification: SPEC-CPN-006
- Domain: CPN
- Task Type: Documentation
- Priority: Medium
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CPN-006 (Gift Points Earning). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Rewards a successful payment with gift points equal to 2% of the order total.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` — `creditGiftPoints`.
- `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java` — JPA entity for `wallet_transactions` (Type CREDIT/DEBIT).
- `backend/src/main/java/com/bookworm/payment/repository/WalletTransactionRepository.java` — Repository including `calculateBalance` query.

## 4. Requirements Covered

- FR-CPN-006.1
- FR-CPN-006.2
- FR-CPN-006.3
- BR-CPN-006.1
- BR-CPN-006.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java`
- `backend/src/main/java/com/bookworm/payment/entity/WalletTransaction.java`
- `backend/src/main/java/com/bookworm/payment/repository/WalletTransactionRepository.java`

### Newly created documentation files
- `.sdd/specs/07-coupons-and-gift-points/SPEC-CPN-006-gift-points-earning.md`
- `.sdd/tasks/TASK-CPN-006-gift-points-earning-documentation.md`

## 6. Execution Workflow

1. Payment succeeds.
2. Points are added to `users.gift_points`.
3. A wallet row is saved.

## 7. Acceptance Criteria

- SPEC-CPN-006 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CPN-006 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CPN-006 matches the code.
2. Compare the endpoints in SPEC-CPN-006 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-CPN-006 (`.sdd/specs/07-coupons-and-gift-points/SPEC-CPN-006-gift-points-earning.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
