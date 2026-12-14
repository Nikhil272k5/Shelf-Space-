# SPEC-TEST-001: Backend Automated Tests

## 1. Specification Metadata

- Specification ID: SPEC-TEST-001
- Feature Name: Backend Automated Tests
- Domain: TEST
- Version: 1.0
- Status: Partially Implemented
- Priority: High
- Related Specifications: SPEC-TEST-003, SPEC-TEST-004, SPEC-CPN-002, SPEC-DB-005
- Related Tasks: TASK-TEST-001

## 2. Purpose

Records the backend tests that exist and what they verify.

## 3. Scope

### In Scope
- `BookwormApplicationTests` and `PricingServiceTest`.
- Test dependencies declared in `pom.xml`.

### Out of Scope
- Frontend tests (SPEC-TEST-002).

## 4. Functional Requirements

- **FR-TEST-001.1** — `BookwormApplicationTests.contextLoads` shall start the full Spring context with `@SpringBootTest` and `@ActiveProfiles("h2")`.
- **FR-TEST-001.2** — `PricingServiceTest.applyCoupon_ValidCoupon_ReturnsDiscount` shall assert that a FLAT 100 coupon with minimum 500 returns a discount of 100.00 for a subtotal of 600.00.
- **FR-TEST-001.3** — `PricingServiceTest.applyCoupon_BelowMinOrder_ThrowsException` shall assert that a subtotal of 400.00 raises a `RuntimeException`.
- **FR-TEST-001.4** — `PricingServiceTest` shall use `MockitoExtension` with a mocked `CouponRepository` injected into `PricingService`.

## 5. Business Rules

- **BR-TEST-001.1** — `src/test/resources` is empty, so tests rely on the main `h2` profile.
- **BR-TEST-001.2** — The pom declares Testcontainers (junit-jupiter, postgresql) and `spring-security-test` but no test imports them.
- **BR-TEST-001.3** — The README and CI describe Testcontainers-based tests that do not exist in the repository.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

In-memory H2 for the context test.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` — Context load test.
- `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` — Coupon unit tests.
- `backend/pom.xml` — Test dependencies.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN the repository
WHEN `./mvnw test` is run in `backend`
THEN three test methods are discovered `[execution NOT PERFORMED during documentation]`

## 14. Existing Test Coverage

- `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` → `contextLoads` — application context starts under profile h2
- `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` → `applyCoupon_ValidCoupon_ReturnsDiscount` — FLAT coupon discount
- `backend/src/test/java/com/bookworm/order/PricingServiceTest.java` → `applyCoupon_BelowMinOrder_ThrowsException` — minimum order rule
- Coverage gap: No test covers controllers, security rules, services other than coupon application, repositories or migrations.

## 15. Dependencies

- SPEC-CPN-002

## 16. Traceability

- Specification ID: SPEC-TEST-001
- Requirement IDs: FR-TEST-001.1, FR-TEST-001.2, FR-TEST-001.3, FR-TEST-001.4, BR-TEST-001.1, BR-TEST-001.2, BR-TEST-001.3
- Backend source files: `backend/src/test/java/com/bookworm/BookwormApplicationTests.java`; `backend/src/test/java/com/bookworm/order/PricingServiceTest.java`; `backend/pom.xml`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: `backend/src/test/java/com/bookworm/BookwormApplicationTests.java :: contextLoads` — application context starts under profile h2; `backend/src/test/java/com/bookworm/order/PricingServiceTest.java :: applyCoupon_ValidCoupon_ReturnsDiscount` — FLAT coupon discount; `backend/src/test/java/com/bookworm/order/PricingServiceTest.java :: applyCoupon_BelowMinOrder_ThrowsException` — minimum order rule

## 17. Current Implementation Status

Partially Implemented. Only three test methods exist in two test classes

## 18. Constraints and Limitations

- See SPEC-TEST-004.
