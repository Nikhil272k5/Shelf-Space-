# SPEC-ORDER-007: Order Status Lifecycle

## 1. Specification Metadata

- Specification ID: SPEC-ORDER-007
- Feature Name: Order Status Lifecycle
- Domain: ORDER
- Version: 1.0
- Status: Partially Implemented
- Priority: Medium
- Related Specifications: SPEC-ORDER-004, SPEC-PAY-001, SPEC-SHIP-003
- Related Tasks: TASK-ORDER-007

## 2. Purpose

Defines the set of order statuses and which transitions the application code performs.

## 3. Scope

### In Scope
- `Order.Status` enum and the `orders.status` CHECK constraint.

### Out of Scope
- Shipment statuses (SPEC-SHIP-003).

## 4. Functional Requirements

- **FR-ORDER-007.1** — The system shall support the statuses CREATED, PAID, CONFIRMED, SHIPPED, DELIVERED, CANCELLED and RETURNED.
- **FR-ORDER-007.2** — `Order.Status.isCancellable()` shall be true only for CREATED, PAID and CONFIRMED.
- **FR-ORDER-007.3** — A new order shall be in status CREATED (SPEC-ORDER-001).
- **FR-ORDER-007.4** — A successful payment shall set PAID (SPEC-PAY-001).
- **FR-ORDER-007.5** — A successful cancellation shall set CANCELLED (SPEC-ORDER-004).

## 5. Business Rules

- **BR-ORDER-007.1** — No service or controller code sets CONFIRMED, SHIPPED, DELIVERED or RETURNED; those values appear only through seed SQL/JSON (D-09).
- **BR-ORDER-007.2** — The frontend maps status values to labels and colours `[see MyOrdersPage]`.

## 6. User Workflow

1. CREATED → PAID (payment) → CANCELLED (user cancel, within window).

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

`orders.status` VARCHAR(20) CHECK in the seven values; index `orders_status_idx`.

## 9. Frontend Integration

`MyOrdersPage` displays the status.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/order/entity/Order.java` — `Status` enum and `isCancellable`.
- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — Sets CREATED and CANCELLED.
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` — Sets PAID.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a new order
WHEN it is created
THEN its status is CREATED

GIVEN a status of SHIPPED
WHEN `isCancellable()` is evaluated
THEN it returns false

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-ORDER-001
- SPEC-PAY-001

## 16. Traceability

- Specification ID: SPEC-ORDER-007
- Requirement IDs: FR-ORDER-007.1, FR-ORDER-007.2, FR-ORDER-007.3, FR-ORDER-007.4, FR-ORDER-007.5, BR-ORDER-007.1, BR-ORDER-007.2
- Backend source files: `backend/src/main/java/com/bookworm/order/entity/Order.java`; `backend/src/main/java/com/bookworm/order/service/OrderService.java`; `backend/src/main/java/com/bookworm/payment/service/PaymentService.java`
- Frontend source files: `frontend/src/features/order/MyOrdersPage.tsx`
- API endpoints: None
- Entities and tables: `Order` → `orders (status)` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. Only CREATED, PAID and CANCELLED are produced by service code; other statuses exist only in the enum, schema and seed data

## 18. Constraints and Limitations

- There is no admin or system process to advance an order to SHIPPED or DELIVERED.
