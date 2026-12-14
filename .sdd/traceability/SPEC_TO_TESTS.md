# Specification → Test Traceability

Only tests that exist in the repository are listed. Specifications without a test are explicit coverage gaps.

| Spec ID | Test File | Test Method | Coverage Status |
|---|---|---|---|
| SPEC-FOUND-001 | `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` | `contextLoads` | Test exists |
| SPEC-FOUND-002 | `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` | `contextLoads` | Test exists |
| SPEC-FOUND-003 | — | — | No test (coverage gap) |
| SPEC-FOUND-004 | — | — | No test (coverage gap) |
| SPEC-AUTH-001 | — | — | No test (coverage gap) |
| SPEC-AUTH-002 | — | — | No test (coverage gap) |
| SPEC-AUTH-003 | — | — | No test (coverage gap) |
| SPEC-AUTH-004 | — | — | No test (coverage gap) |
| SPEC-AUTH-005 | — | — | No test (coverage gap) |
| SPEC-AUTH-006 | — | — | No test (coverage gap) |
| SPEC-AUTH-007 | — | — | No test (coverage gap) |
| SPEC-AUTH-008 | — | — | No test (coverage gap) |
| SPEC-PROFILE-001 | — | — | No test (coverage gap) |
| SPEC-PROFILE-002 | — | — | No test (coverage gap) |
| SPEC-PROFILE-003 | — | — | No test (coverage gap) |
| SPEC-PROFILE-004 | — | — | No test (coverage gap) |
| SPEC-PROFILE-005 | — | — | No test (coverage gap) |
| SPEC-CAT-001 | — | — | No test (coverage gap) |
| SPEC-CAT-002 | — | — | No test (coverage gap) |
| SPEC-CAT-003 | — | — | No test (coverage gap) |
| SPEC-CAT-004 | — | — | No test (coverage gap) |
| SPEC-CAT-005 | — | — | No test (coverage gap) |
| SPEC-CAT-006 | — | — | No test (coverage gap) |
| SPEC-SEARCH-001 | — | — | No test (coverage gap) |
| SPEC-SEARCH-002 | — | — | No test (coverage gap) |
| SPEC-SEARCH-003 | — | — | No test (coverage gap) |
| SPEC-SEARCH-004 | — | — | No test (coverage gap) |
| SPEC-SEARCH-005 | — | — | No test (coverage gap) |
| SPEC-SEARCH-006 | — | — | No test (coverage gap) |
| SPEC-CART-001 | — | — | No test (coverage gap) |
| SPEC-CART-002 | — | — | No test (coverage gap) |
| SPEC-CART-003 | — | — | No test (coverage gap) |
| SPEC-CART-004 | — | — | No test (coverage gap) |
| SPEC-CART-005 | — | — | No test (coverage gap) |
| SPEC-CART-006 | — | — | No test (coverage gap) |
| SPEC-CART-007 | — | — | No test (coverage gap) |
| SPEC-CHK-001 | `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` | `applyCoupon_ValidCoupon_ReturnsDiscount` | covers only the coupon helper, not `quoteCheckout` |
| SPEC-CHK-002 | `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` | `applyCoupon_ValidCoupon_ReturnsDiscount` | coupon step only |
| SPEC-CHK-003 | — | — | No test (coverage gap) |
| SPEC-CHK-004 | — | — | No test (coverage gap) |
| SPEC-CHK-005 | — | — | No test (coverage gap) |
| SPEC-CPN-001 | `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` | `applyCoupon_ValidCoupon_ReturnsDiscount` | valid coupon yields discount |
| SPEC-CPN-001 | `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` | `applyCoupon_BelowMinOrder_ThrowsException` | below-minimum raises exception |
| SPEC-CPN-002 | `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` | `applyCoupon_ValidCoupon_ReturnsDiscount` | one discount scenario `[NOT VERIFIED IN SOURCE CODE: which type]` |
| SPEC-CPN-003 | — | — | No test (coverage gap) |
| SPEC-CPN-004 | — | — | No test (coverage gap) |
| SPEC-CPN-005 | — | — | No test (coverage gap) |
| SPEC-CPN-006 | — | — | No test (coverage gap) |
| SPEC-PAY-001 | — | — | No test (coverage gap) |
| SPEC-PAY-002 | — | — | No test (coverage gap) |
| SPEC-PAY-003 | — | — | No test (coverage gap) |
| SPEC-PAY-004 | — | — | No test (coverage gap) |
| SPEC-PAY-005 | — | — | No test (coverage gap) |
| SPEC-ORDER-001 | — | — | No test (coverage gap) |
| SPEC-ORDER-002 | — | — | No test (coverage gap) |
| SPEC-ORDER-003 | — | — | No test (coverage gap) |
| SPEC-ORDER-004 | — | — | No test (coverage gap) |
| SPEC-ORDER-005 | — | — | No test (coverage gap) |
| SPEC-ORDER-006 | — | — | No test (coverage gap) |
| SPEC-ORDER-007 | — | — | No test (coverage gap) |
| SPEC-SHIP-001 | — | — | No test (coverage gap) |
| SPEC-SHIP-002 | — | — | No test (coverage gap) |
| SPEC-SHIP-003 | — | — | No test (coverage gap) |
| SPEC-REV-001 | — | — | No test (coverage gap) |
| SPEC-REV-002 | — | — | No test (coverage gap) |
| SPEC-REV-003 | — | — | No test (coverage gap) |
| SPEC-WISH-001 | — | — | No test (coverage gap) |
| SPEC-WISH-002 | — | — | No test (coverage gap) |
| SPEC-WISH-003 | — | — | No test (coverage gap) |
| SPEC-WISH-004 | — | — | No test (coverage gap) |
| SPEC-FOLLOW-001 | — | — | No test (coverage gap) |
| SPEC-FOLLOW-002 | — | — | No test (coverage gap) |
| SPEC-FOLLOW-003 | — | — | No test (coverage gap) |
| SPEC-REC-001 | — | — | No test (coverage gap) |
| SPEC-REC-002 | — | — | No test (coverage gap) |
| SPEC-REC-003 | — | — | No test (coverage gap) |
| SPEC-REC-004 | — | — | No test (coverage gap) |
| SPEC-ADMIN-001 | — | — | No test (coverage gap) |
| SPEC-ADMIN-002 | — | — | No test (coverage gap) |
| SPEC-ADMIN-003 | — | — | No test (coverage gap) |
| SPEC-ADMIN-004 | — | — | No test (coverage gap) |
| SPEC-ADMIN-005 | — | — | No test (coverage gap) |
| SPEC-ADMIN-006 | — | — | No test (coverage gap) |
| SPEC-UI-001 | — | — | No test (coverage gap) |
| SPEC-UI-002 | — | — | No test (coverage gap) |
| SPEC-UI-003 | — | — | No test (coverage gap) |
| SPEC-UI-004 | — | — | No test (coverage gap) |
| SPEC-UI-005 | — | — | No test (coverage gap) |
| SPEC-UI-006 | — | — | No test (coverage gap) |
| SPEC-UI-007 | — | — | No test (coverage gap) |
| SPEC-UI-008 | — | — | No test (coverage gap) |
| SPEC-UI-009 | `frontend/tests/components.test.tsx` | `QuantityStepper Component › renders quantity correctly` | covers quantity rendering |
| SPEC-UI-009 | `frontend/tests/components.test.tsx` | `StarRating Component › renders stars with appropriate aria-label` | covers accessible label |
| SPEC-SEC-001 | — | — | No test (coverage gap) |
| SPEC-SEC-002 | — | — | No test (coverage gap) |
| SPEC-SEC-003 | — | — | No test (coverage gap) |
| SPEC-SEC-004 | — | — | No test (coverage gap) |
| SPEC-DB-001 | `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` | `contextLoads` | runs under the `h2` profile, where Flyway is disabled, so the migrations themselves are not exercised |
| SPEC-DB-002 | — | — | No test (coverage gap) |
| SPEC-DB-003 | — | — | No test (coverage gap) |
| SPEC-DB-004 | — | — | No test (coverage gap) |
| SPEC-DB-005 | `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` | `contextLoads` | boots the application with profile h2 (seeder runs) |
| SPEC-DB-006 | — | — | No test (coverage gap) |
| SPEC-INFRA-001 | — | — | No test (coverage gap) |
| SPEC-INFRA-002 | — | — | No test (coverage gap) |
| SPEC-INFRA-003 | — | — | No test (coverage gap) |
| SPEC-INFRA-004 | — | — | No test (coverage gap) |
| SPEC-INFRA-005 | — | — | No test (coverage gap) |
| SPEC-INFRA-006 | — | — | No test (coverage gap) |
| SPEC-TEST-001 | `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` | `contextLoads` | application context starts under profile h2 |
| SPEC-TEST-001 | `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` | `applyCoupon_ValidCoupon_ReturnsDiscount` | FLAT coupon discount |
| SPEC-TEST-001 | `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` | `applyCoupon_BelowMinOrder_ThrowsException` | minimum order rule |
| SPEC-TEST-002 | `frontend/tests/components.test.tsx` | `QuantityStepper Component › renders quantity correctly` | quantity display |
| SPEC-TEST-002 | `frontend/tests/components.test.tsx` | `QuantityStepper Component › handles decrement correctly` | decrement callback |
| SPEC-TEST-002 | `frontend/tests/components.test.tsx` | `QuantityStepper Component › handles increment correctly` | increment callback |
| SPEC-TEST-002 | `frontend/tests/components.test.tsx` | `QuantityStepper Component › disables decrement when quantity is at minimum` | minimum guard |
| SPEC-TEST-002 | `frontend/tests/components.test.tsx` | `StarRating Component › renders stars with appropriate aria-label` | accessible label |
| SPEC-TEST-002 | `frontend/tests/components.test.tsx` | `StarRating Component › calls onChange when interactive star is clicked` | interactive selection |
| SPEC-TEST-003 | — | — | No test (coverage gap) |
| SPEC-TEST-004 | — | — | No test (coverage gap) |
