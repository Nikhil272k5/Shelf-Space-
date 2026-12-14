# SPEC-INFRA-001: Docker Compose Stack

## 1. Specification Metadata

- Specification ID: SPEC-INFRA-001
- Feature Name: Docker Compose Stack
- Domain: INFRA
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-INFRA-002, SPEC-INFRA-003, SPEC-INFRA-005
- Related Tasks: TASK-INFRA-001

## 2. Purpose

Runs PostgreSQL, the backend and the frontend together with one command.

## 3. Scope

### In Scope
- `docker-compose.yml` services `db`, `backend`, `frontend` and volume `postgres-data`.

### Out of Scope
- Image build details (SPEC-INFRA-002).

## 4. Functional Requirements

- **FR-INFRA-001.1** — Service `db` shall use image `postgres:16-alpine`, publish port 5432, persist data in the `postgres-data` volume and define a `pg_isready` health check (interval 5 s, 10 retries).
- **FR-INFRA-001.2** — Service `backend` shall build from `./backend`, set `SPRING_PROFILES_ACTIVE=docker`, pass `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`, `JWT_ACCESS_TTL_MINUTES`, `JWT_REFRESH_TTL_DAYS`, `CORS_ALLOWED_ORIGINS`, publish port 8080, wait for a healthy `db` and define a curl health check against `/actuator/health`.
- **FR-INFRA-001.3** — Service `frontend` shall build from `./frontend` with build argument `VITE_API_BASE_URL`, publish host port 5173 to container port 80 and wait for a healthy `backend`.
- **FR-INFRA-001.4** — Database name, user and password and other values shall be overridable through environment variables with the defaults shown in the file.

## 5. Business Rules

- **BR-INFRA-001.1** — Default values in `docker-compose.yml` include development credentials and a development JWT secret; they are placeholders for local use.
- **BR-INFRA-001.2** — The default `VITE_API_BASE_URL=http://localhost:8080` has no `/api/v1` path while the client appends endpoint paths to it (D-17).
- **BR-INFRA-001.3** — The `db` service publishes 5432 on all host interfaces.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Volume `postgres-data`.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `docker-compose.yml` — Compose file.
- `.env.example` — Variable template.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Placeholders only; real secrets must come from an untracked `.env` (`.gitignore` lists `.env`).

## 13. Acceptance Criteria

GIVEN Docker is available
WHEN `docker compose up` is run
THEN db, backend and frontend start in dependency order

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-INFRA-002
- SPEC-INFRA-005

## 16. Traceability

- Specification ID: SPEC-INFRA-001
- Requirement IDs: FR-INFRA-001.1, FR-INFRA-001.2, FR-INFRA-001.3, FR-INFRA-001.4, BR-INFRA-001.1, BR-INFRA-001.2, BR-INFRA-001.3
- Backend source files: `docker-compose.yml`; `.env.example`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Compose has not been executed as part of this documentation task.
