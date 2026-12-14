# TASK-SEC-003: Resource Ownership Enforcement — Documentation

## 1. Task Information

- Task ID: TASK-SEC-003
- Related Specification: SPEC-SEC-003
- Domain: SEC
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-SEC-003 (Resource Ownership Enforcement). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Summarises, per resource, how the application ensures that a user can act only on their own data.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/order/service/OrderService.java` — Order and address checks.
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java` — Order check on initiation only.
- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — Cart item ownership.
- `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java` — No ownership check.
- `backend/src/main/java/com/bookworm/member/service/AddressService.java` — Address ownership.

## 4. Requirements Covered

- FR-SEC-003.1
- FR-SEC-003.2
- FR-SEC-003.3
- FR-SEC-003.4
- FR-SEC-003.5
- FR-SEC-003.6
- FR-SEC-003.7
- BR-SEC-003.1
- BR-SEC-003.2

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/order/service/OrderService.java`
- `backend/src/main/java/com/bookworm/payment/service/PaymentService.java`
- `backend/src/main/java/com/bookworm/cart/service/CartService.java`
- `backend/src/main/java/com/bookworm/shipping/controller/ShippingController.java`
- `backend/src/main/java/com/bookworm/member/service/AddressService.java`

### Newly created documentation files
- `.sdd/specs/17-security-and-authorization/SPEC-SEC-003-ownership-enforcement.md`
- `.sdd/tasks/TASK-SEC-003-ownership-enforcement-documentation.md`

## 6. Execution Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. Acceptance Criteria

- SPEC-SEC-003 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-SEC-003 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-SEC-003 matches the code.
2. Compare the endpoints in SPEC-SEC-003 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-SEC-003 (`.sdd/specs/17-security-and-authorization/SPEC-SEC-003-ownership-enforcement.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Partially Implemented.
