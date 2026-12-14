# SPEC-INFRA-003: Nginx Static Hosting and API Proxy

## 1. Specification Metadata

- Specification ID: SPEC-INFRA-003
- Feature Name: Nginx Static Hosting and API Proxy
- Domain: INFRA
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-INFRA-002, SPEC-SEC-002
- Related Tasks: TASK-INFRA-003

## 2. Purpose

Serves the built single-page application and proxies API calls in the container deployment.

## 3. Scope

### In Scope
- `frontend/nginx.conf`.

### Out of Scope
- Vite dev proxy (SPEC-INFRA-004).

## 4. Functional Requirements

- **FR-INFRA-003.1** — Nginx shall listen on port 80, serve `/usr/share/nginx/html` with `index.html`, and enable gzip for HTML, CSS, JavaScript, JSON and SVG.
- **FR-INFRA-003.2** — Requests under `/api/` shall be proxied to `http://backend:8080` with `Host` and `X-Real-IP` headers.
- **FR-INFRA-003.3** — All other paths shall fall back to `/index.html` (single-page routing).

## 5. Business Rules

- **BR-INFRA-003.1** — The proxy uses the compose service name `backend`; outside Compose it would not resolve.
- **BR-INFRA-003.2** — Because the compose build sets `VITE_API_BASE_URL` to an absolute backend URL the browser may bypass this proxy (D-17).

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `frontend/nginx.conf` — Server block.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN an unknown client route such as `/orders`
WHEN it is requested directly
THEN `index.html` is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-INFRA-002

## 16. Traceability

- Specification ID: SPEC-INFRA-003
- Requirement IDs: FR-INFRA-003.1, FR-INFRA-003.2, FR-INFRA-003.3, BR-INFRA-003.1, BR-INFRA-003.2
- Backend source files: `frontend/nginx.conf`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No TLS termination is configured.
