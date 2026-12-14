# SPEC-PAY-001: Initiate Payment

## 1. Specification Metadata

- Specification ID: SPEC-PAY-001
- Feature Name: Initiate Payment
- Domain: PAY
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-PAY-002, SPEC-PAY-003, SPEC-PAY-005, SPEC-ORDER-001, SPEC-CPN-006
- Related Tasks: TASK-PAY-001

## 2. Purpose

Takes payment for an existing order through the simulated gateway and marks the order PAID on success.

## 3. Scope

### In Scope
- `POST /api/v1/payments/initiate`.
- Order ownership check.
- Status changes of payment and order.

### Out of Scope
- Gateway rules (SPEC-PAY-002).
- Idempotency (SPEC-PAY-003).

## 4. Functional Requirements

- **FR-PAY-001.1** — The system shall expose `POST /api/v1/payments/initiate` requiring an `Idempotency-Key` header.
- **FR-PAY-001.2** — The system shall find the order by `orderNumber` and return 404 if it does not exist or belongs to another user.
- **FR-PAY-001.3** — The system shall create a payment whose amount equals `order.totalAmount` and whose method is parsed from the request.
- **FR-PAY-001.4** — For CREDIT_CARD and DEBIT_CARD the system shall store `cardLast4` and `maskedCardNumber`; for UPI it shall store the VPA as masked reference; for WALLET it shall store "WALLET".
- **FR-PAY-001.5** — On gateway success the system shall set the payment SUCCESS, generate `TXN-` + 8 upper-case hex characters as transaction reference, store `{"status":"success"}`, set the order status PAID and credit gift points (SPEC-CPN-006).
- **FR-PAY-001.6** — On gateway decline the system shall set the payment FAILED, store `{"status":"declined"}`, save it and throw a `BusinessRuleException` (HTTP 422) "Payment declined for card ending {last4}".
- **FR-PAY-001.7** — The system shall respond 201 with a `PaymentResponse`.

## 5. Business Rules

- **BR-PAY-001.1** — No check verifies that the order is still in status CREATED, that it is not already paid, or that it is not cancelled (not found in `PaymentService`).
- **BR-PAY-001.2** — The amount is taken from the order; the client cannot supply it.
- **BR-PAY-001.3** — Because the exception is thrown inside a `@Transactional` method, the FAILED payment row is expected to roll back with the transaction `[NOT VERIFIED IN SOURCE CODE: persistence of FAILED rows]`.
- **BR-PAY-001.4** — An invalid `method` string raises `IllegalArgumentException` (500 via the catch-all handler).

## 6. User Workflow

1. After order placement the browser opens `/payment/:orderNumber`.
2. `PaymentPage` loads the order and shows method tabs.
3. User submits card/UPI/wallet details; client-side validation runs.
4. Frontend posts to `/payments/initiate` with a new UUID idempotency key.
5. Backend settles through the gateway, updates payment and order, credits points.
6. On `status === SUCCESS` the frontend clears the cart and navigates to `/orders/success/:orderNumber`.

## 7. API Specification

### POST `/api/v1/payments/initiate`
- Controller method: `PaymentController.initiatePayment`
- Authentication: Bearer JWT
- Request headers: `Idempotency-Key` (required)
- Request: `InitiatePaymentRequest{orderNumber, method, cardLast4, maskedCardNumber, nameOnCard, expiry, vpa}`
- Response: `PaymentResponse{reference, status, method, amount, maskedReference}`
- Status codes: 201 new payment; 200 replay of an existing idempotency key; 400 validation; 404 order not found or not owned; 422 declined
- Validation: `orderNumber` @NotBlank; `method` @NotNull String parsed with `Payment.Method.valueOf(upper-case)`

## 8. Data Model

Entity `Payment` → `payments` (`method` CHECK CREDIT_CARD/DEBIT_CARD/UPI/WALLET, `status` CHECK INITIATED/SUCCESS/FAILED/REFUNDED, unique `transaction_reference`, unique `idempotency_key` VARCHAR(36)). Updates `orders.status`.

## 9. Frontend Integration

`PaymentPage`: tabs for credit card, debit card, UPI and gift-points wallet; pre-filled demo values (card 4000 0000 0000 0001, name "Demo Shopper", expiry 12/2028, CVV 123, VPA shopper@upi); card number formatting; client validation of 16-digit card, name, MM/YYYY expiry, 3-4 digit CVV and UPI pattern. CVV is validated but not sent to the backend.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java` — Payment REST endpoints under `/api/v1/payments`.
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` — Payment business logic.
- `backend/src/main/java/com/bookworm/payment/entity/Payment.java` — JPA entity for `payments` with enums Method and Status.
- `backend/src/main/java/com/bookworm/payment/repository/PaymentRepository.java` — `findByIdempotencyKey`, `findByTransactionReference`.
- `backend/src/main/java/com/bookworm/payment/dto/PaymentResponse.java` — Response record.
- `backend/src/main/java/com/bookworm/payment/dto/InitiatePaymentRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/payment/service/PaymentGateway.java` — Gateway interface `settle(Payment)`.
- `backend/src/main/java/com/bookworm/payment/service/SimulatedPaymentGateway.java` — Simulated gateway.
- `backend/src/main/java/com/bookworm/order/entity/Order.java` — Order status updated to PAID.

## 11. Error Handling

404 order not found/not owned; 422 declined; 400 validation; 500 for an unrecognised method value.

## 12. Security Considerations

Only the last four digits and a masked card string are stored; the CVV never reaches the backend. Order ownership is checked. No real card data processing exists.

## 13. Acceptance Criteria

GIVEN an order owned by the caller and a card ending 4242
WHEN POST /api/v1/payments/initiate is called with a new Idempotency-Key
THEN a 201 response with status SUCCESS and a TXN- reference is returned and the order becomes PAID

GIVEN a card ending 0002
WHEN POST /api/v1/payments/initiate is called
THEN a 422 "Payment declined" response is returned and the order stays CREATED

GIVEN an order owned by another user
WHEN POST /api/v1/payments/initiate is called
THEN a 404 response is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-ORDER-001
- SPEC-PAY-002
- SPEC-CPN-006

## 16. Traceability

- Specification ID: SPEC-PAY-001
- Requirement IDs: FR-PAY-001.1, FR-PAY-001.2, FR-PAY-001.3, FR-PAY-001.4, FR-PAY-001.5, FR-PAY-001.6, FR-PAY-001.7, BR-PAY-001.1, BR-PAY-001.2, BR-PAY-001.3, BR-PAY-001.4
- Backend source files: `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java`; `backend/src/main/java/com/bookworm/payment/service/PaymentService.java`; `backend/src/main/java/com/bookworm/payment/entity/Payment.java`; `backend/src/main/java/com/bookworm/payment/repository/PaymentRepository.java`; `backend/src/main/java/com/bookworm/payment/dto/PaymentResponse.java`; `backend/src/main/java/com/bookworm/payment/dto/InitiatePaymentRequest.java`; `backend/src/main/java/com/bookworm/payment/service/PaymentGateway.java`; `backend/src/main/java/com/bookworm/payment/service/SimulatedPaymentGateway.java`; `backend/src/main/java/com/bookworm/order/entity/Order.java`
- Frontend source files: `frontend/src/features/payment/PaymentPage.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/types/index.ts`
- API endpoints: `POST /api/v1/payments/initiate` → `PaymentController#initiatePayment`
- Entities and tables: `Payment` → `payments` (V1__schema.sql); `Order` → `orders (status)` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The WALLET method always succeeds and does not debit gift points.
- Payment can be initiated more than once with different idempotency keys for the same order `[NOT VERIFIED IN SOURCE CODE: no uniqueness guard on order]` (`payments.order_id` is indexed but not unique).
