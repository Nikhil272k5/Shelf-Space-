# SPEC-CART-003: Add Cart Item

## 1. Specification Metadata

- Specification ID: SPEC-CART-003
- Feature Name: Add Cart Item
- Domain: CART
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-CART-001, SPEC-CART-002, SPEC-CART-004
- Related Tasks: TASK-CART-003

## 2. Purpose

Adds a quantity of a book to the caller's cart, accumulating if the book is already present.

## 3. Scope

### In Scope
- `POST /api/v1/cart/items`.
- Stock check.
- Price snapshot.

### Out of Scope
- Quantity changes of existing lines (SPEC-CART-004).

## 4. Functional Requirements

- **FR-CART-003.1** — The system shall expose `POST /api/v1/cart/items` with `{bookId, quantity}` and return the full updated `CartResponse`.
- **FR-CART-003.2** — The system shall respond 404 when the book does not exist or is inactive ("Book not available").
- **FR-CART-003.3** — The system shall respond 409 "Insufficient stock for: {title}" when existing quantity plus requested quantity exceeds `stock_quantity`.
- **FR-CART-003.4** — The system shall add to the quantity of an existing line for the same book, otherwise create a line with `unit_price_snapshot` = current book price.
- **FR-CART-003.5** — The `lineTotal` returned shall be the current book price multiplied by the quantity (not the snapshot).

## 5. Business Rules

- **BR-CART-003.1** — `cart_items` is unique on (cart_id, book_id).
- **BR-CART-003.2** — Quantity must be at least 1.

## 6. User Workflow

1. User clicks "Add to cart" on a card or detail page.
2. `CartContext.addItem` ensures a session key and calls the API.
3. Backend resolves the cart (SPEC-CART-001/002), validates the book and stock, saves the line.
4. Frontend stores the returned cart; header badge updates.

## 7. API Specification

### POST `/api/v1/cart/items`
- Controller method: `CartController.addItem`
- Authentication: Public (permitAll); Bearer optional
- Request headers: `X-Session-Key` (guest identity, optional), `Authorization: Bearer` (optional)
- Request: `CartItemRequest{bookId, quantity}`
- Response: `CartResponse`
- Status codes: 200; 400 validation; 404; 409
- Validation: `bookId` @NotNull; `quantity` @Min(1)

## 8. Data Model

`cart_items` (`quantity` > 0 CHECK, `unit_price_snapshot` NUMERIC(10,2)); reads `books.stock_quantity`.

## 9. Frontend Integration

`BookCard`, `HeroStrip`, `ProductDetailPage`, `HomePage`, `CataloguePage` call `CartContext.addItem`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/cart/controller/CartController.java` — Cart REST endpoints under `/api/v1/cart`.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — Cart business logic.
- `backend/src/main/java/com/bookworm/cart/entity/Cart.java` — JPA entity for `carts` (extends `AuditableEntity`).
- `backend/src/main/java/com/bookworm/cart/entity/CartItem.java` — JPA entity for `cart_items`.
- `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java` — Cart lookups by user/status and session key/status.
- `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java` — Item lookups and `deleteByCart`.
- `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java` — Cart response record with nested `CartItemResponse`.

## 11. Error Handling

404 unknown/inactive book; 409 insufficient stock; 400 invalid body.

## 12. Security Considerations

Stock is checked but not reserved; the authoritative stock decrement happens at order placement under a pessimistic lock (SPEC-ORDER-001).

## 13. Acceptance Criteria

GIVEN an in-stock book
WHEN POST /api/v1/cart/items with quantity 1 is called
THEN the cart contains the book with quantity 1

GIVEN the same book added again
WHEN POST /api/v1/cart/items is called
THEN the existing line quantity is increased

GIVEN a request whose total quantity exceeds stock
WHEN POST /api/v1/cart/items is called
THEN a 409 problem response is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CART-001
- SPEC-CART-002
- SPEC-CAT-001

## 16. Traceability

- Specification ID: SPEC-CART-003
- Requirement IDs: FR-CART-003.1, FR-CART-003.2, FR-CART-003.3, FR-CART-003.4, FR-CART-003.5, BR-CART-003.1, BR-CART-003.2
- Backend source files: `backend/src/main/java/com/bookworm/cart/controller/CartController.java`; `backend/src/main/java/com/bookworm/cart/service/CartService.java`; `backend/src/main/java/com/bookworm/cart/entity/Cart.java`; `backend/src/main/java/com/bookworm/cart/entity/CartItem.java`; `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java`; `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java`; `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java`
- Frontend source files: `frontend/src/context/CartContext.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/features/cart/CartPage.tsx`; `frontend/src/types/index.ts`; `frontend/src/components/BookCard.tsx`; `frontend/src/features/product/ProductDetailPage.tsx`
- API endpoints: `POST /api/v1/cart/items` → `CartController#addItem`
- Entities and tables: `Cart` → `carts` (V1__schema.sql); `CartItem` → `cart_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The response status is 200 (no `@ResponseStatus(CREATED)`).
- Cart `lineTotal` uses the current price while the order uses the current price at placement; `unit_price_snapshot` is displayed but not used for totals.
