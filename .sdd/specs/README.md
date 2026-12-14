# Specification Index

All specifications grouped by category. Status values are taken from each specification.

## 00-project-foundation

| Spec | Title | Status |
|---|---|---|
| [SPEC-FOUND-001](00-project-foundation/SPEC-FOUND-001-backend-module-structure.md) | Backend Module Structure | Implemented |
| [SPEC-FOUND-002](../../backend/src/main/resources/.sdd/SPEC-FOUND-002-configuration-and-profiles.md) | Configuration and Spring Profiles | Implemented |
| [SPEC-FOUND-003](../../backend/src/main/java/com/bookworm/common/.sdd/SPEC-FOUND-003-problem-detail-error-handling.md) | RFC 7807 Problem-Detail Error Handling | Implemented |
| [SPEC-FOUND-004](../../api-spec/.sdd/SPEC-FOUND-004-openapi-documentation.md) | OpenAPI Documentation and API Contract File | Partially Implemented |

## 01-user-authentication

| Spec | Title | Status |
|---|---|---|
| [SPEC-AUTH-001](../../backend/src/main/java/com/bookworm/member/.sdd/authentication/SPEC-AUTH-001-user-registration.md) | User Registration | Implemented |
| [SPEC-AUTH-002](../../backend/src/main/java/com/bookworm/member/.sdd/authentication/SPEC-AUTH-002-user-login.md) | User Login | Implemented |
| [SPEC-AUTH-003](../../backend/src/main/java/com/bookworm/security/.sdd/SPEC-AUTH-003-jwt-access-token.md) | JWT Access Token | Implemented |
| [SPEC-AUTH-004](../../backend/src/main/java/com/bookworm/member/.sdd/authentication/SPEC-AUTH-004-refresh-token-rotation.md) | Refresh Token Rotation | Implemented |
| [SPEC-AUTH-005](../../backend/src/main/java/com/bookworm/member/.sdd/authentication/SPEC-AUTH-005-user-logout.md) | User Logout | Implemented |
| [SPEC-AUTH-006](../../backend/src/main/java/com/bookworm/member/.sdd/authentication/SPEC-AUTH-006-current-user-profile.md) | Current User Profile | Implemented |
| [SPEC-AUTH-007](../../backend/src/main/java/com/bookworm/member/.sdd/authentication/SPEC-AUTH-007-password-security.md) | Password Security | Implemented |
| [SPEC-AUTH-008](../../frontend/src/features/auth/.sdd/SPEC-AUTH-008-frontend-auth-session.md) | Frontend Authentication Session | Implemented |

## 02-user-profile-and-addresses

| Spec | Title | Status |
|---|---|---|
| [SPEC-PROFILE-001](../../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/SPEC-PROFILE-001-list-addresses.md) | List Saved Addresses | Implemented |
| [SPEC-PROFILE-002](../../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/SPEC-PROFILE-002-create-address.md) | Create Address | Implemented |
| [SPEC-PROFILE-003](../../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/SPEC-PROFILE-003-update-address.md) | Update Address | Implemented |
| [SPEC-PROFILE-004](../../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/SPEC-PROFILE-004-delete-address.md) | Delete Address | Implemented |
| [SPEC-PROFILE-005](../../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/SPEC-PROFILE-005-user-profile-management.md) | User Profile Management | Partially Implemented |

## 03-book-catalogue

| Spec | Title | Status |
|---|---|---|
| [SPEC-CAT-001](../../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-CAT-001-book-detail.md) | Book Detail | Implemented |
| [SPEC-CAT-002](../../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-CAT-002-category-tree.md) | Category Tree | Implemented |
| [SPEC-CAT-003](../../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-CAT-003-publisher-list.md) | Publisher List | Implemented |
| [SPEC-CAT-004](../../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-CAT-004-author-profile.md) | Author Profile | Implemented |
| [SPEC-CAT-005](../../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-CAT-005-related-books.md) | Related Books | Implemented |
| [SPEC-CAT-006](../../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-CAT-006-book-data-model-and-seed.md) | Book Data Model and Seed Catalogue | Implemented |

## 04-book-search-and-discovery

| Spec | Title | Status |
|---|---|---|
| [SPEC-SEARCH-001](../../backend/src/main/java/com/bookworm/catalog/.sdd/search/SPEC-SEARCH-001-keyword-search.md) | Keyword Search | Implemented |
| [SPEC-SEARCH-002](../../backend/src/main/java/com/bookworm/catalog/.sdd/search/SPEC-SEARCH-002-catalogue-filters.md) | Catalogue Filters | Implemented |
| [SPEC-SEARCH-003](../../backend/src/main/java/com/bookworm/catalog/.sdd/search/SPEC-SEARCH-003-catalogue-sorting.md) | Catalogue Sorting | Partially Implemented |
| [SPEC-SEARCH-004](../../backend/src/main/java/com/bookworm/catalog/.sdd/search/SPEC-SEARCH-004-catalogue-pagination.md) | Catalogue Pagination | Implemented |
| [SPEC-SEARCH-005](../../backend/src/main/java/com/bookworm/catalog/.sdd/search/SPEC-SEARCH-005-pin-based-delivery-estimate-in-listings.md) | PIN-Based Delivery Date in Listings | Implemented |
| [SPEC-SEARCH-006](../../frontend/src/features/home/.sdd/SPEC-SEARCH-006-home-page-discovery.md) | Home Page Discovery | Partially Implemented |

## 05-shopping-cart

| Spec | Title | Status |
|---|---|---|
| [SPEC-CART-001](../../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-001-guest-cart.md) | Guest Cart | Implemented |
| [SPEC-CART-002](../../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-002-authenticated-cart.md) | Authenticated Cart | Implemented |
| [SPEC-CART-003](../../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-003-add-cart-item.md) | Add Cart Item | Implemented |
| [SPEC-CART-004](../../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-004-update-cart-quantity.md) | Update Cart Quantity | Implemented |
| [SPEC-CART-005](../../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-005-remove-cart-item.md) | Remove Cart Item | Implemented |
| [SPEC-CART-006](../../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-006-guest-cart-merge.md) | Guest Cart Merge | Partially Implemented |
| [SPEC-CART-007](../../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-007-cart-ownership.md) | Cart Ownership Enforcement | Implemented |

## 06-checkout-and-pricing

| Spec | Title | Status |
|---|---|---|
| [SPEC-CHK-001](../../backend/src/main/java/com/bookworm/order/.sdd/checkout/SPEC-CHK-001-checkout-quote.md) | Checkout Quote | Implemented |
| [SPEC-CHK-002](../../backend/src/main/java/com/bookworm/order/.sdd/checkout/SPEC-CHK-002-pricing-formula.md) | Pricing Formula | Implemented |
| [SPEC-CHK-003](../../backend/src/main/java/com/bookworm/order/.sdd/checkout/SPEC-CHK-003-tax-calculation.md) | Tax Calculation | Implemented |
| [SPEC-CHK-004](../../backend/src/main/java/com/bookworm/order/.sdd/checkout/SPEC-CHK-004-delivery-charge.md) | Delivery Charge Calculation | Implemented |
| [SPEC-CHK-005](../../frontend/src/features/cart/.sdd/SPEC-CHK-005-checkout-address-and-submission.md) | Checkout Address and Order Submission UI | Implemented |

## 07-coupons-and-gift-points

| Spec | Title | Status |
|---|---|---|
| [SPEC-CPN-001](../../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/SPEC-CPN-001-coupon-validation.md) | Coupon Validation | Partially Implemented |
| [SPEC-CPN-002](../../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/SPEC-CPN-002-coupon-discount-types.md) | Coupon Discount Types | Implemented |
| [SPEC-CPN-003](../../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/SPEC-CPN-003-free-shipping-coupon.md) | Free-Shipping Coupon | Implemented |
| [SPEC-CPN-004](../../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/SPEC-CPN-004-coupon-usage-tracking.md) | Coupon Usage Tracking | Implemented |
| [SPEC-CPN-005](../../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/SPEC-CPN-005-gift-points-redemption.md) | Gift Points Redemption | Implemented |
| [SPEC-CPN-006](../../backend/src/main/java/com/bookworm/payment/.sdd/SPEC-CPN-006-gift-points-earning.md) | Gift Points Earning | Implemented |

## 08-payment-processing

| Spec | Title | Status |
|---|---|---|
| [SPEC-PAY-001](../../backend/src/main/java/com/bookworm/payment/.sdd/SPEC-PAY-001-initiate-payment.md) | Initiate Payment | Implemented |
| [SPEC-PAY-002](../../backend/src/main/java/com/bookworm/payment/.sdd/SPEC-PAY-002-simulated-payment-gateway.md) | Simulated Payment Gateway | Implemented |
| [SPEC-PAY-003](../../backend/src/main/java/com/bookworm/payment/.sdd/SPEC-PAY-003-payment-idempotency.md) | Payment Idempotency | Implemented |
| [SPEC-PAY-004](../../backend/src/main/java/com/bookworm/payment/.sdd/SPEC-PAY-004-payment-status-and-refund.md) | Payment Status Lookup and Refund | Partially Implemented |
| [SPEC-PAY-005](../../frontend/src/features/payment/.sdd/SPEC-PAY-005-payment-ui-flow.md) | Payment Page and Order Success Flow | Implemented |

## 09-order-management

| Spec | Title | Status |
|---|---|---|
| [SPEC-ORDER-001](../../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-001-order-placement.md) | Order Placement | Implemented |
| [SPEC-ORDER-002](../../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-002-order-history.md) | Order History | Implemented |
| [SPEC-ORDER-003](../../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-003-order-details.md) | Order Details | Implemented |
| [SPEC-ORDER-004](../../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-004-order-cancellation.md) | Order Cancellation | Partially Implemented |
| [SPEC-ORDER-005](../../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-005-order-reordering.md) | Order Reordering | Partially Implemented |
| [SPEC-ORDER-006](../../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-006-order-idempotency.md) | Order Idempotency | Implemented |
| [SPEC-ORDER-007](../../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-007-order-status-lifecycle.md) | Order Status Lifecycle | Partially Implemented |

## 10-shipping-and-tracking

| Spec | Title | Status |
|---|---|---|
| [SPEC-SHIP-001](../../backend/src/main/java/com/bookworm/shipping/.sdd/SPEC-SHIP-001-shipping-estimate.md) | Shipping Estimate and Delivery Charge | Implemented |
| [SPEC-SHIP-002](../../backend/src/main/java/com/bookworm/shipping/.sdd/SPEC-SHIP-002-shipment-tracking.md) | Shipment Tracking | Partially Implemented |
| [SPEC-SHIP-003](../../backend/src/main/java/com/bookworm/shipping/.sdd/SPEC-SHIP-003-shipment-data-model.md) | Shipment Data Model | Partially Implemented |

## 11-reviews-and-ratings

| Spec | Title | Status |
|---|---|---|
| [SPEC-REV-001](../../backend/src/main/java/com/bookworm/review/.sdd/SPEC-REV-001-list-book-reviews.md) | List Book Reviews | Partially Implemented |
| [SPEC-REV-002](../../backend/src/main/java/com/bookworm/review/.sdd/SPEC-REV-002-submit-book-review.md) | Submit Book Review | Implemented |
| [SPEC-REV-003](../../backend/src/main/java/com/bookworm/review/.sdd/SPEC-REV-003-average-rating-calculation.md) | Average Rating Calculation | Implemented |

## 12-wishlist

| Spec | Title | Status |
|---|---|---|
| [SPEC-WISH-001](../../backend/src/main/java/com/bookworm/wishlist/.sdd/SPEC-WISH-001-view-wishlist.md) | View Wishlist | Implemented |
| [SPEC-WISH-002](../../backend/src/main/java/com/bookworm/wishlist/.sdd/SPEC-WISH-002-add-to-wishlist.md) | Add Book to Wishlist | Implemented |
| [SPEC-WISH-003](../../backend/src/main/java/com/bookworm/wishlist/.sdd/SPEC-WISH-003-remove-from-wishlist.md) | Remove Book from Wishlist | Implemented |
| [SPEC-WISH-004](../../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-WISH-004-wishlisted-flag-on-book-detail.md) | Wishlisted Flag on Book Detail | Implemented |

## 13-author-following

| Spec | Title | Status |
|---|---|---|
| [SPEC-FOLLOW-001](../../backend/src/main/java/com/bookworm/catalog/.sdd/author-following/SPEC-FOLLOW-001-follow-author.md) | Follow Author | Implemented |
| [SPEC-FOLLOW-002](../../backend/src/main/java/com/bookworm/catalog/.sdd/author-following/SPEC-FOLLOW-002-unfollow-author.md) | Unfollow Author | Implemented |
| [SPEC-FOLLOW-003](../../backend/src/main/java/com/bookworm/catalog/.sdd/author-following/SPEC-FOLLOW-003-list-followed-authors.md) | List Followed Authors (My Writers) | Partially Implemented |

## 14-book-recommendations

| Spec | Title | Status |
|---|---|---|
| [SPEC-REC-001](../../backend/src/main/java/com/bookworm/recommendation/.sdd/SPEC-REC-001-personalised-recommendations.md) | Personalised Recommendations | Implemented |
| [SPEC-REC-002](../../backend/src/main/java/com/bookworm/recommendation/.sdd/SPEC-REC-002-bestsellers.md) | Bestsellers | Implemented |
| [SPEC-REC-003](../../backend/src/main/java/com/bookworm/recommendation/.sdd/SPEC-REC-003-new-launches.md) | New Launches | Implemented |
| [SPEC-REC-004](../../frontend/src/features/home/.sdd/SPEC-REC-004-recommendation-frontend-integration.md) | Recommendation Frontend Integration | Partially Implemented |

## 15-administration

| Spec | Title | Status |
|---|---|---|
| [SPEC-ADMIN-001](../../backend/src/main/java/com/bookworm/catalog/.sdd/administration/SPEC-ADMIN-001-admin-create-book.md) | Admin: Create Book | Implemented |
| [SPEC-ADMIN-002](../../backend/src/main/java/com/bookworm/catalog/.sdd/administration/SPEC-ADMIN-002-admin-update-book.md) | Admin: Update Book | Implemented |
| [SPEC-ADMIN-003](../../backend/src/main/java/com/bookworm/catalog/.sdd/administration/SPEC-ADMIN-003-admin-deactivate-book.md) | Admin: Deactivate Book | Implemented |
| [SPEC-ADMIN-004](../../backend/src/main/java/com/bookworm/catalog/.sdd/administration/SPEC-ADMIN-004-admin-list-all-orders.md) | Admin: List All Orders | Implemented |
| [SPEC-ADMIN-005](../../backend/src/main/java/com/bookworm/catalog/.sdd/administration/SPEC-ADMIN-005-admin-coupon-management.md) | Admin: Coupon Management | Not Implemented |
| [SPEC-ADMIN-006](15-administration/SPEC-ADMIN-006-admin-user-interface.md) | Admin: User Interface | Not Implemented |

## 16-frontend-experience

| Spec | Title | Status |
|---|---|---|
| [SPEC-UI-001](../../frontend/src/.sdd/SPEC-UI-001-application-routing.md) | Application Routing and Providers | Implemented |
| [SPEC-UI-002](../../frontend/src/components/.sdd/SPEC-UI-002-protected-routes.md) | Protected Routes and Login Redirect | Implemented |
| [SPEC-UI-003](../../frontend/src/layouts/.sdd/SPEC-UI-003-layout-header-footer.md) | Layout, Header, Footer and Navigation | Implemented |
| [SPEC-UI-004](../../frontend/src/features/home/.sdd/SPEC-UI-004-home-and-catalogue-pages.md) | Home and Catalogue Pages | Implemented |
| [SPEC-UI-005](../../frontend/src/features/product/.sdd/SPEC-UI-005-product-detail-page.md) | Product Detail Page | Implemented |
| [SPEC-UI-006](../../frontend/src/features/cart/.sdd/SPEC-UI-006-cart-checkout-payment-order-pages.md) | Cart, Checkout, Payment and Order Pages | Implemented |
| [SPEC-UI-007](../../frontend/src/api/.sdd/SPEC-UI-007-api-client-and-token-refresh.md) | API Client and Token Refresh | Implemented |
| [SPEC-UI-008](../../frontend/src/context/.sdd/SPEC-UI-008-dark-light-theme.md) | Dark and Light Theme | Partially Implemented |
| [SPEC-UI-009](../../frontend/src/styles/.sdd/SPEC-UI-009-design-system-and-responsiveness.md) | Design System and Responsive Layout | Implemented |

## 17-security-and-authorization

| Spec | Title | Status |
|---|---|---|
| [SPEC-SEC-001](17-security-and-authorization/SPEC-SEC-001-url-authorization-rules.md) | URL Authorization Rules | Implemented |
| [SPEC-SEC-002](17-security-and-authorization/SPEC-SEC-002-cors-csrf-and-session-policy.md) | CORS, CSRF and Session Policy | Implemented |
| [SPEC-SEC-003](17-security-and-authorization/SPEC-SEC-003-ownership-enforcement.md) | Resource Ownership Enforcement | Partially Implemented |
| [SPEC-SEC-004](17-security-and-authorization/SPEC-SEC-004-role-based-method-security.md) | Role-Based Access and Method Security | Implemented |

## 18-database-and-persistence

| Spec | Title | Status |
|---|---|---|
| [SPEC-DB-001](../../backend/src/main/resources/db/migration/.sdd/SPEC-DB-001-flyway-migrations.md) | Flyway Schema Migrations | Implemented |
| [SPEC-DB-002](../../backend/src/main/resources/db/migration/.sdd/SPEC-DB-002-entities-and-schema.md) | Entities and Relational Schema | Implemented |
| [SPEC-DB-003](../../backend/src/main/resources/db/migration/.sdd/SPEC-DB-003-constraints-and-indexes.md) | Constraints and Indexes | Implemented |
| [SPEC-DB-004](../../backend/src/main/resources/db/migration/.sdd/SPEC-DB-004-reference-and-seed-data.md) | Reference and Seed Data (PostgreSQL) | Implemented |
| [SPEC-DB-005](../../backend/src/main/resources/data/.sdd/SPEC-DB-005-h2-profile-and-seeder.md) | H2 Demo Profile and Data Seeder | Implemented |
| [SPEC-DB-006](../../backend/src/main/java/com/bookworm/common/.sdd/SPEC-DB-006-audit-timestamps.md) | Audit Timestamps | Implemented |

## 19-infrastructure-and-deployment

| Spec | Title | Status |
|---|---|---|
| [SPEC-INFRA-001](19-infrastructure-and-deployment/SPEC-INFRA-001-docker-compose-stack.md) | Docker Compose Stack | Implemented |
| [SPEC-INFRA-002](19-infrastructure-and-deployment/SPEC-INFRA-002-dockerfiles.md) | Backend and Frontend Dockerfiles | Implemented |
| [SPEC-INFRA-003](../../frontend/.sdd/SPEC-INFRA-003-nginx-reverse-proxy.md) | Nginx Static Hosting and API Proxy | Implemented |
| [SPEC-INFRA-004](19-infrastructure-and-deployment/SPEC-INFRA-004-startup-scripts-and-dev-server.md) | Startup Scripts and Vite Dev Server | Partially Implemented |
| [SPEC-INFRA-005](19-infrastructure-and-deployment/SPEC-INFRA-005-environment-configuration.md) | Environment Variables and Secrets Handling | Implemented |
| [SPEC-INFRA-006](../../.github/.sdd/SPEC-INFRA-006-ci-pipeline.md) | Continuous Integration Pipeline | Implemented |

## 20-testing-and-quality

| Spec | Title | Status |
|---|---|---|
| [SPEC-TEST-001](../../backend/src/test/java/com/bookworm/.sdd/SPEC-TEST-001-backend-automated-tests.md) | Backend Automated Tests | Partially Implemented |
| [SPEC-TEST-002](../../frontend/tests/.sdd/SPEC-TEST-002-frontend-automated-tests.md) | Frontend Automated Tests | Partially Implemented |
| [SPEC-TEST-003](20-testing-and-quality/SPEC-TEST-003-coverage-and-quality-gates.md) | Coverage and Quality Gates | Partially Implemented |
| [SPEC-TEST-004](20-testing-and-quality/SPEC-TEST-004-test-coverage-gaps.md) | Test Coverage Gaps | Implemented |

