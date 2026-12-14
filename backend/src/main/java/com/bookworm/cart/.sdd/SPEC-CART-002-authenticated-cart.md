# SPEC-CART-002: Authenticated Cart

## 1. Specification Metadata

- Specification ID: SPEC-CART-002
- Feature Name: Authenticated Cart
- Domain: CART
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-CART-001, SPEC-CART-006, SPEC-CHK-001
- Related Tasks: TASK-CART-002

## 2. Purpose

Gives each signed-in user one persistent ACTIVE cart tied to their account.

## 3. Scope

### In Scope
- Cart resolution by user and status ACTIVE.

### Out of Scope
- Guest carts.

## 4. Functional Requirements

- **FR-CART-002.1** — When the request carries an authenticated principal, the system shall find the user's ACTIVE cart or create a new one with a random UUID session key.
- **FR-CART-002.2** — The system shall ignore the `X-Session-Key` header for authenticated reads.
- **FR-CART-002.3** — The checkout and order services shall use `CartService.resolveCartForOrder`, which returns the user's ACTIVE cart or fails with 404 "Active cart not found".

## 5. Business Rules

- **BR-CART-002.1** — A user has at most one ACTIVE cart through the lookup `findByUserAndStatus(user, ACTIVE)` (no database constraint enforces this).

## 6. User Workflow

1. User signs in.
2. `CartProvider` merges the guest cart (SPEC-CART-006) or fetches the cart.
3. All later cart calls resolve the user's cart from the JWT.

## 7. API Specification

### GET `/api/v1/cart`
- Controller method: `CartController.getCart`
- Authentication: Bearer JWT
- Request headers: `X-Session-Key` (guest identity, optional), `Authorization: Bearer` (optional)
- Request: None
- Response: `CartResponse`
- Status codes: 200; 404 user not found
- Validation: None declared

## 8. Data Model

`carts.user_id` FK to `users` ON DELETE CASCADE.

## 9. Frontend Integration

`CartContext` refreshes the cart after authentication.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/cart/controller/CartController.java` — Cart REST endpoints under `/api/v1/cart`.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — Cart business logic.
- `backend/src/main/java/com/bookworm/cart/entity/Cart.java` — JPA entity for `carts` (extends `AuditableEntity`).
- `backend/src/main/java/com/bookworm/cart/entity/CartItem.java` — JPA entity for `cart_items`.
- `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java` — Cart lookups by user/status and session key/status.
- `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java` — Item lookups and `deleteByCart`.
- `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java` — Cart response record with nested `CartItemResponse`.
- `backend/src/main/java/com/bookworm/member/repository/UserRepository.java` — User lookup by email.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

The user is derived from the validated JWT, not from request parameters.

## 13. Acceptance Criteria

GIVEN a signed-in user without a cart
WHEN GET /api/v1/cart is called
THEN an ACTIVE cart owned by the user is created and returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-003

## 16. Traceability

- Specification ID: SPEC-CART-002
- Requirement IDs: FR-CART-002.1, FR-CART-002.2, FR-CART-002.3, BR-CART-002.1
- Backend source files: `backend/src/main/java/com/bookworm/cart/controller/CartController.java`; `backend/src/main/java/com/bookworm/cart/service/CartService.java`; `backend/src/main/java/com/bookworm/cart/entity/Cart.java`; `backend/src/main/java/com/bookworm/cart/entity/CartItem.java`; `backend/src/main/java/com/bookworm/cart/repository/CartRepository.java`; `backend/src/main/java/com/bookworm/cart/repository/CartItemRepository.java`; `backend/src/main/java/com/bookworm/cart/dto/CartResponse.java`; `backend/src/main/java/com/bookworm/member/repository/UserRepository.java`
- Frontend source files: `frontend/src/context/CartContext.tsx`; `frontend/src/api/endpoints.ts`; `frontend/src/features/cart/CartPage.tsx`; `frontend/src/types/index.ts`
- API endpoints: `GET /api/v1/cart` → `CartController#getCart`
- Entities and tables: `Cart` → `carts` (V1__schema.sql); `CartItem` → `cart_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- After an order is placed the cart row remains ACTIVE and only its items are deleted (SPEC-ORDER-001).
