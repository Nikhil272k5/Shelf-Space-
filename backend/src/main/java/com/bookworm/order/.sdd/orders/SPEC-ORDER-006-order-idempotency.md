# SPEC-ORDER-006: Order Idempotency

## 1. Specification Metadata

- Specification ID: SPEC-ORDER-006
- Feature Name: Order Idempotency
- Domain: ORDER
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-ORDER-001, SPEC-PAY-003, SPEC-FOUND-003
- Related Tasks: TASK-ORDER-006

## 2. Purpose

Prevents duplicate orders when the same placement request is repeated.

## 3. Scope

### In Scope
- `Idempotency-Key` handling on `POST /orders`.

### Out of Scope
- Payment idempotency (SPEC-PAY-003).

## 4. Functional Requirements

- **FR-ORDER-006.1** — Before any other work `placeOrder` shall look up an order by `idempotency_key`; if found it shall throw `IdempotentReplayException` carrying the existing `OrderResponse`.
- **FR-ORDER-006.2** — The global exception handler shall answer such a replay with HTTP 200 and the original order body.
- **FR-ORDER-006.3** — `orders.idempotency_key` shall be unique (VARCHAR(36)).
- **FR-ORDER-006.4** — The frontend `orderApi.placeOrder` shall send an `Idempotency-Key` header, using the supplied key or a generated UUID.

## 5. Business Rules

- **BR-ORDER-006.1** — The replay check precedes the address and cart checks and does not verify that the replaying user owns the stored order `[NOT VERIFIED IN SOURCE CODE]`.
- **BR-ORDER-006.2** — The request body is not compared on replay.

## 6. User Workflow

1. Client sends two identical POSTs with the same key.
2. First creates the order (201); second returns the same order (200).

## 7. API Specification

See SPEC-ORDER-001 (`POST /api/v1/orders`).

## 8. Data Model

`orders.idempotency_key` unique constraint `orders_idempotency_key_uk`.

## 9. Frontend Integration

`orderApi.placeOrder(data, idempotencyKey?)`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — `placeOrder` replay check.
- `backend/src/main/java/com/bookworm/common/IdempotentReplayException.java` — Carries the stored response.
- `backend/src/main/java/com/bookworm/common/GlobalExceptionHandler.java` — Maps replay to 200.
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java` — `findByIdempotencyKey`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN an order stored under key K
WHEN POST /api/v1/orders is repeated with key K
THEN HTTP 200 and the same order are returned and no second order exists

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-ORDER-001
- SPEC-FOUND-003

## 16. Traceability

- Specification ID: SPEC-ORDER-006
- Requirement IDs: FR-ORDER-006.1, FR-ORDER-006.2, FR-ORDER-006.3, FR-ORDER-006.4, BR-ORDER-006.1, BR-ORDER-006.2
- Backend source files: `backend/src/main/java/com/bookworm/order/service/OrderService.java`; `backend/src/main/java/com/bookworm/common/IdempotentReplayException.java`; `backend/src/main/java/com/bookworm/common/GlobalExceptionHandler.java`; `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`
- Frontend source files: `frontend/src/api/endpoints.ts`; `frontend/src/features/cart/CartPage.tsx`
- API endpoints: `POST /api/v1/orders` → `OrderController#placeOrder`
- Entities and tables: `Order` → `orders (idempotency_key)` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- A concurrent duplicate request that passes the lookup simultaneously would be stopped only by the unique constraint `[NOT VERIFIED IN SOURCE CODE]`.
