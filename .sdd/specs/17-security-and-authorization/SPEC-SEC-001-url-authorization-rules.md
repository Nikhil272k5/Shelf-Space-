# SPEC-SEC-001: URL Authorization Rules

## 1. Specification Metadata

- Specification ID: SPEC-SEC-001
- Feature Name: URL Authorization Rules
- Domain: SEC
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-SEC-003, SPEC-SEC-004, SPEC-AUTH-003, SPEC-FOUND-004
- Related Tasks: TASK-SEC-001

## 2. Purpose

Declares which HTTP requests are public, which need authentication and which need the ADMIN role.

## 3. Scope

### In Scope
- `SecurityFilterChain` in `SecurityConfig`.

### Out of Scope
- Ownership checks inside services (SPEC-SEC-003).

## 4. Functional Requirements

- **FR-SEC-001.1** — GET requests to `/api/v1/books/**`, `/api/v1/categories`, `/api/v1/publishers`, `/api/v1/authors/**`, `/api/v1/recommendations/**`, `/api/v1/shipping/estimate` and `/api/v1/coupons/validate` shall be permitted without authentication.
- **FR-SEC-001.2** — All methods under `/api/v1/auth/**` and `/api/v1/cart/**` shall be permitted without authentication.
- **FR-SEC-001.3** — Swagger UI paths (`/swagger-ui/**`, `/swagger-ui.html`, `/v3/api-docs/**`) and `/actuator/health`, `/actuator/info` shall be permitted.
- **FR-SEC-001.4** — Requests to `/api/v1/admin/**` shall require the ADMIN role.
- **FR-SEC-001.5** — Every other request shall require authentication.
- **FR-SEC-001.6** — The `JwtAuthenticationFilter` shall run before `UsernamePasswordAuthenticationFilter`.

## 5. Business Rules

- **BR-SEC-001.1** — Because `GET /authors/**` is public, `GET /authors/followed` passes the URL rule; the controller needs a principal (D-07).
- **BR-SEC-001.2** — Because `/cart/**` is public, `POST /cart/merge` passes the URL rule; its controller needs a principal (D-07).
- **BR-SEC-001.3** — `POST /coupons/validate` is not covered by the public rule (only GET is listed) and therefore requires authentication (D-06).
- **BR-SEC-001.4** — Within `/api/v1/books/**`, `GET /books/{id}/reviews` is public while `POST /books/{id}/reviews` requires authentication.
- **BR-SEC-001.5** — Unauthenticated access to a protected URL is answered by Spring Security (401) `[exact response body NOT VERIFIED IN SOURCE CODE]`.

## 6. User Workflow

1. A request reaches the filter chain.
2. The JWT filter authenticates a Bearer token if present.
3. Authorization rules decide access.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — URL rules, CORS, password encoder, authentication manager.
- `backend/src/main/java/com/bookworm/security/JwtAuthenticationFilter.java` — Populates the security context.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Default-deny for anything not listed.

## 13. Acceptance Criteria

GIVEN no token
WHEN `GET /api/v1/orders` is called
THEN the request is rejected as unauthenticated

GIVEN no token
WHEN `GET /api/v1/books` is called
THEN the request is served

GIVEN a CUSTOMER token
WHEN `GET /api/v1/admin/orders` is called
THEN HTTP 403 is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-003

## 16. Traceability

- Specification ID: SPEC-SEC-001
- Requirement IDs: FR-SEC-001.1, FR-SEC-001.2, FR-SEC-001.3, FR-SEC-001.4, FR-SEC-001.5, FR-SEC-001.6, BR-SEC-001.1, BR-SEC-001.2, BR-SEC-001.3, BR-SEC-001.4, BR-SEC-001.5
- Backend source files: `backend/src/main/java/com/bookworm/config/SecurityConfig.java`; `backend/src/main/java/com/bookworm/security/JwtAuthenticationFilter.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Discrepancies D-06 and D-07.
