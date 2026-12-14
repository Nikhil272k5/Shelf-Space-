# SPEC-INFRA-005: Environment Variables and Secrets Handling

## 1. Specification Metadata

- Specification ID: SPEC-INFRA-005
- Feature Name: Environment Variables and Secrets Handling
- Domain: INFRA
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-FOUND-002, SPEC-INFRA-001, SPEC-SEC-002
- Related Tasks: TASK-INFRA-005

## 2. Purpose

Lists the variables that configure the system and the rules for keeping secrets out of source control.

## 3. Scope

### In Scope
- `.env.example`, `.gitignore`, `application*.yml` placeholders, compose environment.

### Out of Scope
- Application defaults (SPEC-FOUND-002).

## 4. Functional Requirements

- **FR-INFRA-005.1** — `.env.example` shall list `POSTGRES_DB`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, `JWT_ACCESS_TTL_MINUTES`, `JWT_REFRESH_TTL_DAYS`, `CORS_ALLOWED_ORIGINS`, `SERVER_PORT` and `VITE_API_BASE_URL`, with placeholder values.
- **FR-INFRA-005.2** — `.gitignore` shall exclude `.env`, build output (`backend/target/`, `frontend/dist/`, `node_modules`), IDE files, test reports, generated SVG assets and `postgres-data/`.
- **FR-INFRA-005.3** — `application.yml` shall read `JWT_SECRET` without a default, so the application cannot start in the default or docker profile unless it is provided (the `h2` and `local` profiles override it with literals).

## 5. Business Rules

- **BR-INFRA-005.1** — `application.yml` provides development defaults for database credentials (`bookworm` / `bookworm_dev`) if no environment variable is set.
- **BR-INFRA-005.2** — The CI workflow supplies test-only secrets through step-level environment variables.
- **BR-INFRA-005.3** — The `local` and `h2` profile files and `docker-compose.yml` contain development-only literal values.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `.env.example` — Template.
- `.gitignore` — Ignore rules.
- `backend/src/main/resources/application.yml` — Placeholders.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Development literals exist in tracked files; production deployments must supply their own values.

## 13. Acceptance Criteria

GIVEN no `JWT_SECRET` and the default profile
WHEN the backend starts
THEN startup fails on the unresolved placeholder `[NOT VERIFIED IN SOURCE CODE: runtime]`

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-FOUND-002

## 16. Traceability

- Specification ID: SPEC-INFRA-005
- Requirement IDs: FR-INFRA-005.1, FR-INFRA-005.2, FR-INFRA-005.3, BR-INFRA-005.1, BR-INFRA-005.2, BR-INFRA-005.3
- Backend source files: `.env.example`; `.gitignore`; `backend/src/main/resources/application.yml`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The placeholder JWT value in `.env.example` is not a valid secret on its own (it says to replace it).
