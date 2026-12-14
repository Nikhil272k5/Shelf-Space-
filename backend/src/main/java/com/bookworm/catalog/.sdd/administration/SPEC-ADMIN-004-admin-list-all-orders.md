# SPEC-ADMIN-004: Admin: List All Orders

## 1. Specification Metadata

- Specification ID: SPEC-ADMIN-004
- Feature Name: Admin: List All Orders
- Domain: ADMIN
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-ORDER-002, SPEC-SEC-004
- Related Tasks: TASK-ADMIN-004

## 2. Purpose

Lets an administrator list every order in the system.

## 3. Scope

### In Scope
- `GET /api/v1/admin/orders`.

### Out of Scope
- Per-user history (SPEC-ORDER-002).

## 4. Functional Requirements

- **FR-ADMIN-004.1** — The system shall expose `GET /api/v1/admin/orders` restricted to ADMIN with `page` (default 0) and `size` (default 20).
- **FR-ADMIN-004.2** — The system shall return all orders newest first as `Page<OrderResponse>`.

## 5. Business Rules

- **BR-ADMIN-004.1** — No filtering by status or user.

## 6. User Workflow

1. Admin calls the endpoint.
2. `OrderService.listAllOrders` returns the page.

## 7. API Specification

### GET `/api/v1/admin/orders?page=&size=`
- Controller method: `AdminController.listAllOrders`
- Authentication: Bearer JWT with role ADMIN
- Request headers: None specific
- Request: None
- Response: Spring `Page<OrderResponse>`
- Status codes: 200; 401; 403
- Validation: None declared

## 8. Data Model

Reads `orders`, `order_items`.

## 9. Frontend Integration

No frontend integration.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` — Admin endpoints under `/api/v1/admin`; class-level `@PreAuthorize("hasRole('ADMIN')")`.
- `backend/src/main/java/com/bookworm/catalog/dto/BookWriteRequest.java` — Request record.
- `backend/src/main/java/com/bookworm/catalog/entity/Book.java` — Book entity.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — Persistence.
- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — `listAllOrders`.
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java` — `findAllByOrderByPlacedAtDesc`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN orders from several users
WHEN GET /api/v1/admin/orders is called by an admin
THEN orders of all users are returned

GIVEN a customer JWT
WHEN the call is made
THEN HTTP 403 is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-ORDER-001
- SPEC-SEC-004

## 16. Traceability

- Specification ID: SPEC-ADMIN-004
- Requirement IDs: FR-ADMIN-004.1, FR-ADMIN-004.2, BR-ADMIN-004.1
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java`; `backend/src/main/java/com/bookworm/catalog/dto/BookWriteRequest.java`; `backend/src/main/java/com/bookworm/catalog/entity/Book.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`; `backend/src/main/java/com/bookworm/order/service/OrderService.java`; `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`
- Frontend source files: None
- API endpoints: `GET /api/v1/admin/orders` → `AdminController#listAllOrders`
- Entities and tables: `Order` → `orders` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- None identified beyond the cross-cutting items in `.sdd/IMPLEMENTATION_BASELINE.md`.
