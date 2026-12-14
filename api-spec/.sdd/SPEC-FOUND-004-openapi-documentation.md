# SPEC-FOUND-004: OpenAPI Documentation and API Contract File

## 1. Specification Metadata

- Specification ID: SPEC-FOUND-004
- Feature Name: OpenAPI Documentation and API Contract File
- Domain: FOUND
- Version: 1.0
- Status: Partially Implemented
- Priority: Medium
- Related Specifications: SPEC-INFRA-006, SPEC-SEC-001
- Related Tasks: TASK-FOUND-004

## 2. Purpose

ShelfSpace publishes API documentation in two forms: generated at runtime by springdoc, and a hand-maintained contract file `api-spec/openapi.yaml`.

## 3. Scope

### In Scope
- springdoc endpoints and controller annotations.
- The static `api-spec/openapi.yaml` and its relation to the controllers.
- CI "spec-drift" job.

### Out of Scope
- Endpoint behaviour (domain specs).

## 4. Functional Requirements

- **FR-FOUND-004.1** — The running backend serves OpenAPI JSON at `/v3/api-docs` and Swagger UI at `/swagger-ui.html`, both publicly accessible.
- **FR-FOUND-004.2** — Controllers carry `@Tag` and `@Operation` annotations that describe endpoint groups and summaries.
- **FR-FOUND-004.3** — `api-spec/openapi.yaml` lists 42 paths.
- **FR-FOUND-004.4** — The CI workflow includes a `spec-drift` job that compares live paths to the contract; the check is weak (requires at least 20 live paths) per `ci.yml`.

## 5. Business Rules

- **BR-FOUND-004.1** — Controllers are the source of truth for API behaviour; `api-spec/openapi.yaml` is a secondary artefact.

## 6. User Workflow

1. Developer starts the backend.
2. Opens `/swagger-ui.html`.
3. Explores and calls endpoints (JWT supplied via the Authorize mechanism where configured `[NOT VERIFIED IN SOURCE CODE: security scheme definition]`).

## 7. API Specification

- `GET /v3/api-docs` — public, returns OpenAPI JSON.
- `GET /swagger-ui.html` — public, serves Swagger UI.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

None.

## 10. Backend Implementation Mapping

- `backend/src/main/resources/application.yml` — springdoc paths.
- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — permits swagger/api-docs paths.
- `api-spec/openapi.yaml` — static contract.
- `.github/workflows/ci.yml` — `spec-drift` job.

## 11. Error Handling

Not applicable.

## 12. Security Considerations

Swagger UI and API docs are public in all profiles (permitAll in `SecurityConfig`).

## 13. Acceptance Criteria

GIVEN the backend is running
WHEN `/v3/api-docs` is requested without credentials
THEN the OpenAPI document is returned.

GIVEN `api-spec/openapi.yaml`
WHEN its paths are compared with controller mappings
THEN `/api/v1/admin/coupons` and `/api/v1/payments/{reference}/confirm` have no matching controller method `[NOT IMPLEMENTED in backend]`.

## 14. Existing Test Coverage

None in the backend/frontend test suites. The CI `spec-drift` job performs a minimal path-count check.

## 15. Dependencies

SPEC-INFRA-006.

## 16. Traceability

- Specification ID: SPEC-FOUND-004
- Requirement IDs: FR-FOUND-004.1, FR-FOUND-004.2, FR-FOUND-004.3, FR-FOUND-004.4, BR-FOUND-004.1
- Backend source files: `backend/src/main/resources/application.yml`; `backend/src/main/java/com/bookworm/config/SecurityConfig.java`; `api-spec/openapi.yaml`; `.github/workflows/ci.yml`
- Frontend source files: None
- API endpoints: `GET /v3/api-docs` → `springdoc (framework)`; `GET /swagger-ui.html` → `springdoc (framework)`
- Entities and tables: None
- Migrations: None
- Test files: None verified

## 17. Current Implementation Status

Partially implemented: documentation is served, but the static contract contains two paths without a controller implementation.

## 18. Constraints and Limitations

- Contract drift is not strictly enforced by CI.
