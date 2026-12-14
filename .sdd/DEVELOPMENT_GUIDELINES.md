# Development Guidelines

How to work with the `.sdd` documentation and the existing code base.

## Principles

1. **Source is authoritative.** Specifications describe what the code does today. When project documents disagree with source, the specification follows source and the difference is recorded as a discrepancy (`IMPLEMENTATION_BASELINE.md`).
2. **No silent corrections.** Gaps and defects found while documenting are recorded, not fixed. A fix is a separate change with its own specification update.
3. **Mark uncertainty.** Use `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]` or `[NOT IMPLEMENTED]` instead of guessing.

## Changing Behaviour

1. Locate the specification through [`specs/README.md`](specs/README.md) or the traceability matrices.
2. Update the specification (requirements, business rules, acceptance criteria) together with the code in the same change.
3. Keep requirement IDs stable; add new IDs at the end of the list for a specification (`FR-X-NNN.n+1`).
4. Update the affected traceability row (code, API, database, test).
5. Add or update an automated test and record it in section 14 of the specification. The current gap register is `specs/20-testing-and-quality/SPEC-TEST-004-test-coverage-gaps.md`.

## Backend Conventions Observed

- Package by domain under `com.bookworm`, with `controller` / `service` / `repository` / `entity` / `dto` sub-packages.
- Throw `ResourceNotFoundException` (404), `ConflictException` (409) or `BusinessRuleException` (422); `GlobalExceptionHandler` converts them to problem details.
- Endpoint paths include `/api/v1`; protected routes rely on `SecurityConfig` rules plus service-level ownership checks.
- Money uses `BigDecimal` with scale 2 and `HALF_UP`.
- Schema changes go in a new Flyway migration (`V4__...`); entities are validated against the schema (`ddl-auto: validate`).
- Secrets come from environment variables; do not commit `.env`.

## Frontend Conventions Observed

- Feature folders under `frontend/src/features`; shared UI in `components`; state in `context`.
- API calls go through the Axios client in `frontend/src/api`; keep types in `types`.
- Server state uses TanStack Query.

## Local Commands

| Task | Command | Notes |
|---|---|---|
| Whole stack | `docker compose up` | Requires access to the Red Hat registry for the application images |
| Backend tests | `./mvnw test` in `backend` | Only three tests exist |
| Backend verify | `./mvnw clean verify` in `backend` | Includes the JaCoCo 80% gate |
| Frontend tests | `npm run test` in `frontend` | Six tests exist |
| Frontend checks | `npm run typecheck`, `npm run lint` | Lint needs an ESLint config (D-18) |

None of these were executed while producing the documentation.

## Documentation Hygiene

- Every specification keeps the 18-section template.
- File and endpoint references use repository-relative paths.
- Run a path check before committing: every file named in a "Files Involved" or "Backend source files" list must exist.
