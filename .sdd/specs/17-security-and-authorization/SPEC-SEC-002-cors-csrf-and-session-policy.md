# SPEC-SEC-002: CORS, CSRF and Session Policy

## 1. Specification Metadata

- Specification ID: SPEC-SEC-002
- Feature Name: CORS, CSRF and Session Policy
- Domain: SEC
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-SEC-001, SPEC-FOUND-002, SPEC-UI-007
- Related Tasks: TASK-SEC-002

## 2. Purpose

Controls cross-origin access and states that the API is stateless.

## 3. Scope

### In Scope
- CORS source bean, CSRF disabling and session creation policy.

### Out of Scope
- Reverse-proxy configuration (SPEC-INFRA-003).

## 4. Functional Requirements

- **FR-SEC-002.1** — CORS shall allow the origins listed (comma-separated) in `bookworm.cors.allowed-origins`, the methods GET, POST, PUT, PATCH, DELETE and OPTIONS, all headers, and credentials.
- **FR-SEC-002.2** — The CORS configuration shall apply to every path (`/**`).
- **FR-SEC-002.3** — CSRF protection shall be disabled.
- **FR-SEC-002.4** — The session creation policy shall be STATELESS.

## 5. Business Rules

- **BR-SEC-002.1** — Default origin is `http://localhost:5173` (override with `CORS_ALLOWED_ORIGINS`).
- **BR-SEC-002.2** — The `docker-compose.yml` default adds `http://frontend`.
- **BR-SEC-002.3** — Disabling CSRF is consistent with bearer-token authentication kept in `localStorage`; no cookie-based session exists.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — `corsSource`, `filterChain`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Wildcard headers with credentials are allowed only for the configured origins.

## 13. Acceptance Criteria

GIVEN an allowed origin
WHEN a preflight request is sent
THEN CORS headers are returned

GIVEN any request
WHEN the response is inspected
THEN no `Set-Cookie` session cookie is issued `[NOT VERIFIED IN SOURCE CODE: runtime]`

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-FOUND-002

## 16. Traceability

- Specification ID: SPEC-SEC-002
- Requirement IDs: FR-SEC-002.1, FR-SEC-002.2, FR-SEC-002.3, FR-SEC-002.4, BR-SEC-002.1, BR-SEC-002.2, BR-SEC-002.3
- Backend source files: `backend/src/main/java/com/bookworm/config/SecurityConfig.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No security headers (CSP, HSTS) are configured in the application `[NOT VERIFIED IN SOURCE CODE]`.
