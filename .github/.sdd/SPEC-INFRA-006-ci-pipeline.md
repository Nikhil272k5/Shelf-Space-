# SPEC-INFRA-006: Continuous Integration Pipeline

## 1. Specification Metadata

- Specification ID: SPEC-INFRA-006
- Feature Name: Continuous Integration Pipeline
- Domain: INFRA
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-TEST-001, SPEC-TEST-002, SPEC-TEST-003, SPEC-FOUND-004
- Related Tasks: TASK-INFRA-006

## 2. Purpose

Builds and checks the project on every push and pull request.

## 3. Scope

### In Scope
- `.github/workflows/ci.yml` and `.github/PULL_REQUEST_TEMPLATE.md`.

### Out of Scope
- Test content (SPEC-TEST-*).

## 4. Functional Requirements

- **FR-INFRA-006.1** — The workflow shall run on pushes to `main` and `feature/**` and on pull requests to `main`.
- **FR-INFRA-006.2** — Job `backend` shall start a `postgres:16-alpine` service, set up Java 17 (Temurin, Maven cache), run `./mvnw clean verify` in `backend` with `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET` set, and upload `backend/target/site/jacoco/` as an artifact (always).
- **FR-INFRA-006.3** — Job `frontend` shall set up Node 20, run `npm ci`, `npm run typecheck`, `npm run lint` and `npm run test` in `frontend`.
- **FR-INFRA-006.4** — Job `spec-drift` (after `backend`) shall package the backend, start it, fetch `/v3/api-docs` and fail if the live document has fewer than 20 paths; it does not otherwise compare against `api-spec/openapi.yaml`.

## 5. Business Rules

- **BR-INFRA-006.1** — The frontend `lint` step depends on an ESLint configuration; no ESLint config file was found in the frontend directory (D-18), so this step is expected to fail `[NOT VERIFIED IN SOURCE CODE: CI run result]`.
- **BR-INFRA-006.2** — The backend `verify` phase includes the JaCoCo `check` goal with a 0.80 line-coverage minimum (SPEC-TEST-003).
- **BR-INFRA-006.3** — The `spec-drift` job only counts paths; the YAML file is read but not parsed.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `.github/workflows/ci.yml` — Workflow.
- `.github/PULL_REQUEST_TEMPLATE.md` — PR template.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a push to main
WHEN the workflow runs
THEN three jobs (backend, frontend, spec-drift) are scheduled

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-TEST-001

## 16. Traceability

- Specification ID: SPEC-INFRA-006
- Requirement IDs: FR-INFRA-006.1, FR-INFRA-006.2, FR-INFRA-006.3, FR-INFRA-006.4, BR-INFRA-006.1, BR-INFRA-006.2, BR-INFRA-006.3
- Backend source files: `.github/workflows/ci.yml`; `.github/PULL_REQUEST_TEMPLATE.md`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- CI results were not available for this documentation task.
