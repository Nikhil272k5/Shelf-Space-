# ShelfSpace Specification-Driven Development (SDD) Documentation

This folder documents the **existing** ShelfSpace implementation as specifications, requirements, traceability matrices and documentation tasks. It does not authorise any change to application code, and no application file was modified to create it.

## Contents

| Path | Purpose |
|---|---|
| [`PROJECT_CONTEXT.md`](PROJECT_CONTEXT.md) | What the product is, who uses it, and how it is scoped |
| [`SYSTEM_ARCHITECTURE.md`](SYSTEM_ARCHITECTURE.md) | Runtime components, backend modules, frontend structure |
| [`DOMAIN_MODEL.md`](DOMAIN_MODEL.md) | Entities, relationships and lifecycles |
| [`API_OVERVIEW.md`](API_OVERVIEW.md) | REST conventions and endpoint groups |
| [`DATABASE_OVERVIEW.md`](DATABASE_OVERVIEW.md) | Tables, migrations and profiles |
| [`SECURITY_OVERVIEW.md`](SECURITY_OVERVIEW.md) | Authentication, authorization and known gaps |
| [`DEVELOPMENT_GUIDELINES.md`](DEVELOPMENT_GUIDELINES.md) | How to work with these documents and the code base |
| [`IMPLEMENTATION_BASELINE.md`](IMPLEMENTATION_BASELINE.md) | Technology baseline and discrepancy register (D-xx) |
| [`specs/`](specs/README.md) | 111 specifications in 21 folders (`00`-`20`) |
| [`tasks/`](tasks/task-index.md) | One documentation task per specification |
| [`requirements/`](requirements/functional-requirements.md) | Functional requirements, business rules, non-functional requirements |
| [`traceability/`](traceability/SPEC_TO_CODE.md) | Specification to code, API, database and test matrices |

## Specification Template

Every specification follows the same 18 sections: metadata, purpose, scope, functional requirements, business rules, user workflow, API, data model, frontend integration, backend mapping, error handling, security, acceptance criteria, existing test coverage, dependencies, traceability, implementation status, constraints.

Identifiers:

- Specification `SPEC-<DOMAIN>-<NNN>`; task `TASK-<DOMAIN>-<NNN>`.
- Functional requirement `FR-<DOMAIN>-<NNN>.<n>`; business rule `BR-<DOMAIN>-<NNN>.<n>`.
- Discrepancy `D-<nn>`, defined in [`IMPLEMENTATION_BASELINE.md`](IMPLEMENTATION_BASELINE.md).

## Reading Order

1. `PROJECT_CONTEXT.md` and `SYSTEM_ARCHITECTURE.md`
2. `IMPLEMENTATION_BASELINE.md` (understand status markers and discrepancies)
3. The specification folder for the area of interest
4. The traceability matrix to jump to source files

## Honesty Markers

Statements that could not be confirmed in source are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`. Tests, builds, Docker and CI were not executed.

## Physical Locations of Specifications and Tasks

Module-owned specifications and their tasks are stored in a `.sdd/` folder next to the code they describe. Cross-cutting specifications stay in `.sdd/specs/` and `.sdd/tasks/`. File contents and IDs are unchanged. Links below are relative to this file.

### `.github/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-INFRA-006](../.github/.sdd/SPEC-INFRA-006-ci-pipeline.md) | Continuous Integration Pipeline | [TASK-INFRA-006](../.github/.sdd/TASK-INFRA-006-ci-pipeline-documentation.md) |

### `api-spec/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-FOUND-004](../api-spec/.sdd/SPEC-FOUND-004-openapi-documentation.md) | OpenAPI Documentation and API Contract File | [TASK-FOUND-004](../api-spec/.sdd/TASK-FOUND-004-openapi-documentation-documentation.md) |

### `backend/src/main/java/com/bookworm/cart/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-CART-001](../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-001-guest-cart.md) | Guest Cart | [TASK-CART-001](../backend/src/main/java/com/bookworm/cart/.sdd/TASK-CART-001-guest-cart-documentation.md) |
| [SPEC-CART-002](../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-002-authenticated-cart.md) | Authenticated Cart | [TASK-CART-002](../backend/src/main/java/com/bookworm/cart/.sdd/TASK-CART-002-authenticated-cart-documentation.md) |
| [SPEC-CART-003](../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-003-add-cart-item.md) | Add Cart Item | [TASK-CART-003](../backend/src/main/java/com/bookworm/cart/.sdd/TASK-CART-003-add-cart-item-documentation.md) |
| [SPEC-CART-004](../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-004-update-cart-quantity.md) | Update Cart Quantity | [TASK-CART-004](../backend/src/main/java/com/bookworm/cart/.sdd/TASK-CART-004-update-cart-quantity-documentation.md) |
| [SPEC-CART-005](../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-005-remove-cart-item.md) | Remove Cart Item | [TASK-CART-005](../backend/src/main/java/com/bookworm/cart/.sdd/TASK-CART-005-remove-cart-item-documentation.md) |
| [SPEC-CART-006](../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-006-guest-cart-merge.md) | Guest Cart Merge | [TASK-CART-006](../backend/src/main/java/com/bookworm/cart/.sdd/TASK-CART-006-guest-cart-merge-documentation.md) |
| [SPEC-CART-007](../backend/src/main/java/com/bookworm/cart/.sdd/SPEC-CART-007-cart-ownership.md) | Cart Ownership Enforcement | [TASK-CART-007](../backend/src/main/java/com/bookworm/cart/.sdd/TASK-CART-007-cart-ownership-documentation.md) |

### `backend/src/main/java/com/bookworm/catalog/.sdd/administration`

| Spec | Title | Task |
|---|---|---|
| [SPEC-ADMIN-001](../backend/src/main/java/com/bookworm/catalog/.sdd/administration/SPEC-ADMIN-001-admin-create-book.md) | Admin: Create Book | [TASK-ADMIN-001](../backend/src/main/java/com/bookworm/catalog/.sdd/administration/TASK-ADMIN-001-admin-create-book-documentation.md) |
| [SPEC-ADMIN-002](../backend/src/main/java/com/bookworm/catalog/.sdd/administration/SPEC-ADMIN-002-admin-update-book.md) | Admin: Update Book | [TASK-ADMIN-002](../backend/src/main/java/com/bookworm/catalog/.sdd/administration/TASK-ADMIN-002-admin-update-book-documentation.md) |
| [SPEC-ADMIN-003](../backend/src/main/java/com/bookworm/catalog/.sdd/administration/SPEC-ADMIN-003-admin-deactivate-book.md) | Admin: Deactivate Book | [TASK-ADMIN-003](../backend/src/main/java/com/bookworm/catalog/.sdd/administration/TASK-ADMIN-003-admin-deactivate-book-documentation.md) |
| [SPEC-ADMIN-004](../backend/src/main/java/com/bookworm/catalog/.sdd/administration/SPEC-ADMIN-004-admin-list-all-orders.md) | Admin: List All Orders | [TASK-ADMIN-004](../backend/src/main/java/com/bookworm/catalog/.sdd/administration/TASK-ADMIN-004-admin-list-all-orders-documentation.md) |
| [SPEC-ADMIN-005](../backend/src/main/java/com/bookworm/catalog/.sdd/administration/SPEC-ADMIN-005-admin-coupon-management.md) | Admin: Coupon Management | [TASK-ADMIN-005](../backend/src/main/java/com/bookworm/catalog/.sdd/administration/TASK-ADMIN-005-admin-coupon-management-documentation.md) |

### `backend/src/main/java/com/bookworm/catalog/.sdd/author-following`

| Spec | Title | Task |
|---|---|---|
| [SPEC-FOLLOW-001](../backend/src/main/java/com/bookworm/catalog/.sdd/author-following/SPEC-FOLLOW-001-follow-author.md) | Follow Author | [TASK-FOLLOW-001](../backend/src/main/java/com/bookworm/catalog/.sdd/author-following/TASK-FOLLOW-001-follow-author-documentation.md) |
| [SPEC-FOLLOW-002](../backend/src/main/java/com/bookworm/catalog/.sdd/author-following/SPEC-FOLLOW-002-unfollow-author.md) | Unfollow Author | [TASK-FOLLOW-002](../backend/src/main/java/com/bookworm/catalog/.sdd/author-following/TASK-FOLLOW-002-unfollow-author-documentation.md) |
| [SPEC-FOLLOW-003](../backend/src/main/java/com/bookworm/catalog/.sdd/author-following/SPEC-FOLLOW-003-list-followed-authors.md) | List Followed Authors (My Writers) | [TASK-FOLLOW-003](../backend/src/main/java/com/bookworm/catalog/.sdd/author-following/TASK-FOLLOW-003-list-followed-authors-documentation.md) |

### `backend/src/main/java/com/bookworm/catalog/.sdd/catalogue`

| Spec | Title | Task |
|---|---|---|
| [SPEC-CAT-001](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-CAT-001-book-detail.md) | Book Detail | [TASK-CAT-001](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/TASK-CAT-001-book-detail-documentation.md) |
| [SPEC-CAT-002](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-CAT-002-category-tree.md) | Category Tree | [TASK-CAT-002](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/TASK-CAT-002-category-tree-documentation.md) |
| [SPEC-CAT-003](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-CAT-003-publisher-list.md) | Publisher List | [TASK-CAT-003](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/TASK-CAT-003-publisher-list-documentation.md) |
| [SPEC-CAT-004](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-CAT-004-author-profile.md) | Author Profile | [TASK-CAT-004](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/TASK-CAT-004-author-profile-documentation.md) |
| [SPEC-CAT-005](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-CAT-005-related-books.md) | Related Books | [TASK-CAT-005](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/TASK-CAT-005-related-books-documentation.md) |
| [SPEC-CAT-006](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-CAT-006-book-data-model-and-seed.md) | Book Data Model and Seed Catalogue | [TASK-CAT-006](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/TASK-CAT-006-book-data-model-and-seed-documentation.md) |
| [SPEC-WISH-004](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/SPEC-WISH-004-wishlisted-flag-on-book-detail.md) | Wishlisted Flag on Book Detail | [TASK-WISH-004](../backend/src/main/java/com/bookworm/catalog/.sdd/catalogue/TASK-WISH-004-wishlisted-flag-on-book-detail-documentation.md) |

### `backend/src/main/java/com/bookworm/catalog/.sdd/search`

| Spec | Title | Task |
|---|---|---|
| [SPEC-SEARCH-001](../backend/src/main/java/com/bookworm/catalog/.sdd/search/SPEC-SEARCH-001-keyword-search.md) | Keyword Search | [TASK-SEARCH-001](../backend/src/main/java/com/bookworm/catalog/.sdd/search/TASK-SEARCH-001-keyword-search-documentation.md) |
| [SPEC-SEARCH-002](../backend/src/main/java/com/bookworm/catalog/.sdd/search/SPEC-SEARCH-002-catalogue-filters.md) | Catalogue Filters | [TASK-SEARCH-002](../backend/src/main/java/com/bookworm/catalog/.sdd/search/TASK-SEARCH-002-catalogue-filters-documentation.md) |
| [SPEC-SEARCH-003](../backend/src/main/java/com/bookworm/catalog/.sdd/search/SPEC-SEARCH-003-catalogue-sorting.md) | Catalogue Sorting | [TASK-SEARCH-003](../backend/src/main/java/com/bookworm/catalog/.sdd/search/TASK-SEARCH-003-catalogue-sorting-documentation.md) |
| [SPEC-SEARCH-004](../backend/src/main/java/com/bookworm/catalog/.sdd/search/SPEC-SEARCH-004-catalogue-pagination.md) | Catalogue Pagination | [TASK-SEARCH-004](../backend/src/main/java/com/bookworm/catalog/.sdd/search/TASK-SEARCH-004-catalogue-pagination-documentation.md) |
| [SPEC-SEARCH-005](../backend/src/main/java/com/bookworm/catalog/.sdd/search/SPEC-SEARCH-005-pin-based-delivery-estimate-in-listings.md) | PIN-Based Delivery Date in Listings | [TASK-SEARCH-005](../backend/src/main/java/com/bookworm/catalog/.sdd/search/TASK-SEARCH-005-pin-based-delivery-estimate-in-listings-documentation.md) |

### `backend/src/main/java/com/bookworm/common/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-DB-006](../backend/src/main/java/com/bookworm/common/.sdd/SPEC-DB-006-audit-timestamps.md) | Audit Timestamps | [TASK-DB-006](../backend/src/main/java/com/bookworm/common/.sdd/TASK-DB-006-audit-timestamps-documentation.md) |
| [SPEC-FOUND-003](../backend/src/main/java/com/bookworm/common/.sdd/SPEC-FOUND-003-problem-detail-error-handling.md) | RFC 7807 Problem-Detail Error Handling | [TASK-FOUND-003](../backend/src/main/java/com/bookworm/common/.sdd/TASK-FOUND-003-problem-detail-error-handling-documentation.md) |

### `backend/src/main/java/com/bookworm/member/.sdd/authentication`

| Spec | Title | Task |
|---|---|---|
| [SPEC-AUTH-001](../backend/src/main/java/com/bookworm/member/.sdd/authentication/SPEC-AUTH-001-user-registration.md) | User Registration | [TASK-AUTH-001](../backend/src/main/java/com/bookworm/member/.sdd/authentication/TASK-AUTH-001-user-registration-documentation.md) |
| [SPEC-AUTH-002](../backend/src/main/java/com/bookworm/member/.sdd/authentication/SPEC-AUTH-002-user-login.md) | User Login | [TASK-AUTH-002](../backend/src/main/java/com/bookworm/member/.sdd/authentication/TASK-AUTH-002-user-login-documentation.md) |
| [SPEC-AUTH-004](../backend/src/main/java/com/bookworm/member/.sdd/authentication/SPEC-AUTH-004-refresh-token-rotation.md) | Refresh Token Rotation | [TASK-AUTH-004](../backend/src/main/java/com/bookworm/member/.sdd/authentication/TASK-AUTH-004-refresh-token-rotation-documentation.md) |
| [SPEC-AUTH-005](../backend/src/main/java/com/bookworm/member/.sdd/authentication/SPEC-AUTH-005-user-logout.md) | User Logout | [TASK-AUTH-005](../backend/src/main/java/com/bookworm/member/.sdd/authentication/TASK-AUTH-005-user-logout-documentation.md) |
| [SPEC-AUTH-006](../backend/src/main/java/com/bookworm/member/.sdd/authentication/SPEC-AUTH-006-current-user-profile.md) | Current User Profile | [TASK-AUTH-006](../backend/src/main/java/com/bookworm/member/.sdd/authentication/TASK-AUTH-006-current-user-profile-documentation.md) |
| [SPEC-AUTH-007](../backend/src/main/java/com/bookworm/member/.sdd/authentication/SPEC-AUTH-007-password-security.md) | Password Security | [TASK-AUTH-007](../backend/src/main/java/com/bookworm/member/.sdd/authentication/TASK-AUTH-007-password-security-documentation.md) |

### `backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses`

| Spec | Title | Task |
|---|---|---|
| [SPEC-PROFILE-001](../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/SPEC-PROFILE-001-list-addresses.md) | List Saved Addresses | [TASK-PROFILE-001](../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/TASK-PROFILE-001-list-addresses-documentation.md) |
| [SPEC-PROFILE-002](../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/SPEC-PROFILE-002-create-address.md) | Create Address | [TASK-PROFILE-002](../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/TASK-PROFILE-002-create-address-documentation.md) |
| [SPEC-PROFILE-003](../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/SPEC-PROFILE-003-update-address.md) | Update Address | [TASK-PROFILE-003](../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/TASK-PROFILE-003-update-address-documentation.md) |
| [SPEC-PROFILE-004](../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/SPEC-PROFILE-004-delete-address.md) | Delete Address | [TASK-PROFILE-004](../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/TASK-PROFILE-004-delete-address-documentation.md) |
| [SPEC-PROFILE-005](../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/SPEC-PROFILE-005-user-profile-management.md) | User Profile Management | [TASK-PROFILE-005](../backend/src/main/java/com/bookworm/member/.sdd/profile-and-addresses/TASK-PROFILE-005-user-profile-management-documentation.md) |

### `backend/src/main/java/com/bookworm/order/.sdd/checkout`

| Spec | Title | Task |
|---|---|---|
| [SPEC-CHK-001](../backend/src/main/java/com/bookworm/order/.sdd/checkout/SPEC-CHK-001-checkout-quote.md) | Checkout Quote | [TASK-CHK-001](../backend/src/main/java/com/bookworm/order/.sdd/checkout/TASK-CHK-001-checkout-quote-documentation.md) |
| [SPEC-CHK-002](../backend/src/main/java/com/bookworm/order/.sdd/checkout/SPEC-CHK-002-pricing-formula.md) | Pricing Formula | [TASK-CHK-002](../backend/src/main/java/com/bookworm/order/.sdd/checkout/TASK-CHK-002-pricing-formula-documentation.md) |
| [SPEC-CHK-003](../backend/src/main/java/com/bookworm/order/.sdd/checkout/SPEC-CHK-003-tax-calculation.md) | Tax Calculation | [TASK-CHK-003](../backend/src/main/java/com/bookworm/order/.sdd/checkout/TASK-CHK-003-tax-calculation-documentation.md) |
| [SPEC-CHK-004](../backend/src/main/java/com/bookworm/order/.sdd/checkout/SPEC-CHK-004-delivery-charge.md) | Delivery Charge Calculation | [TASK-CHK-004](../backend/src/main/java/com/bookworm/order/.sdd/checkout/TASK-CHK-004-delivery-charge-documentation.md) |

### `backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points`

| Spec | Title | Task |
|---|---|---|
| [SPEC-CPN-001](../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/SPEC-CPN-001-coupon-validation.md) | Coupon Validation | [TASK-CPN-001](../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/TASK-CPN-001-coupon-validation-documentation.md) |
| [SPEC-CPN-002](../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/SPEC-CPN-002-coupon-discount-types.md) | Coupon Discount Types | [TASK-CPN-002](../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/TASK-CPN-002-coupon-discount-types-documentation.md) |
| [SPEC-CPN-003](../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/SPEC-CPN-003-free-shipping-coupon.md) | Free-Shipping Coupon | [TASK-CPN-003](../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/TASK-CPN-003-free-shipping-coupon-documentation.md) |
| [SPEC-CPN-004](../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/SPEC-CPN-004-coupon-usage-tracking.md) | Coupon Usage Tracking | [TASK-CPN-004](../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/TASK-CPN-004-coupon-usage-tracking-documentation.md) |
| [SPEC-CPN-005](../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/SPEC-CPN-005-gift-points-redemption.md) | Gift Points Redemption | [TASK-CPN-005](../backend/src/main/java/com/bookworm/order/.sdd/coupons-and-gift-points/TASK-CPN-005-gift-points-redemption-documentation.md) |

### `backend/src/main/java/com/bookworm/order/.sdd/orders`

| Spec | Title | Task |
|---|---|---|
| [SPEC-ORDER-001](../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-001-order-placement.md) | Order Placement | [TASK-ORDER-001](../backend/src/main/java/com/bookworm/order/.sdd/orders/TASK-ORDER-001-order-placement-documentation.md) |
| [SPEC-ORDER-002](../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-002-order-history.md) | Order History | [TASK-ORDER-002](../backend/src/main/java/com/bookworm/order/.sdd/orders/TASK-ORDER-002-order-history-documentation.md) |
| [SPEC-ORDER-003](../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-003-order-details.md) | Order Details | [TASK-ORDER-003](../backend/src/main/java/com/bookworm/order/.sdd/orders/TASK-ORDER-003-order-details-documentation.md) |
| [SPEC-ORDER-004](../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-004-order-cancellation.md) | Order Cancellation | [TASK-ORDER-004](../backend/src/main/java/com/bookworm/order/.sdd/orders/TASK-ORDER-004-order-cancellation-documentation.md) |
| [SPEC-ORDER-005](../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-005-order-reordering.md) | Order Reordering | [TASK-ORDER-005](../backend/src/main/java/com/bookworm/order/.sdd/orders/TASK-ORDER-005-order-reordering-documentation.md) |
| [SPEC-ORDER-006](../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-006-order-idempotency.md) | Order Idempotency | [TASK-ORDER-006](../backend/src/main/java/com/bookworm/order/.sdd/orders/TASK-ORDER-006-order-idempotency-documentation.md) |
| [SPEC-ORDER-007](../backend/src/main/java/com/bookworm/order/.sdd/orders/SPEC-ORDER-007-order-status-lifecycle.md) | Order Status Lifecycle | [TASK-ORDER-007](../backend/src/main/java/com/bookworm/order/.sdd/orders/TASK-ORDER-007-order-status-lifecycle-documentation.md) |

### `backend/src/main/java/com/bookworm/payment/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-CPN-006](../backend/src/main/java/com/bookworm/payment/.sdd/SPEC-CPN-006-gift-points-earning.md) | Gift Points Earning | [TASK-CPN-006](../backend/src/main/java/com/bookworm/payment/.sdd/TASK-CPN-006-gift-points-earning-documentation.md) |
| [SPEC-PAY-001](../backend/src/main/java/com/bookworm/payment/.sdd/SPEC-PAY-001-initiate-payment.md) | Initiate Payment | [TASK-PAY-001](../backend/src/main/java/com/bookworm/payment/.sdd/TASK-PAY-001-initiate-payment-documentation.md) |
| [SPEC-PAY-002](../backend/src/main/java/com/bookworm/payment/.sdd/SPEC-PAY-002-simulated-payment-gateway.md) | Simulated Payment Gateway | [TASK-PAY-002](../backend/src/main/java/com/bookworm/payment/.sdd/TASK-PAY-002-simulated-payment-gateway-documentation.md) |
| [SPEC-PAY-003](../backend/src/main/java/com/bookworm/payment/.sdd/SPEC-PAY-003-payment-idempotency.md) | Payment Idempotency | [TASK-PAY-003](../backend/src/main/java/com/bookworm/payment/.sdd/TASK-PAY-003-payment-idempotency-documentation.md) |
| [SPEC-PAY-004](../backend/src/main/java/com/bookworm/payment/.sdd/SPEC-PAY-004-payment-status-and-refund.md) | Payment Status Lookup and Refund | [TASK-PAY-004](../backend/src/main/java/com/bookworm/payment/.sdd/TASK-PAY-004-payment-status-and-refund-documentation.md) |

### `backend/src/main/java/com/bookworm/recommendation/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-REC-001](../backend/src/main/java/com/bookworm/recommendation/.sdd/SPEC-REC-001-personalised-recommendations.md) | Personalised Recommendations | [TASK-REC-001](../backend/src/main/java/com/bookworm/recommendation/.sdd/TASK-REC-001-personalised-recommendations-documentation.md) |
| [SPEC-REC-002](../backend/src/main/java/com/bookworm/recommendation/.sdd/SPEC-REC-002-bestsellers.md) | Bestsellers | [TASK-REC-002](../backend/src/main/java/com/bookworm/recommendation/.sdd/TASK-REC-002-bestsellers-documentation.md) |
| [SPEC-REC-003](../backend/src/main/java/com/bookworm/recommendation/.sdd/SPEC-REC-003-new-launches.md) | New Launches | [TASK-REC-003](../backend/src/main/java/com/bookworm/recommendation/.sdd/TASK-REC-003-new-launches-documentation.md) |

### `backend/src/main/java/com/bookworm/review/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-REV-001](../backend/src/main/java/com/bookworm/review/.sdd/SPEC-REV-001-list-book-reviews.md) | List Book Reviews | [TASK-REV-001](../backend/src/main/java/com/bookworm/review/.sdd/TASK-REV-001-list-book-reviews-documentation.md) |
| [SPEC-REV-002](../backend/src/main/java/com/bookworm/review/.sdd/SPEC-REV-002-submit-book-review.md) | Submit Book Review | [TASK-REV-002](../backend/src/main/java/com/bookworm/review/.sdd/TASK-REV-002-submit-book-review-documentation.md) |
| [SPEC-REV-003](../backend/src/main/java/com/bookworm/review/.sdd/SPEC-REV-003-average-rating-calculation.md) | Average Rating Calculation | [TASK-REV-003](../backend/src/main/java/com/bookworm/review/.sdd/TASK-REV-003-average-rating-calculation-documentation.md) |

### `backend/src/main/java/com/bookworm/security/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-AUTH-003](../backend/src/main/java/com/bookworm/security/.sdd/SPEC-AUTH-003-jwt-access-token.md) | JWT Access Token | [TASK-AUTH-003](../backend/src/main/java/com/bookworm/security/.sdd/TASK-AUTH-003-jwt-access-token-documentation.md) |

### `backend/src/main/java/com/bookworm/shipping/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-SHIP-001](../backend/src/main/java/com/bookworm/shipping/.sdd/SPEC-SHIP-001-shipping-estimate.md) | Shipping Estimate and Delivery Charge | [TASK-SHIP-001](../backend/src/main/java/com/bookworm/shipping/.sdd/TASK-SHIP-001-shipping-estimate-documentation.md) |
| [SPEC-SHIP-002](../backend/src/main/java/com/bookworm/shipping/.sdd/SPEC-SHIP-002-shipment-tracking.md) | Shipment Tracking | [TASK-SHIP-002](../backend/src/main/java/com/bookworm/shipping/.sdd/TASK-SHIP-002-shipment-tracking-documentation.md) |
| [SPEC-SHIP-003](../backend/src/main/java/com/bookworm/shipping/.sdd/SPEC-SHIP-003-shipment-data-model.md) | Shipment Data Model | [TASK-SHIP-003](../backend/src/main/java/com/bookworm/shipping/.sdd/TASK-SHIP-003-shipment-data-model-documentation.md) |

### `backend/src/main/java/com/bookworm/wishlist/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-WISH-001](../backend/src/main/java/com/bookworm/wishlist/.sdd/SPEC-WISH-001-view-wishlist.md) | View Wishlist | [TASK-WISH-001](../backend/src/main/java/com/bookworm/wishlist/.sdd/TASK-WISH-001-view-wishlist-documentation.md) |
| [SPEC-WISH-002](../backend/src/main/java/com/bookworm/wishlist/.sdd/SPEC-WISH-002-add-to-wishlist.md) | Add Book to Wishlist | [TASK-WISH-002](../backend/src/main/java/com/bookworm/wishlist/.sdd/TASK-WISH-002-add-to-wishlist-documentation.md) |
| [SPEC-WISH-003](../backend/src/main/java/com/bookworm/wishlist/.sdd/SPEC-WISH-003-remove-from-wishlist.md) | Remove Book from Wishlist | [TASK-WISH-003](../backend/src/main/java/com/bookworm/wishlist/.sdd/TASK-WISH-003-remove-from-wishlist-documentation.md) |

### `backend/src/main/resources/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-FOUND-002](../backend/src/main/resources/.sdd/SPEC-FOUND-002-configuration-and-profiles.md) | Configuration and Spring Profiles | [TASK-FOUND-002](../backend/src/main/resources/.sdd/TASK-FOUND-002-configuration-and-profiles-documentation.md) |

### `backend/src/main/resources/data/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-DB-005](../backend/src/main/resources/data/.sdd/SPEC-DB-005-h2-profile-and-seeder.md) | H2 Demo Profile and Data Seeder | [TASK-DB-005](../backend/src/main/resources/data/.sdd/TASK-DB-005-h2-profile-and-seeder-documentation.md) |

### `backend/src/main/resources/db/migration/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-DB-001](../backend/src/main/resources/db/migration/.sdd/SPEC-DB-001-flyway-migrations.md) | Flyway Schema Migrations | [TASK-DB-001](../backend/src/main/resources/db/migration/.sdd/TASK-DB-001-flyway-migrations-documentation.md) |
| [SPEC-DB-002](../backend/src/main/resources/db/migration/.sdd/SPEC-DB-002-entities-and-schema.md) | Entities and Relational Schema | [TASK-DB-002](../backend/src/main/resources/db/migration/.sdd/TASK-DB-002-entities-and-schema-documentation.md) |
| [SPEC-DB-003](../backend/src/main/resources/db/migration/.sdd/SPEC-DB-003-constraints-and-indexes.md) | Constraints and Indexes | [TASK-DB-003](../backend/src/main/resources/db/migration/.sdd/TASK-DB-003-constraints-and-indexes-documentation.md) |
| [SPEC-DB-004](../backend/src/main/resources/db/migration/.sdd/SPEC-DB-004-reference-and-seed-data.md) | Reference and Seed Data (PostgreSQL) | [TASK-DB-004](../backend/src/main/resources/db/migration/.sdd/TASK-DB-004-reference-and-seed-data-documentation.md) |

### `backend/src/test/java/com/bookworm/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-TEST-001](../backend/src/test/java/com/bookworm/.sdd/SPEC-TEST-001-backend-automated-tests.md) | Backend Automated Tests | [TASK-TEST-001](../backend/src/test/java/com/bookworm/.sdd/TASK-TEST-001-backend-automated-tests-documentation.md) |

### `frontend/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-INFRA-003](../frontend/.sdd/SPEC-INFRA-003-nginx-reverse-proxy.md) | Nginx Static Hosting and API Proxy | [TASK-INFRA-003](../frontend/.sdd/TASK-INFRA-003-nginx-reverse-proxy-documentation.md) |

### `frontend/src/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-UI-001](../frontend/src/.sdd/SPEC-UI-001-application-routing.md) | Application Routing and Providers | [TASK-UI-001](../frontend/src/.sdd/TASK-UI-001-application-routing-documentation.md) |

### `frontend/src/api/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-UI-007](../frontend/src/api/.sdd/SPEC-UI-007-api-client-and-token-refresh.md) | API Client and Token Refresh | [TASK-UI-007](../frontend/src/api/.sdd/TASK-UI-007-api-client-and-token-refresh-documentation.md) |

### `frontend/src/components/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-UI-002](../frontend/src/components/.sdd/SPEC-UI-002-protected-routes.md) | Protected Routes and Login Redirect | [TASK-UI-002](../frontend/src/components/.sdd/TASK-UI-002-protected-routes-documentation.md) |

### `frontend/src/context/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-UI-008](../frontend/src/context/.sdd/SPEC-UI-008-dark-light-theme.md) | Dark and Light Theme | [TASK-UI-008](../frontend/src/context/.sdd/TASK-UI-008-dark-light-theme-documentation.md) |

### `frontend/src/features/auth/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-AUTH-008](../frontend/src/features/auth/.sdd/SPEC-AUTH-008-frontend-auth-session.md) | Frontend Authentication Session | [TASK-AUTH-008](../frontend/src/features/auth/.sdd/TASK-AUTH-008-frontend-auth-session-documentation.md) |

### `frontend/src/features/cart/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-CHK-005](../frontend/src/features/cart/.sdd/SPEC-CHK-005-checkout-address-and-submission.md) | Checkout Address and Order Submission UI | [TASK-CHK-005](../frontend/src/features/cart/.sdd/TASK-CHK-005-checkout-address-and-submission-documentation.md) |
| [SPEC-UI-006](../frontend/src/features/cart/.sdd/SPEC-UI-006-cart-checkout-payment-order-pages.md) | Cart, Checkout, Payment and Order Pages | [TASK-UI-006](../frontend/src/features/cart/.sdd/TASK-UI-006-cart-checkout-payment-order-pages-documentation.md) |

### `frontend/src/features/home/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-REC-004](../frontend/src/features/home/.sdd/SPEC-REC-004-recommendation-frontend-integration.md) | Recommendation Frontend Integration | [TASK-REC-004](../frontend/src/features/home/.sdd/TASK-REC-004-recommendation-frontend-integration-documentation.md) |
| [SPEC-SEARCH-006](../frontend/src/features/home/.sdd/SPEC-SEARCH-006-home-page-discovery.md) | Home Page Discovery | [TASK-SEARCH-006](../frontend/src/features/home/.sdd/TASK-SEARCH-006-home-page-discovery-documentation.md) |
| [SPEC-UI-004](../frontend/src/features/home/.sdd/SPEC-UI-004-home-and-catalogue-pages.md) | Home and Catalogue Pages | [TASK-UI-004](../frontend/src/features/home/.sdd/TASK-UI-004-home-and-catalogue-pages-documentation.md) |

### `frontend/src/features/payment/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-PAY-005](../frontend/src/features/payment/.sdd/SPEC-PAY-005-payment-ui-flow.md) | Payment Page and Order Success Flow | [TASK-PAY-005](../frontend/src/features/payment/.sdd/TASK-PAY-005-payment-ui-flow-documentation.md) |

### `frontend/src/features/product/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-UI-005](../frontend/src/features/product/.sdd/SPEC-UI-005-product-detail-page.md) | Product Detail Page | [TASK-UI-005](../frontend/src/features/product/.sdd/TASK-UI-005-product-detail-page-documentation.md) |

### `frontend/src/layouts/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-UI-003](../frontend/src/layouts/.sdd/SPEC-UI-003-layout-header-footer.md) | Layout, Header, Footer and Navigation | [TASK-UI-003](../frontend/src/layouts/.sdd/TASK-UI-003-layout-header-footer-documentation.md) |

### `frontend/src/styles/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-UI-009](../frontend/src/styles/.sdd/SPEC-UI-009-design-system-and-responsiveness.md) | Design System and Responsive Layout | [TASK-UI-009](../frontend/src/styles/.sdd/TASK-UI-009-design-system-and-responsiveness-documentation.md) |

### `frontend/tests/.sdd`

| Spec | Title | Task |
|---|---|---|
| [SPEC-TEST-002](../frontend/tests/.sdd/SPEC-TEST-002-frontend-automated-tests.md) | Frontend Automated Tests | [TASK-TEST-002](../frontend/tests/.sdd/TASK-TEST-002-frontend-automated-tests-documentation.md) |

### `.sdd/specs/ and .sdd/tasks/ (central)`

| Spec | Title | Task |
|---|---|---|
| [SPEC-ADMIN-006](specs/15-administration/SPEC-ADMIN-006-admin-user-interface.md) | Admin: User Interface | [TASK-ADMIN-006](tasks/TASK-ADMIN-006-admin-user-interface-documentation.md) |
| [SPEC-FOUND-001](specs/00-project-foundation/SPEC-FOUND-001-backend-module-structure.md) | Backend Module Structure | [TASK-FOUND-001](tasks/TASK-FOUND-001-backend-module-structure-documentation.md) |
| [SPEC-INFRA-001](specs/19-infrastructure-and-deployment/SPEC-INFRA-001-docker-compose-stack.md) | Docker Compose Stack | [TASK-INFRA-001](tasks/TASK-INFRA-001-docker-compose-stack-documentation.md) |
| [SPEC-INFRA-002](specs/19-infrastructure-and-deployment/SPEC-INFRA-002-dockerfiles.md) | Backend and Frontend Dockerfiles | [TASK-INFRA-002](tasks/TASK-INFRA-002-dockerfiles-documentation.md) |
| [SPEC-INFRA-004](specs/19-infrastructure-and-deployment/SPEC-INFRA-004-startup-scripts-and-dev-server.md) | Startup Scripts and Vite Dev Server | [TASK-INFRA-004](tasks/TASK-INFRA-004-startup-scripts-and-dev-server-documentation.md) |
| [SPEC-INFRA-005](specs/19-infrastructure-and-deployment/SPEC-INFRA-005-environment-configuration.md) | Environment Variables and Secrets Handling | [TASK-INFRA-005](tasks/TASK-INFRA-005-environment-configuration-documentation.md) |
| [SPEC-SEC-001](specs/17-security-and-authorization/SPEC-SEC-001-url-authorization-rules.md) | URL Authorization Rules | [TASK-SEC-001](tasks/TASK-SEC-001-url-authorization-rules-documentation.md) |
| [SPEC-SEC-002](specs/17-security-and-authorization/SPEC-SEC-002-cors-csrf-and-session-policy.md) | CORS, CSRF and Session Policy | [TASK-SEC-002](tasks/TASK-SEC-002-cors-csrf-and-session-policy-documentation.md) |
| [SPEC-SEC-003](specs/17-security-and-authorization/SPEC-SEC-003-ownership-enforcement.md) | Resource Ownership Enforcement | [TASK-SEC-003](tasks/TASK-SEC-003-ownership-enforcement-documentation.md) |
| [SPEC-SEC-004](specs/17-security-and-authorization/SPEC-SEC-004-role-based-method-security.md) | Role-Based Access and Method Security | [TASK-SEC-004](tasks/TASK-SEC-004-role-based-method-security-documentation.md) |
| [SPEC-TEST-003](specs/20-testing-and-quality/SPEC-TEST-003-coverage-and-quality-gates.md) | Coverage and Quality Gates | [TASK-TEST-003](tasks/TASK-TEST-003-coverage-and-quality-gates-documentation.md) |
| [SPEC-TEST-004](specs/20-testing-and-quality/SPEC-TEST-004-test-coverage-gaps.md) | Test Coverage Gaps | [TASK-TEST-004](tasks/TASK-TEST-004-test-coverage-gaps-documentation.md) |

