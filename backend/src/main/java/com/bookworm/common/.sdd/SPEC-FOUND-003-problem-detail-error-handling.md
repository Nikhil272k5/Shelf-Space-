# SPEC-FOUND-003: RFC 7807 Problem-Detail Error Handling

## 1. Specification Metadata

- Specification ID: SPEC-FOUND-003
- Feature Name: RFC 7807 Problem-Detail Error Handling
- Domain: FOUND
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-ORDER-006, SPEC-PAY-003, SPEC-SEC-001
- Related Tasks: TASK-FOUND-003

## 2. Purpose

Provides one consistent error contract for the REST API using Spring `ProblemDetail` objects produced by a global exception handler.

## 3. Scope

### In Scope
- Mapping of exception types to HTTP status codes and problem `type` URIs.
- Idempotent replay signalling.

### Out of Scope
- Per-feature error scenarios (documented in each spec's section 11).

## 4. Functional Requirements

- **FR-FOUND-003.1** — `ResourceNotFoundException` maps to 404; `ConflictException` maps to 409; `BusinessRuleException` maps to 422.
- **FR-FOUND-003.2** — `MethodArgumentNotValidException` maps to 400 and includes a `violations` list; `ConstraintViolationException` maps to 400.
- **FR-FOUND-003.3** — `BadCredentialsException` maps to 401 with detail "Invalid email or password"; `AccessDeniedException` maps to 403.
- **FR-FOUND-003.4** — Any other `Exception` maps to 500 with detail "An unexpected error occurred".
- **FR-FOUND-003.5** — `IdempotentReplayException` is mapped to HTTP 200 and carries the original response body.
- **FR-FOUND-003.6** — Problem `type` URIs take the form `https://bookworm.in/errors/{not-found|conflict|business-rule|validation|unauthorized|forbidden|internal}`.

## 5. Business Rules

- **BR-FOUND-003.1** — Internal exception details are not returned for unhandled exceptions (generic 500 message).

## 6. User Workflow

1. A controller/service throws a typed exception.
2. `GlobalExceptionHandler` converts it into a `ProblemDetail`.
3. Frontend reads `response.data.detail` (e.g. `LoginPage`).

## 7. API Specification

Applies to all endpoints. Response media type is the Spring `ProblemDetail` JSON (`type`, `title`, `status`, `detail`, plus `violations` for validation errors).

## 8. Data Model

Not applicable.

## 9. Frontend Integration

- `frontend/src/features/auth/LoginPage.tsx` reads `error.response.data.detail` for display.
- `frontend/src/api/client.ts` response interceptor handles 401 (SPEC-UI-007).

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/common/GlobalExceptionHandler.java` — `@RestControllerAdvice` mapping.
- `backend/src/main/java/com/bookworm/common/ResourceNotFoundException.java`, `ConflictException.java`, `BusinessRuleException.java` — typed exceptions.
- `backend/src/main/java/com/bookworm/common/IdempotentReplayException.java` — replay carrier.

## 11. Error Handling

See FR table. Because a catch-all `Exception` handler exists, framework exceptions without a dedicated handler (e.g. unreadable request body, missing required header such as `Idempotency-Key`, `IllegalArgumentException` from enum parsing) are expected to surface as 500 `[NOT VERIFIED IN SOURCE CODE: runtime behaviour was derived from the handler list and not exercised]`.

## 12. Security Considerations

Stack traces and exception messages from unhandled exceptions are not echoed to the client.

## 13. Acceptance Criteria

GIVEN an authenticated user requests an order that does not belong to them
WHEN `GET /api/v1/orders/{orderNumber}` is called
THEN a 404 problem response is returned.

GIVEN an invalid registration body
WHEN `POST /api/v1/auth/register` is called
THEN a 400 response with a `violations` list is returned.

GIVEN wrong credentials
WHEN `POST /api/v1/auth/login` is called
THEN a 401 response with detail "Invalid email or password" is returned.

## 14. Existing Test Coverage

None verified. Coverage gap: no test targets `GlobalExceptionHandler`.

## 15. Dependencies

SPEC-FOUND-001.

## 16. Traceability

- Specification ID: SPEC-FOUND-003
- Requirement IDs: FR-FOUND-003.1, FR-FOUND-003.2, FR-FOUND-003.3, FR-FOUND-003.4, FR-FOUND-003.5, FR-FOUND-003.6, BR-FOUND-003.1
- Backend source files: `backend/src/main/java/com/bookworm/common/GlobalExceptionHandler.java`; `backend/src/main/java/com/bookworm/common/ResourceNotFoundException.java`; `backend/src/main/java/com/bookworm/common/ConflictException.java`; `backend/src/main/java/com/bookworm/common/BusinessRuleException.java`; `backend/src/main/java/com/bookworm/common/IdempotentReplayException.java`
- Frontend source files: `frontend/src/features/auth/LoginPage.tsx`
- API endpoints: None
- Entities and tables: None
- Migrations: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- 401/403 produced by the Spring Security filter chain for unauthenticated requests are not routed through this handler (handler only sees exceptions thrown inside MVC) `[NOT VERIFIED IN SOURCE CODE: SecurityConfig defines no custom entry point per reading]`.
