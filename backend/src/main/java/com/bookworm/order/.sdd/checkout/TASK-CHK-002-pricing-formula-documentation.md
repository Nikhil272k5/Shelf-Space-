# TASK-CHK-002: Pricing Formula — Documentation

## 1. Task Information

- Task ID: TASK-CHK-002
- Related Specification: SPEC-CHK-002
- Domain: CHK
- Task Type: Documentation
- Priority: Critical
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CHK-002 (Pricing Formula). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Defines the ordered calculation that produces every monetary field of a quote and of a placed order.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/order/service/PricingService.java` — Pricing implementation and class Javadoc describing the steps.

## 4. Requirements Covered

- FR-CHK-002.1
- FR-CHK-002.2
- FR-CHK-002.3
- FR-CHK-002.4
- FR-CHK-002.5
- FR-CHK-002.6
- FR-CHK-002.7
- BR-CHK-002.1
- BR-CHK-002.2
- BR-CHK-002.3

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/order/service/PricingService.java`

### Newly created documentation files
- `.sdd/specs/06-checkout-and-pricing/SPEC-CHK-002-pricing-formula.md`
- `.sdd/tasks/TASK-CHK-002-pricing-formula-documentation.md`

## 6. Execution Workflow

1. `quoteCheckout` is invoked from the quote endpoint or from `placeOrder`.
2. Steps above execute in order.
3. Result is returned or stored on the order.

## 7. Acceptance Criteria

- SPEC-CHK-002 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CHK-002 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CHK-002 matches the code.
2. Compare the endpoints in SPEC-CHK-002 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that the tests named in SPEC-CHK-002 section 14 exist in the referenced test files.

## 9. Dependencies

- Specification: SPEC-CHK-002 (`.sdd/specs/06-checkout-and-pricing/SPEC-CHK-002-pricing-formula.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
