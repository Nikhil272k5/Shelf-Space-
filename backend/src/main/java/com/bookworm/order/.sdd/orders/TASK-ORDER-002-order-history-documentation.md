# TASK-ORDER-002: Order History — Documentation

## 1. Task Information

- Task ID: TASK-ORDER-002
- Related Specification: SPEC-ORDER-002
- Domain: ORDER
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-ORDER-002 (Order History). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Lets a user list their own orders, newest first.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/order/controller/OrderController.java` — Order REST endpoints under `/api/v1`.
- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — Order business logic.
- `backend/src/main/java/com/bookworm/order/entity/Order.java` — JPA entity `orders` with `Status` enum.
- `backend/src/main/java/com/bookworm/order/entity/OrderItem.java` — JPA entity `order_items`.
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java` — Order queries.
- `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java` — Response record with nested `OrderItemResponse`.

## 4. Requirements Covered

- FR-ORDER-002.1
- FR-ORDER-002.2
- FR-ORDER-002.3
- FR-ORDER-002.4
- BR-ORDER-002.1
- BR-ORDER-002.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/order/controller/OrderController.java`
- `backend/src/main/java/com/bookworm/order/service/OrderService.java`
- `backend/src/main/java/com/bookworm/order/entity/Order.java`
- `backend/src/main/java/com/bookworm/order/entity/OrderItem.java`
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`
- `backend/src/main/java/com/bookworm/order/dto/OrderResponse.java`
- `frontend/src/api/endpoints.ts`
- `frontend/src/types/index.ts`
- `frontend/src/features/order/MyOrdersPage.tsx`

### Newly created documentation files
- `.sdd/specs/09-order-management/SPEC-ORDER-002-order-history.md`
- `.sdd/tasks/TASK-ORDER-002-order-history-documentation.md`

## 6. Execution Workflow

1. User opens `/my-orders`.
2. Frontend requests `GET /orders?page=0&size=20`.
3. Backend returns the page.
4. User expands an order to see items and tracking.

## 7. Acceptance Criteria

- SPEC-ORDER-002 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-ORDER-002 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-ORDER-002 matches the code.
2. Compare the endpoints in SPEC-ORDER-002 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-ORDER-002 (`.sdd/specs/09-order-management/SPEC-ORDER-002-order-history.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
