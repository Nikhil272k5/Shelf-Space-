# SPEC-TEST-004: Test Coverage Gaps

## 1. Specification Metadata

- Specification ID: SPEC-TEST-004
- Feature Name: Test Coverage Gaps
- Domain: TEST
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-TEST-001, SPEC-TEST-002
- Related Tasks: TASK-TEST-004

## 2. Purpose

Lists, by specification area, behaviour for which no automated test exists, as a basis for future work.

## 3. Scope

### In Scope
- Gap register derived from `.sdd/traceability/SPEC_TO_TESTS.md`.

### Out of Scope
- Writing any test.

## 4. Functional Requirements

- **FR-TEST-004.1** — Untested backend areas: authentication and token rotation; cart operations and merge; checkout totals (`quoteCheckout`); order placement, cancellation and reorder; payment and refund; shipping calculations; catalogue search/filter/sort; reviews; wishlist; follows; recommendations; admin endpoints; URL security rules; global exception handler; Flyway migrations on PostgreSQL.
- **FR-TEST-004.2** — Untested frontend areas: all pages, contexts (Auth, Cart, Theme), the API client interceptor, routing and protected routes.
- **FR-TEST-004.3** — Only coupon rule evaluation (2 cases), context loading and two presentation components have automated tests.

## 5. Business Rules

- **BR-TEST-004.1** — This specification introduces no new test; it is a register of verified absences.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- No backend source file.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN the SPEC_TO_TESTS matrix
WHEN it is read
THEN every specification without a test is marked "None verified"

## 14. Existing Test Coverage

- None verified. This specification is itself the coverage-gap register.

## 15. Dependencies

- SPEC-TEST-001
- SPEC-TEST-002

## 16. Traceability

- Specification ID: SPEC-TEST-004
- Requirement IDs: FR-TEST-004.1, FR-TEST-004.2, FR-TEST-004.3, BR-TEST-004.1
- Backend source files: None
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented. Documentation of gaps; no tests are added by this task

## 18. Constraints and Limitations

- The list is derived from searching test sources only.
