# SPEC-FOUND-002: Configuration and Spring Profiles

## 1. Specification Metadata

- Specification ID: SPEC-FOUND-002
- Feature Name: Configuration and Spring Profiles
- Domain: FOUND
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-DB-005, SPEC-INFRA-005, SPEC-AUTH-003
- Related Tasks: TASK-FOUND-002

## 2. Purpose

Describes the externalised configuration of the backend: the base `application.yml` and the `h2`, `local` and `docker` profile overlays.

## 3. Scope

### In Scope
- Datasource, JPA, Flyway, JWT, CORS, Actuator and springdoc settings.
- Profile-specific overrides.

### Out of Scope
- Docker/compose environment wiring (SPEC-INFRA-005).

## 4. Functional Requirements

- **FR-FOUND-002.1** — The base configuration sets JPA `ddl-auto: validate` and `open-in-view: false`, with a Hikari maximum pool size of 10.
- **FR-FOUND-002.2** — Application properties are bound under the `bookworm.*` prefix: `bookworm.jwt.secret` (`${JWT_SECRET}`, no default in the base `application.yml`), `bookworm.jwt.access-ttl-minutes` (`${JWT_ACCESS_TTL_MINUTES:15}`) and `bookworm.jwt.refresh-ttl-days` (`${JWT_REFRESH_TTL_DAYS:7}`).
- **FR-FOUND-002.3** — Allowed CORS origins are read from `bookworm.cors.allowed-origins` (`${CORS_ALLOWED_ORIGINS:http://localhost:5173}`).
- **FR-FOUND-002.4** — Actuator exposes only the `health` and `info` endpoints.
- **FR-FOUND-002.5** — springdoc serves the OpenAPI document at `/v3/api-docs` and Swagger UI at `/swagger-ui.html`.
- **FR-FOUND-002.6** — Profile `h2` runs on an in-memory H2 database in PostgreSQL mode with `ddl-auto: create-drop` and Flyway disabled; profile `docker` points the datasource at host `db`; profile `local` is for a locally-installed PostgreSQL.

## 5. Business Rules

- **BR-FOUND-002.1** — Secrets (JWT secret, DB credentials) are supplied via environment variables, not hard-coded in the base configuration.

## 6. User Workflow

1. Developer selects a profile with `SPRING_PROFILES_ACTIVE` (or the startup scripts select one).
2. Spring Boot loads `application.yml` then the profile overlay.
3. Environment variables override placeholders.

## 7. API Specification

Not applicable.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

Not applicable.

## 10. Backend Implementation Mapping

- `backend/src/main/resources/application.yml` — base settings.
- `backend/src/main/resources/application-h2.yml` — in-memory profile.
- `backend/src/main/resources/application-local.yml` — local PostgreSQL profile.
- `backend/src/main/resources/application-docker.yml` — Docker Compose profile.

## 11. Error Handling

A missing `JWT_SECRET` has no base-level fallback `[NOT VERIFIED IN SOURCE CODE: runtime failure mode when absent]`.

## 12. Security Considerations

Actuator surface is minimised; JWT secret is externalised in the base configuration; development-only secret literals exist in `application-h2.yml` and `application-local.yml` and are for local development only. `docker-compose.yml` supplies a development default for `JWT_SECRET` and the DB password (see SPEC-INFRA-005).

## 13. Acceptance Criteria

GIVEN profile `h2` is active
WHEN the application starts
THEN Flyway is disabled and the schema is created by Hibernate.

GIVEN the application is running
WHEN `/actuator/health` is requested
THEN it is reachable without authentication (SPEC-SEC-001).

## 14. Existing Test Coverage

- `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` → `contextLoads` (profile `h2`) exercises the `h2` profile only.

## 15. Dependencies

SPEC-FOUND-001.

## 16. Traceability

- Specification ID: SPEC-FOUND-002
- Requirement IDs: FR-FOUND-002.1, FR-FOUND-002.2, FR-FOUND-002.3, FR-FOUND-002.4, FR-FOUND-002.5, FR-FOUND-002.6, BR-FOUND-002.1
- Backend source files: `backend/src/main/resources/application.yml`; `backend/src/main/resources/application-h2.yml`; `backend/src/main/resources/application-local.yml`; `backend/src/main/resources/application-docker.yml`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Migrations: None
- Test files: `backend/src/test/java/com/bookworm/BookwormApplicationTests.java :: contextLoads`

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Access-token `expiresIn` returned to clients is hard-coded as `15*60` in `AuthService` and is not derived from the configured lifetime (SPEC-AUTH-003).
