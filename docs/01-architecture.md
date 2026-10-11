# System Architecture — ShelfSpace

A production-shaped fullstack e-commerce architecture for ShelfSpace.

```mermaid
graph TD
    Client[React 18 SPA + Vite] -->|HTTPS / REST API| Gateway[Spring Boot 3.3.x Application]
    Gateway -->|JPA / Flyway| DB[(PostgreSQL 16 / H2 in-memory)]
    Gateway -->|Simulation| PaymentEngine[Simulated Payment Gateway]
```

## 1. Domain Decomposition

The application is decomposed into cohesive vertical domain packages:

1. **Member Domain (`com.bookworm.member`)**
   - User authentication, registration, JWT issuance & rotation.
   - Address book management (saved addresses, default selection).
   - Profile & Gift points tracking.

2. **Catalog Domain (`com.bookworm.catalog`)**
   - Hierarchical category tree (Fiction, Non-fiction + 19 genres).
   - Books with dual pricing (MRP + selling price), formats, and inventory.
   - Authors, bios, author follow/unfollow interactions.
   - Publishers catalogue.

3. **Cart & Wishlist Domain (`com.bookworm.cart`, `com.bookworm.wishlist`)**
   - Anonymous session carts via `X-Session-Key`.
   - Seamless cart merge upon authentication.
   - Wishlist management with one-click "Move to Cart".

4. **Pricing & Order Domain (`com.bookworm.order`)**
   - Single source-of-truth pricing engine (`/checkout/quote`).
   - Coupon validation with usage limits and order thresholds.
   - 12.36% GST taxation with `HALF_UP` financial rounding.
   - Idempotent order placement (`Idempotency-Key` header).
   - 48-hour order cancellation window with inventory restoration.

5. **Payment Domain (`com.bookworm.payment`)**
   - Pluggable `PaymentGateway` interface.
   - Simulated payment engine supporting Cards (Luhn test patterns), UPI, and Gift Points Wallet.

6. **Shipping Domain (`com.bookworm.shipping`)**
   - Zone/pincode based delivery time calculations and tiered shipping charges.
   - Tracking timeline statuses (Dispatched, In Transit, Delivered).

7. **Reviews & Recommendations (`com.bookworm.review`, `com.bookworm.recommendation`)**
   - Verified ratings and capped 100-character reviews.
   - Algorithm-driven personalised reads, bestsellers, and new launches.

## 2. Cross-Cutting Security

- **Stateless JWT:** Short-lived access tokens with hashed refresh token rotation stored in database.
- **Role-Based Access Control:** `@PreAuthorize` guards for customer vs admin capabilities.
- **Input Sanitization & Validation:** Jakarta Bean Validation + RFC 7807 problem details error responses.
