# TASK-FOUND-003: RFC 7807 Problem-Detail Error Handling — Documentation

## 1. Task Information

- Task ID: TASK-FOUND-003
- Related Specification: SPEC-FOUND-003
- Domain: FOUND
- Task Type: Documentation
- Priority: High
- Status: Completed

## 2. Objective

Document and verify, against the existing source code, the behaviour described in SPEC-FOUND-003 (RFC 7807 Problem-Detail Error Handling). This task produces documentation only and does not authorise any change to application code.

## 3. Existing Implementation

Provides one consistent error contract for the REST API using Spring `ProblemDetail` objects produced by a global exception handler.

Implementation files and their responsibilities:

- `backend/src/main/java/com/bookworm/common/GlobalExceptionHandler.java` — `@RestControllerAdvice` mapping.
- `backend/src/main/java/com/bookworm/common/ResourceNotFoundException.java`, `ConflictException.java`, `BusinessRuleException.java` — typed exceptions.
- `backend/src/main/java/com/bookworm/common/IdempotentReplayException.java` — replay carrier.

## 4. Requirements Covered

- FR-FOUND-003.1
- FR-FOUND-003.2
- FR-FOUND-003.3
- FR-FOUND-003.4
- FR-FOUND-003.5
- FR-FOUND-003.6
- BR-FOUND-003.1

## 5. Files Involved

### Existing source files (read-only, not modified)
- `backend/src/main/java/com/bookworm/common/GlobalExceptionHandler.java`
- `backend/src/main/java/com/bookworm/common/ResourceNotFoundException.java`
- `backend/src/main/java/com/bookworm/common/ConflictException.java`
- `backend/src/main/java/com/bookworm/common/BusinessRuleException.java`
- `backend/src/main/java/com/bookworm/common/IdempotentReplayException.java`
- `frontend/src/features/auth/LoginPage.tsx`

### Newly created documentation files
- `.sdd/specs/00-project-foundation/SPEC-FOUND-003-problem-detail-error-handling.md`
- `.sdd/tasks/TASK-FOUND-003-problem-detail-error-handling-documentation.md`

## 6. Execution Workflow

1. A controller/service throws a typed exception.
2. `GlobalExceptionHandler` converts it into a `ProblemDetail`.
3. Frontend reads `response.data.detail` (e.g. `LoginPage`).

## 7. Acceptance Criteria

- SPEC-FOUND-003 follows the standard 18-section specification template.
- Every requirement ID in section 4 is defined in SPEC-FOUND-003 and appears in the requirements documents under `.sdd/requirements/`.
- Every file in section 5 exists in the repository.
- Statements that could not be confirmed in the source code are marked `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]`.

## 8. Verification

Verification is read-only:

1. Open each file listed in section 5 and confirm that SPEC-FOUND-003 matches the code.
2. Compare the endpoints in SPEC-FOUND-003 section 7 with controller mapping annotations (for example `grep -rn "Mapping" backend/src/main/java`).
3. Compare the entity and table mapping in section 8 with `backend/src/main/resources/db/migration/V1__schema.sql`.
4. Confirm that no automated test covers this specification (documented coverage gap).

## 9. Dependencies

- Specification: SPEC-FOUND-003 (`.sdd/specs/00-project-foundation/SPEC-FOUND-003-problem-detail-error-handling.md`)
- Traceability: `.sdd/traceability/SPEC_TO_CODE.md`, `SPEC_TO_API.md`, `SPEC_TO_DATABASE.md`, `SPEC_TO_TESTS.md`

## 10. Completion Status

Completed. The specification and its traceability entries were checked against the repository source. Status of the underlying feature: Implemented.
