# TASK-CART-007: Cart Ownership Enforcement — Documentation

## 1. Task Information

- Task ID: TASK-CART-007
- Related Specification: SPEC-CART-007
- Domain: CART
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-CART-007 (Cart Ownership Enforcement). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Ensures a caller can only modify cart lines that belong to their own cart.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/cart/service/CartService.java` — `ensureCartOwnership`.

## 4. Requirements Covered

- FR-CART-007.1
- FR-CART-007.2
- BR-CART-007.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/cart/service/CartService.java`

### Newly created documentation files
- `.sdd/specs/05-shopping-cart/SPEC-CART-007-cart-ownership.md`
- `.sdd/tasks/TASK-CART-007-cart-ownership-documentation.md`

## 6. Execution Workflow

1. Update/remove request arrives with item id.
2. Item and its cart are loaded.
3. Ownership is evaluated; mismatch raises 422.

## 7. Acceptance Criteria

- SPEC-CART-007 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-CART-007 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-CART-007 matches the code.
2. Compare the endpoints in SPEC-CART-007 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-CART-007 (`.sdd/specs/05-shopping-cart/SPEC-CART-007-cart-ownership.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
