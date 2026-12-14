# Business Rules

Business rules verified in the existing implementation. Each ID is defined in the referenced specification.

| Rule ID | Specification | Rule | Primary Source |
|---|---|---|---|
| BR-FOUND-001.1 | SPEC-FOUND-001 | Controllers are mounted under `/api/v1` (each controller declares its own `@RequestMapping` prefix beginning with `/api/v1`). | `backend/pom.xml` |
| BR-FOUND-002.1 | SPEC-FOUND-002 | Secrets (JWT secret, DB credentials) are supplied via environment variables, not hard-coded in the base configuration. | `backend/src/main/resources/application.yml` |
| BR-FOUND-003.1 | SPEC-FOUND-003 | Internal exception details are not returned for unhandled exceptions (generic 500 message). | `backend/src/main/java/com/bookworm/common/GlobalExceptionHandler.java` |
| BR-FOUND-004.1 | SPEC-FOUND-004 | Controllers are the source of truth for API behaviour; `api-spec/openapi.yaml` is a secondary artefact. | `backend/src/main/resources/application.yml` |
| BR-AUTH-001.1 | SPEC-AUTH-001 | Email uniqueness is checked with the email exactly as submitted, then the email is stored lower-cased; a differently-cased duplicate is therefore guarded only by the database unique constraint `users_email_uk` `[NOT VERIFIED IN SOURCE CODE: runtime behaviour for case-variant duplicates]`. | `backend/src/main/java/com/bookworm/member/controller/AuthController.java` |
| BR-AUTH-001.2 | SPEC-AUTH-001 | Self-registration cannot create an ADMIN user (role fixed to CUSTOMER in `AuthService.register`). | `backend/src/main/java/com/bookworm/member/controller/AuthController.java` |
| BR-AUTH-002.1 | SPEC-AUTH-002 | The email used to look up the user after authentication is the submitted email without lower-casing; stored emails are lower-case `[NOT VERIFIED IN SOURCE CODE: behaviour with mixed-case input depends on database collation]`. | `backend/src/main/java/com/bookworm/member/controller/AuthController.java` |
| BR-AUTH-003.1 | SPEC-AUTH-003 | `expiresIn` in `TokenResponse` is the constant `15 * 60` regardless of the configured TTL. | `backend/src/main/java/com/bookworm/security/JwtTokenProvider.java` |
| BR-AUTH-004.1 | SPEC-AUTH-004 | Refresh tokens are single-use: the presented token is revoked on every successful refresh. | `backend/src/main/java/com/bookworm/member/controller/AuthController.java` |
| BR-AUTH-004.2 | SPEC-AUTH-004 | `RefreshTokenRepository.revokeAllForUser` is declared but not called by `AuthService` (verified by search of `backend/src/main/java`). | `backend/src/main/java/com/bookworm/member/controller/AuthController.java` |
| BR-AUTH-005.1 | SPEC-AUTH-005 | Logout is idempotent and silent for unknown tokens. | `backend/src/main/java/com/bookworm/member/controller/AuthController.java` |
| BR-AUTH-007.1 | SPEC-AUTH-007 | Plain-text passwords are never stored. | `backend/src/main/java/com/bookworm/config/SecurityConfig.java` |
| BR-PROFILE-001.1 | SPEC-PROFILE-001 | A user only ever sees their own addresses. | `backend/src/main/java/com/bookworm/member/controller/AddressController.java` |
| BR-PROFILE-002.1 | SPEC-PROFILE-002 | At most one default address is maintained per user through `clearDefaultFlag` (no database constraint enforces this). | `backend/src/main/java/com/bookworm/member/controller/AddressController.java` |
| BR-PROFILE-003.1 | SPEC-PROFILE-003 | Ownership is enforced inside `AddressService` (404, not 403, for non-owners). | `backend/src/main/java/com/bookworm/member/controller/AddressController.java` |
| BR-PROFILE-004.1 | SPEC-PROFILE-004 | `orders.address_id` is `ON DELETE SET NULL`, so deleting an address does not delete past orders; the order retains its shipping snapshot columns. | `backend/src/main/java/com/bookworm/member/controller/AddressController.java` |
| BR-CAT-001.1 | SPEC-CAT-001 | Only books with `is_active = true` are returned (`findBySlugAndActiveTrue`). | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-CAT-005.1 | SPEC-CAT-005 | The fallback runs only when the source book has at least one category. | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-CAT-006.1 | SPEC-CAT-006 | Price and MRP are stored as NUMERIC(10,2). | `backend/src/main/java/com/bookworm/catalog/entity/Book.java` |
| BR-SEARCH-001.1 | SPEC-SEARCH-001 | The search placeholder text in the UI mentions "description" but the query does not match description `[discrepancy between UI text and query]`. | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-SEARCH-002.1 | SPEC-SEARCH-002 | An unrecognised `format` value results in `IllegalArgumentException` and therefore a 500 response (not a validation error). | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-SEARCH-003.1 | SPEC-SEARCH-003 | Sort keys are compared case-insensitively (`toUpperCase`). | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-SEARCH-003.2 | SPEC-SEARCH-003 | The frontend value `RATING` is not a backend key; the backend therefore applies the default `copiesSold` ordering for "Highest Rated" `[discrepancy D-04]`. | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-SEARCH-004.1 | SPEC-SEARCH-004 | No upper bound is enforced on `size` in the controller. | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-SEARCH-005.1 | SPEC-SEARCH-005 | Delivery date skips Sundays when adding ETA days (see SPEC-SHIP-001). | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-SEARCH-006.1 | SPEC-SEARCH-006 | The "Recommended For You" heading is shown to all visitors including guests. | `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` |
| BR-CART-001.1 | SPEC-CART-001 | `/api/v1/cart/**` is permitAll so guests can use the cart without a token. | `backend/src/main/java/com/bookworm/cart/controller/CartController.java` |
| BR-CART-001.2 | SPEC-CART-001 | `carts.session_key` is NOT NULL, UNIQUE, VARCHAR(36). | `backend/src/main/java/com/bookworm/cart/controller/CartController.java` |
| BR-CART-002.1 | SPEC-CART-002 | A user has at most one ACTIVE cart through the lookup `findByUserAndStatus(user, ACTIVE)` (no database constraint enforces this). | `backend/src/main/java/com/bookworm/cart/controller/CartController.java` |
| BR-CART-003.1 | SPEC-CART-003 | `cart_items` is unique on (cart_id, book_id). | `backend/src/main/java/com/bookworm/cart/controller/CartController.java` |
| BR-CART-003.2 | SPEC-CART-003 | Quantity must be at least 1. | `backend/src/main/java/com/bookworm/cart/controller/CartController.java` |
| BR-CART-004.1 | SPEC-CART-004 | `updateItem` does not re-check available stock (verified in `CartService.updateItem`); a quantity above stock is only rejected at order placement. | `backend/src/main/java/com/bookworm/cart/controller/CartController.java` |
| BR-CART-006.1 | SPEC-CART-006 | Merged quantities are summed without a stock check. | `backend/src/main/java/com/bookworm/cart/controller/CartController.java` |
| BR-CART-006.2 | SPEC-CART-006 | Guest cart rows are kept (status MERGED) rather than deleted. | `backend/src/main/java/com/bookworm/cart/controller/CartController.java` |
| BR-CART-007.1 | SPEC-CART-007 | Ownership failure is reported as 422, not 403 or 404. | `backend/src/main/java/com/bookworm/cart/service/CartService.java` |
| BR-CHK-001.1 | SPEC-CHK-001 | The quote is computed by `PricingService.quoteCheckout`, the same method used inside `OrderService.placeOrder`. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-CHK-001.2 | SPEC-CHK-001 | `QuoteRequest.availableGiftPoints` is supplied by the caller for the quote endpoint but is taken from the stored user balance at order placement. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-CHK-002.1 | SPEC-CHK-002 | The 20% cap is computed with `BigDecimal.intValue()`, which truncates. | `backend/src/main/java/com/bookworm/order/service/PricingService.java` |
| BR-CHK-002.2 | SPEC-CHK-002 | 1 gift point equals ₹1. | `backend/src/main/java/com/bookworm/order/service/PricingService.java` |
| BR-CHK-002.3 | SPEC-CHK-002 | Delivery free-threshold is evaluated against the pre-discount subtotal, not the discounted amount. | `backend/src/main/java/com/bookworm/order/service/PricingService.java` |
| BR-CHK-003.1 | SPEC-CHK-003 | The tax rate is 12.36% for all items and regions. | `backend/src/main/java/com/bookworm/order/service/PricingService.java` |
| BR-CHK-004.1 | SPEC-CHK-004 | The threshold test uses the pre-discount subtotal. | `backend/src/main/java/com/bookworm/order/service/PricingService.java` |
| BR-CHK-004.2 | SPEC-CHK-004 | If no default rate row exists and the prefix has no row, `IllegalStateException("No default shipping rate configured")` is thrown (500). | `backend/src/main/java/com/bookworm/order/service/PricingService.java` |
| BR-CHK-005.1 | SPEC-CHK-005 | A new address is always saved with `isDefault: true` when the form is used. | `n/a` |
| BR-CHK-005.2 | SPEC-CHK-005 | `LoginPage` reads router state `from`, not the `redirect` query parameter (D-15). | `n/a` |
| BR-CHK-005.3 | SPEC-CHK-005 | `orderApi.placeOrder` generates a new `Idempotency-Key` (UUID) on each call unless one is passed; `CartPage` does not pass one. | `n/a` |
| BR-CPN-001.1 | SPEC-CPN-001 | Coupon code lookup is case-insensitive; the cart input upper-cases the text. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-CPN-001.2 | SPEC-CPN-001 | The same `applyCoupon` method is used by quote and order placement, where a rule failure raises a 422 instead of a `valid=false` body. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-CPN-002.1 | SPEC-CPN-002 | The discount is deducted before gift points and tax. | `backend/src/main/java/com/bookworm/order/service/PricingService.java` |
| BR-CPN-002.2 | SPEC-CPN-002 | Percent discounts are not capped when `max_discount` is null. | `backend/src/main/java/com/bookworm/order/service/PricingService.java` |
| BR-CPN-003.1 | SPEC-CPN-003 | FREESHIP still has to pass the active, date, usage and minimum-order checks. | `backend/src/main/java/com/bookworm/order/service/PricingService.java` |
| BR-CPN-004.1 | SPEC-CPN-004 | `times_used` has CHECK `>= 0`. | `backend/src/main/java/com/bookworm/order/service/OrderService.java` |
| BR-CPN-004.2 | SPEC-CPN-004 | Order cancellation does not decrement `times_used` (no code in `cancelOrder` touches coupons). | `backend/src/main/java/com/bookworm/order/service/OrderService.java` |
| BR-CPN-005.1 | SPEC-CPN-005 | `users.gift_points >= 0` is enforced by a CHECK constraint. | `backend/src/main/java/com/bookworm/order/service/OrderService.java` |
| BR-CPN-005.2 | SPEC-CPN-005 | The quote endpoint receives the available balance from the request body while order placement uses the stored balance; the frontend does not send the balance, so UI quotes show no gift discount (D-05). | `backend/src/main/java/com/bookworm/order/service/OrderService.java` |
| BR-CPN-006.1 | SPEC-CPN-006 | Points are earned on the amount paid, including tax and delivery. | `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` |
| BR-CPN-006.2 | SPEC-CPN-006 | Cancelling an order does not revoke earned points (no code path). | `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` |
| BR-PAY-001.1 | SPEC-PAY-001 | No check verifies that the order is still in status CREATED, that it is not already paid, or that it is not cancelled (not found in `PaymentService`). | `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java` |
| BR-PAY-001.2 | SPEC-PAY-001 | The amount is taken from the order; the client cannot supply it. | `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java` |
| BR-PAY-001.3 | SPEC-PAY-001 | Because the exception is thrown inside a `@Transactional` method, the FAILED payment row is expected to roll back with the transaction `[NOT VERIFIED IN SOURCE CODE: persistence of FAILED rows]`. | `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java` |
| BR-PAY-001.4 | SPEC-PAY-001 | An invalid `method` string raises `IllegalArgumentException` (500 via the catch-all handler). | `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java` |
| BR-PAY-002.1 | SPEC-PAY-002 | The class Javadoc also mentions a CVV "000" decline rule and a "~200ms" delay; the code implements neither (CVV is not available to the backend; delay is 180 ms). | `backend/src/main/java/com/bookworm/payment/service/PaymentGateway.java` |
| BR-PAY-003.1 | SPEC-PAY-003 | Idempotency is keyed on the header alone; the request body is not compared on replay. | `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` |
| BR-PAY-003.2 | SPEC-PAY-003 | A key longer than 36 characters would not fit the column `[NOT VERIFIED IN SOURCE CODE: validation]`. | `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` |
| BR-PAY-003.3 | SPEC-PAY-003 | The frontend generates `crypto.randomUUID()` per call (fallback string `pay-<ts>-<rand>`). | `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` |
| BR-PAY-004.1 | SPEC-PAY-004 | Both methods receive the caller's email but do not use it: any authenticated user who knows a reference can read or refund that payment. | `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java` |
| BR-PAY-004.2 | SPEC-PAY-004 | Refund does not change the order status, restore stock, reverse gift points or touch the wallet. | `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java` |
| BR-PAY-004.3 | SPEC-PAY-004 | Refund is not restricted to ADMIN (no `@PreAuthorize`). | `backend/src/main/java/com/bookworm/payment/controller/PaymentController.java` |
| BR-PAY-005.1 | SPEC-PAY-005 | Both routes are wrapped by `ProtectedRoute`. | `n/a` |
| BR-ORDER-001.1 | SPEC-ORDER-001 | Order number format is `BW-{year}-{6-digit sequence}`; the sequence comes from an in-memory `AtomicInteger` starting at 200 and incremented before use (first number is 201), so it resets on restart (D-13). | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-001.2 | SPEC-ORDER-001 | `orders.discount` stores the coupon discount only; redeemed points are in `gift_points_redeemed`. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-001.3 | SPEC-ORDER-001 | The order is created in status CREATED; it becomes PAID only through a successful payment. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-001.4 | SPEC-ORDER-001 | The cart row itself stays ACTIVE; only its items are removed. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-001.5 | SPEC-ORDER-001 | A failed stock check throws after the order row was saved; the surrounding transaction is rolled back `[NOT VERIFIED IN SOURCE CODE: runtime behaviour]`. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-001.6 | SPEC-ORDER-001 | Delivery date is computed from the shipping rate of `pin` (SPEC-SHIP-001). | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-002.1 | SPEC-ORDER-002 | Orders of other users are never returned because the query filters by user. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-002.2 | SPEC-ORDER-002 | No validation of `page`/`size` values `[NOT VERIFIED IN SOURCE CODE]`. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-003.1 | SPEC-ORDER-003 | Existence of other users' orders is not disclosed (same 404 for both cases). | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-004.1 | SPEC-ORDER-004 | Cancellation window = 48 hours from `placed_at` (stored as `cancellable_until`). | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-004.2 | SPEC-ORDER-004 | Gift points earned through payment are not revoked. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-004.3 | SPEC-ORDER-004 | The payment is not refunded or changed; the coupon `times_used` is not decremented. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-004.4 | SPEC-ORDER-004 | The Javadoc says "marks refunded"; the code only sets CANCELLED. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-004.5 | SPEC-ORDER-004 | The frontend considers an order cancellable when status is neither CANCELLED nor DELIVERED and `cancellableUntil` is in the future. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-005.1 | SPEC-ORDER-005 | Current book prices are used, not the order's snapshot prices. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-005.2 | SPEC-ORDER-005 | Items that are inactive or out of stock are silently skipped. | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-005.3 | SPEC-ORDER-005 | The frontend flow does not call the reorder endpoint and `orderApi` has no reorder function (D-16). | `backend/src/main/java/com/bookworm/order/controller/OrderController.java` |
| BR-ORDER-006.1 | SPEC-ORDER-006 | The replay check precedes the address and cart checks and does not verify that the replaying user owns the stored order `[NOT VERIFIED IN SOURCE CODE]`. | `backend/src/main/java/com/bookworm/order/service/OrderService.java` |
| BR-ORDER-006.2 | SPEC-ORDER-006 | The request body is not compared on replay. | `backend/src/main/java/com/bookworm/order/service/OrderService.java` |
| BR-ORDER-007.1 | SPEC-ORDER-007 | No service or controller code sets CONFIRMED, SHIPPED, DELIVERED or RETURNED; those values appear only through seed SQL/JSON (D-09). | `backend/src/main/java/com/bookworm/order/entity/Order.java` |
| BR-ORDER-007.2 | SPEC-ORDER-007 | The frontend maps status values to labels and colours `[see MyOrdersPage]`. | `backend/src/main/java/com/bookworm/order/entity/Order.java` |
| BR-SHIP-001.1 | SPEC-SHIP-001 | The estimate endpoint does not validate the PIN format. | `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java` |
| BR-SHIP-001.2 | SPEC-SHIP-001 | Delivery date skips Sundays only; no holidays. | `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java` |
| BR-SHIP-001.3 | SPEC-SHIP-001 | During checkout the delivery charge is computed on the pre-discount subtotal (SPEC-CHK-001). | `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java` |
| BR-SHIP-002.1 | SPEC-SHIP-002 | The caller is not compared to the order owner: any authenticated user can read any order's shipment (D-12). | `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java` |
| BR-SHIP-002.2 | SPEC-SHIP-002 | The frontend requests `/shipping/tracking/{orderNumber}`, which has no backend mapping, so the call fails (D-01). | `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java` |
| BR-SHIP-002.3 | SPEC-SHIP-002 | Seed data creates shipments only for orders BW-2026-000001 and BW-2026-000002. | `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java` |
| BR-SHIP-003.1 | SPEC-SHIP-003 | Shipments are inserted only by seed data (V3 SQL and the H2 seeder). | `backend/src/main/java/com/bookworm/shipping/entity/Shipment.java` |
| BR-REV-001.1 | SPEC-REV-001 | The endpoint is public (permitAll for GET `/books/**`). | `backend/src/main/java/com/bookworm/review/controller/ReviewController.java` |
| BR-REV-001.2 | SPEC-REV-001 | The frontend `catalogApi.getReviews` is typed `Review[]` but the backend returns a page object with a `content` array, so the page cannot read the list as written `[behaviour at runtime NOT VERIFIED IN SOURCE CODE]` (D-03). | `backend/src/main/java/com/bookworm/review/controller/ReviewController.java` |
| BR-REV-002.1 | SPEC-REV-002 | One review per user per book (service check plus unique constraint `reviews_user_book_uk`). | `backend/src/main/java/com/bookworm/review/controller/ReviewController.java` |
| BR-REV-002.2 | SPEC-REV-002 | No purchase requirement exists (the service does not check order history). | `backend/src/main/java/com/bookworm/review/controller/ReviewController.java` |
| BR-REV-002.3 | SPEC-REV-002 | On any submission error the page shows "Failed to submit review. Please try again." | `backend/src/main/java/com/bookworm/review/controller/ReviewController.java` |
| BR-REV-003.1 | SPEC-REV-003 | The recalculation runs only on review submission; seed data computes averages in SQL at the end of V3. | `backend/src/main/java/com/bookworm/review/service/ReviewService.java` |
| BR-REV-003.2 | SPEC-REV-003 | Averages feed sorting BEST_RATED, recommendations and top-rated fallback. | `backend/src/main/java/com/bookworm/review/service/ReviewService.java` |
| BR-WISH-001.1 | SPEC-WISH-001 | The wishlist is created lazily on first add. | `backend/src/main/java/com/bookworm/wishlist/controller/WishlistController.java` |
| BR-WISH-001.2 | SPEC-WISH-001 | Books are returned regardless of their active flag `[NOT VERIFIED IN SOURCE CODE: filtering]`. | `backend/src/main/java/com/bookworm/wishlist/controller/WishlistController.java` |
| BR-WISH-002.1 | SPEC-WISH-002 | Adding an already-saved book is a no-op (idempotent). | `backend/src/main/java/com/bookworm/wishlist/controller/WishlistController.java` |
| BR-WISH-002.2 | SPEC-WISH-002 | The request body is a raw `Map<String, Long>` without validation; a missing `bookId` is not handled specifically `[NOT VERIFIED IN SOURCE CODE: resulting status]`. | `backend/src/main/java/com/bookworm/wishlist/controller/WishlistController.java` |
| BR-WISH-003.1 | SPEC-WISH-003 | `WishlistPage` calls the removal both through a `useMutation` and an inline handler that awaits `removeFromWishlist` and then invalidates the query. | `backend/src/main/java/com/bookworm/wishlist/controller/WishlistController.java` |
| BR-WISH-004.1 | SPEC-WISH-004 | The last constructor argument of `BookDetailResponse` carries the flag; the record component is named `isWishlisted` and the frontend type `Book.isWishlisted` uses the same name. | `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` |
| BR-FOLLOW-001.1 | SPEC-FOLLOW-001 | The native SQL uses `ON CONFLICT`, which is PostgreSQL syntax; whether the H2 profile accepts it is `[NOT VERIFIED IN SOURCE CODE]`. | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-FOLLOW-001.2 | SPEC-FOLLOW-001 | Primary key `(user_id, author_id)` prevents duplicates. | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-FOLLOW-002.1 | SPEC-FOLLOW-002 | Idempotent from the caller's point of view. | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-FOLLOW-003.1 | SPEC-FOLLOW-003 | `GET /authors/**` is permitAll in `SecurityConfig`, so the endpoint is reachable without a token; the controller then dereferences the null principal and a `NullPointerException` results (500 via the catch-all handler) `[runtime result NOT VERIFIED IN SOURCE CODE]`. | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-FOLLOW-003.2 | SPEC-FOLLOW-003 | The frontend route `/writers` is wrapped by `ProtectedRoute` (SPEC-UI-002). | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-FOLLOW-003.3 | SPEC-FOLLOW-003 | The service issues one author query and one book query per followed author (N+1 pattern). | `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` |
| BR-REC-001.1 | SPEC-REC-001 | Only already-ordered books are excluded; the class Javadoc also claims that out-of-stock books and books in the cart are excluded, but no such filter exists in the code (D-22). | `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` |
| BR-REC-001.2 | SPEC-REC-001 | A candidate with no categories would cause a division by zero (`NaN`); candidates are selected by category join so this cannot occur through the query `[NOT VERIFIED IN SOURCE CODE: runtime]`. | `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` |
| BR-REC-001.3 | SPEC-REC-001 | Orders of any status, including CANCELLED, contribute to the history. | `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` |
| BR-REC-002.1 | SPEC-REC-002 | The operation summary says "this month" but no time filter is applied; ordering uses the cumulative `copies_sold` value. | `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` |
| BR-REC-004.1 | SPEC-REC-004 | The backend path for personalised results is `/for-me` and the size parameter is `size`; so the personalised URL has no backend mapping, and `limit` is ignored by the other two (backend default 10 applies) (D-02). | `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` |
| BR-REC-004.2 | SPEC-REC-004 | Sections render an empty grid when data is missing (query default `[]`). | `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` |
| BR-ADMIN-001.1 | SPEC-ADMIN-001 | Slug uniqueness is not checked; a duplicate slug would violate the database unique constraint `[resulting HTTP status NOT VERIFIED IN SOURCE CODE]`. | `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` |
| BR-ADMIN-001.2 | SPEC-ADMIN-001 | An unrecognised `format` raises `IllegalArgumentException` and results in HTTP 500 via the catch-all handler. | `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` |
| BR-ADMIN-001.3 | SPEC-ADMIN-001 | The returned detail has `followed` false for the author and `isWishlisted` false. | `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` |
| BR-ADMIN-002.1 | SPEC-ADMIN-002 | Update is a full overwrite: optional fields absent from the request overwrite stored values with null (language falls back to "English"); stock quantity is overwritten by `stockQuantity` (default 0 when omitted). | `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` |
| BR-ADMIN-002.2 | SPEC-ADMIN-002 | Re-activates a previously deactivated book as a side effect. | `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` |
| BR-ADMIN-002.3 | SPEC-ADMIN-002 | Changing a title changes the slug, which changes the public URL of the book. | `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` |
| BR-ADMIN-003.1 | SPEC-ADMIN-003 | Active-only queries (catalogue, detail by slug, recommendations, related) exclude deactivated books; existing orders and carts keep their references. | `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` |
| BR-ADMIN-003.2 | SPEC-ADMIN-003 | Existing cart items for a deactivated book are not removed `[NOT VERIFIED IN SOURCE CODE]`. | `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` |
| BR-ADMIN-004.1 | SPEC-ADMIN-004 | No filtering by status or user. | `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` |
| BR-ADMIN-005.1 | SPEC-ADMIN-005 | Coupons are inserted by Flyway V2/V3 and the H2 seeder only. | `backend/src/main/java/com/bookworm/order/entity/Coupon.java` |
| BR-ADMIN-006.1 | SPEC-ADMIN-006 | The login page contains a demo-admin hint, but no admin screen follows it. | `n/a` |
| BR-UI-001.1 | SPEC-UI-001 | `/orders` and `/my-orders` render the same `MyOrdersPage`. | `n/a` |
| BR-UI-001.2 | SPEC-UI-001 | The cart page is public; sign-in is requested when proceeding to checkout (SPEC-CHK-005). | `n/a` |
| BR-UI-001.3 | SPEC-UI-001 | No route exists for profile, addresses or administration (D-19). | `n/a` |
| BR-UI-002.1 | SPEC-UI-002 | The guard is a client-side convenience only; the backend enforces access (SPEC-SEC-001). | `n/a` |
| BR-UI-002.2 | SPEC-UI-002 | Only `from.pathname` is kept (query strings are dropped). | `n/a` |
| BR-UI-002.3 | SPEC-UI-002 | `CartPage` redirects guests with `?redirect=/cart`, which `LoginPage` does not read (D-15). | `n/a` |
| BR-UI-003.1 | SPEC-UI-003 | The dropdown closes when a click lands outside `#user-menu-button` and `#user-dropdown`. | `n/a` |
| BR-UI-003.2 | SPEC-UI-003 | The navigation row is hidden below the `md` breakpoint (`hidden md:flex`). | `n/a` |
| BR-UI-004.1 | SPEC-UI-004 | The home page add-to-cart action calls `addItem(bookId, 1)` and ignores errors. | `n/a` |
| BR-UI-004.2 | SPEC-UI-004 | The home recommendation calls use mismatched URLs (SPEC-REC-004). | `n/a` |
| BR-UI-005.1 | SPEC-UI-005 | The page is public; wishlist, follow and review actions fail for signed-out users with authentication errors; the review form shows "Please sign in to submit a review". | `n/a` |
| BR-UI-006.1 | SPEC-UI-006 | Details are documented in the referenced specifications to avoid duplication. | `n/a` |
| BR-UI-007.1 | SPEC-UI-007 | Tokens are stored in `localStorage`. | `n/a` |
| BR-UI-007.2 | SPEC-UI-007 | Unauthenticated 401 responses on public pages trigger the same flow. | `n/a` |
| BR-UI-007.3 | SPEC-UI-007 | With the Docker build `VITE_API_BASE_URL=http://localhost:8080` has no `/api/v1` suffix (D-17). | `n/a` |
| BR-UI-008.1 | SPEC-UI-008 | `frontend/index.html` runs an inline script reading key `bw-theme` (hyphen) and adds that value (default "dark") as a class on `<html>` before React starts; the context uses `bw_theme` (underscore). The inline script therefore never sees the saved choice, so a saved light theme only takes effect after React mounts (D-25). | `n/a` |
| BR-UI-008.2 | SPEC-UI-008 | The Tailwind config uses `darkMode: "class"`, but styling relies on CSS variables. | `n/a` |
| BR-UI-009.1 | SPEC-UI-009 | `tailwind.config.js` defines the font family key `display` while pages use `font-serif`; Tailwind's default serif stack applies unless overridden `[VISUAL RESULT NOT VERIFIED IN SOURCE CODE]`. | `n/a` |
| BR-SEC-001.1 | SPEC-SEC-001 | Because `GET /authors/**` is public, `GET /authors/followed` passes the URL rule; the controller needs a principal (D-07). | `backend/src/main/java/com/bookworm/config/SecurityConfig.java` |
| BR-SEC-001.2 | SPEC-SEC-001 | Because `/cart/**` is public, `POST /cart/merge` passes the URL rule; its controller needs a principal (D-07). | `backend/src/main/java/com/bookworm/config/SecurityConfig.java` |
| BR-SEC-001.3 | SPEC-SEC-001 | `POST /coupons/validate` is not covered by the public rule (only GET is listed) and therefore requires authentication (D-06). | `backend/src/main/java/com/bookworm/config/SecurityConfig.java` |
| BR-SEC-001.4 | SPEC-SEC-001 | Within `/api/v1/books/**`, `GET /books/{id}/reviews` is public while `POST /books/{id}/reviews` requires authentication. | `backend/src/main/java/com/bookworm/config/SecurityConfig.java` |
| BR-SEC-001.5 | SPEC-SEC-001 | Unauthenticated access to a protected URL is answered by Spring Security (401) `[exact response body NOT VERIFIED IN SOURCE CODE]`. | `backend/src/main/java/com/bookworm/config/SecurityConfig.java` |
| BR-SEC-002.1 | SPEC-SEC-002 | Default origin is `http://localhost:5173` (override with `CORS_ALLOWED_ORIGINS`). | `backend/src/main/java/com/bookworm/config/SecurityConfig.java` |
| BR-SEC-002.2 | SPEC-SEC-002 | The `docker-compose.yml` default adds `http://frontend`. | `backend/src/main/java/com/bookworm/config/SecurityConfig.java` |
| BR-SEC-002.3 | SPEC-SEC-002 | Disabling CSRF is consistent with bearer-token authentication kept in `localStorage`; no cookie-based session exists. | `backend/src/main/java/com/bookworm/config/SecurityConfig.java` |
| BR-SEC-003.1 | SPEC-SEC-003 | Where ownership fails the service answers 404 (orders, addresses, payments initiation) or 422 (cart items) so as to not disclose existence. | `backend/src/main/java/com/bookworm/order/service/OrderService.java` |
| BR-SEC-003.2 | SPEC-SEC-003 | Idempotent replays return the stored order or payment before any ownership check. | `backend/src/main/java/com/bookworm/order/service/OrderService.java` |
| BR-SEC-004.1 | SPEC-SEC-004 | Roles allowed by the schema are GUEST, CUSTOMER and ADMIN; only CUSTOMER and ADMIN are used by code and seeds. | `backend/src/main/java/com/bookworm/config/SecurityConfig.java` |
| BR-SEC-004.2 | SPEC-SEC-004 | No endpoint outside `/admin` checks roles, so refund and other sensitive operations are available to any authenticated user (SPEC-PAY-004). | `backend/src/main/java/com/bookworm/config/SecurityConfig.java` |
| BR-DB-001.1 | SPEC-DB-001 | Migrations are append-only; changes require a new versioned file. | `backend/src/main/resources/db/migration/V1__schema.sql` |
| BR-DB-001.2 | SPEC-DB-001 | The `docker` profile and default profile use Flyway; the `h2` profile disables it. | `backend/src/main/resources/db/migration/V1__schema.sql` |
| BR-DB-002.1 | SPEC-DB-002 | Order items keep a title snapshot and a nullable `book_id` (ON DELETE SET NULL) so history survives book removal. | `backend/src/main/java/com/bookworm/member/entity/User.java` |
| BR-DB-002.2 | SPEC-DB-002 | Orders keep copies of the shipping address plus a nullable `address_id` (ON DELETE SET NULL). | `backend/src/main/java/com/bookworm/member/entity/User.java` |
| BR-DB-002.3 | SPEC-DB-002 | Prices on orders are stored at placement time; cart lines store `unit_price_snapshot` but totals use current prices (SPEC-CART-002). | `backend/src/main/java/com/bookworm/member/entity/User.java` |
| BR-DB-003.1 | SPEC-DB-003 | The database constraint `stock_quantity >= 0` is a second line of defence behind the service stock checks. | `backend/src/main/resources/db/migration/V1__schema.sql` |
| BR-DB-003.2 | SPEC-DB-003 | No unique constraint exists on `categories.name` or on `publishers.name`. | `backend/src/main/resources/db/migration/V1__schema.sql` |
| BR-DB-004.1 | SPEC-DB-004 | Seed accounts are demonstration data and must not be used in production. | `backend/src/main/resources/db/migration/V2__reference_data.sql` |
| BR-DB-004.2 | SPEC-DB-004 | The administrator seeded by V3 has the email `admin@bookworm.in`, whereas `README.md`, `run.sh` and `LoginPage` mention `admin@shelfspace.in` (D-14). | `backend/src/main/resources/db/migration/V2__reference_data.sql` |
| BR-DB-004.3 | SPEC-DB-004 | Seeded orders: BW-2026-000001 DELIVERED, 000002 SHIPPED (shipment IN_TRANSIT), 000003 CREATED (cancellable), 000004–000006 DELIVERED (WALLET payments) for the first customer; 000010 DELIVERED (coupon discount 100) and 000011 CONFIRMED for the second. | `backend/src/main/resources/db/migration/V2__reference_data.sql` |
| BR-DB-005.1 | SPEC-DB-005 | Data created by the seeder differs from V2/V3 (coupons, shipping rates, users) (D-21). | `backend/src/main/resources/application-h2.yml` |
| BR-DB-005.2 | SPEC-DB-005 | Whether wishlist, follow and review data are seeded for H2 is `[NOT VERIFIED IN SOURCE CODE]`. | `backend/src/main/resources/application-h2.yml` |
| BR-DB-005.3 | SPEC-DB-005 | The H2 console endpoint is enabled by this profile; it is not intended for production. | `backend/src/main/resources/application-h2.yml` |
| BR-DB-005.4 | SPEC-DB-005 | The native query `INSERT … ON CONFLICT DO NOTHING` in the follow feature is PostgreSQL syntax `[H2 compatibility NOT VERIFIED IN SOURCE CODE]`. | `backend/src/main/resources/application-h2.yml` |
| BR-DB-006.1 | SPEC-DB-006 | Other tables (for example `reviews`, `payments`, `coupons`) have only `created_at` set by the database default or no audit column at all. | `backend/src/main/java/com/bookworm/common/AuditableEntity.java` |
| BR-INFRA-001.1 | SPEC-INFRA-001 | Default values in `docker-compose.yml` include development credentials and a development JWT secret; they are placeholders for local use. | `docker-compose.yml` |
| BR-INFRA-001.2 | SPEC-INFRA-001 | The default `VITE_API_BASE_URL=http://localhost:8080` has no `/api/v1` path while the client appends endpoint paths to it (D-17). | `docker-compose.yml` |
| BR-INFRA-001.3 | SPEC-INFRA-001 | The `db` service publishes 5432 on all host interfaces. | `docker-compose.yml` |
| BR-INFRA-002.1 | SPEC-INFRA-002 | The backend Dockerfile copies a pre-built JAR; the JAR must be produced beforehand with Maven (`target/bookworm-*.jar`), it does not build the code itself. | `backend/Dockerfile` |
| BR-INFRA-002.2 | SPEC-INFRA-002 | The frontend Dockerfile does not set a non-root USER explicitly `[inherits base image default, NOT VERIFIED IN SOURCE CODE]`. | `backend/Dockerfile` |
| BR-INFRA-002.3 | SPEC-INFRA-002 | Base images are pulled from the Red Hat registry and require registry access. | `backend/Dockerfile` |
| BR-INFRA-003.1 | SPEC-INFRA-003 | The proxy uses the compose service name `backend`; outside Compose it would not resolve. | `frontend/nginx.conf` |
| BR-INFRA-003.2 | SPEC-INFRA-003 | Because the compose build sets `VITE_API_BASE_URL` to an absolute backend URL the browser may bypass this proxy (D-17). | `frontend/nginx.conf` |
| BR-INFRA-004.1 | SPEC-INFRA-004 | Both scripts search for `target/shelfspace-*.jar`, but `pom.xml` uses artifactId `bookworm` and version `1.0.0`, producing `bookworm-1.0.0.jar`; the scripts therefore report "Backend JAR not found" (D-14). `run.sh` also uses `POSTGRES_USER`/`POSTGRES_DB` fallbacks `shelfspace` in its wait loop. | `run.sh` |
| BR-INFRA-004.2 | SPEC-INFRA-004 | The scripts print the admin demo email `admin@shelfspace.in`, which differs from the seeded `admin@bookworm.in` (D-14). | `run.sh` |
| BR-INFRA-004.3 | SPEC-INFRA-004 | `run.sh` registers a cleanup trap that stops the db container and kills background processes on exit. | `run.sh` |
| BR-INFRA-005.1 | SPEC-INFRA-005 | `application.yml` provides development defaults for database credentials (`bookworm` / `bookworm_dev`) if no environment variable is set. | `.env.example` |
| BR-INFRA-005.2 | SPEC-INFRA-005 | The CI workflow supplies test-only secrets through step-level environment variables. | `.env.example` |
| BR-INFRA-005.3 | SPEC-INFRA-005 | The `local` and `h2` profile files and `docker-compose.yml` contain development-only literal values. | `.env.example` |
| BR-INFRA-006.1 | SPEC-INFRA-006 | The frontend `lint` step depends on an ESLint configuration; no ESLint config file was found in the frontend directory (D-18), so this step is expected to fail `[NOT VERIFIED IN SOURCE CODE: CI run result]`. | `.github/workflows/ci.yml` |
| BR-INFRA-006.2 | SPEC-INFRA-006 | The backend `verify` phase includes the JaCoCo `check` goal with a 0.80 line-coverage minimum (SPEC-TEST-003). | `.github/workflows/ci.yml` |
| BR-INFRA-006.3 | SPEC-INFRA-006 | The `spec-drift` job only counts paths; the YAML file is read but not parsed. | `.github/workflows/ci.yml` |
| BR-TEST-001.1 | SPEC-TEST-001 | `src/test/resources` is empty, so tests rely on the main `h2` profile. | `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` |
| BR-TEST-001.2 | SPEC-TEST-001 | The pom declares Testcontainers (junit-jupiter, postgresql) and `spring-security-test` but no test imports them. | `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` |
| BR-TEST-001.3 | SPEC-TEST-001 | The README and CI describe Testcontainers-based tests that do not exist in the repository. | `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` |
| BR-TEST-002.1 | SPEC-TEST-002 | No Playwright configuration or e2e test directory was found, although `npm run e2e` is defined (D-20). | `n/a` |
| BR-TEST-002.2 | SPEC-TEST-002 | `@vitest/coverage-v8` is installed; no coverage threshold is configured. | `n/a` |
| BR-TEST-003.1 | SPEC-TEST-003 | With three backend tests the 80% line-coverage gate is not expected to be met (D-20); this was not measured. | `backend/pom.xml` |
| BR-TEST-003.2 | SPEC-TEST-003 | No ESLint configuration file was found, so the lint script is not expected to run successfully (D-18). | `backend/pom.xml` |
| BR-TEST-003.3 | SPEC-TEST-003 | No SAST, dependency-scanning or container-scanning step exists in the workflow. | `backend/pom.xml` |
| BR-TEST-004.1 | SPEC-TEST-004 | This specification introduces no new test; it is a register of verified absences. | `n/a` |
