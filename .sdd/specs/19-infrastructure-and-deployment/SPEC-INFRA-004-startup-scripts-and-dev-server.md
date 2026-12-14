# SPEC-INFRA-004: Startup Scripts and Vite Dev Server

## 1. Specification Metadata

- Specification ID: SPEC-INFRA-004
- Feature Name: Startup Scripts and Vite Dev Server
- Domain: INFRA
- Version: 1.0
- Status: Partially Implemented
- Priority: Medium
- Related Specifications: SPEC-INFRA-005, SPEC-DB-005
- Related Tasks: TASK-INFRA-004

## 2. Purpose

Offers one-command local start-up on Linux/macOS and Windows.

## 3. Scope

### In Scope
- `run.sh`, `run.bat`, `frontend/vite.config.ts`, `frontend/scripts/generate-covers.mjs`.

### Out of Scope
- Docker deployment.

## 4. Functional Requirements

- **FR-INFRA-004.1** — `run.sh` shall check for Java 17+ and Node 18+, create `.env` from `.env.example` if absent, start the database through Docker if available (otherwise use the `local` profile when `psql` exists, else the `h2` profile), install frontend dependencies, run `node scripts/generate-covers.mjs` when the cover images are missing, build the backend with `./mvnw -q clean package -DskipTests`, start the JAR and `npm run dev`, wait for `/actuator/health` and print URLs and demo credentials.
- **FR-INFRA-004.2** — `run.bat` shall do the equivalent on Windows, using the `h2` profile when Docker is unavailable.
- **FR-INFRA-004.3** — The Vite dev server shall bind to 127.0.0.1:5173 and proxy `/api` to `VITE_API_BASE_URL` or `http://localhost:8080`.
- **FR-INFRA-004.4** — The Vite build shall output to `dist` without sourcemaps and split `vendor` and `query` chunks.

## 5. Business Rules

- **BR-INFRA-004.1** — Both scripts search for `target/shelfspace-*.jar`, but `pom.xml` uses artifactId `bookworm` and version `1.0.0`, producing `bookworm-1.0.0.jar`; the scripts therefore report "Backend JAR not found" (D-14). `run.sh` also uses `POSTGRES_USER`/`POSTGRES_DB` fallbacks `shelfspace` in its wait loop.
- **BR-INFRA-004.2** — The scripts print the admin demo email `admin@shelfspace.in`, which differs from the seeded `admin@bookworm.in` (D-14).
- **BR-INFRA-004.3** — `run.sh` registers a cleanup trap that stops the db container and kills background processes on exit.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `run.sh` — Bash launcher.
- `run.bat` — Windows launcher.
- `frontend/vite.config.ts` — Dev server, proxy, test and build settings.
- `frontend/scripts/generate-covers.mjs` — Generates SVG covers, portraits and backdrops.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Scripts print demonstration credentials only.

## 13. Acceptance Criteria

GIVEN the repository after a Maven package
WHEN the JAR glob in the scripts is compared to `target/*.jar`
THEN it does not match `shelfspace-*.jar` (documents D-14)

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-INFRA-005

## 16. Traceability

- Specification ID: SPEC-INFRA-004
- Requirement IDs: FR-INFRA-004.1, FR-INFRA-004.2, FR-INFRA-004.3, FR-INFRA-004.4, BR-INFRA-004.1, BR-INFRA-004.2, BR-INFRA-004.3
- Backend source files: `run.sh`; `run.bat`; `frontend/vite.config.ts`; `frontend/scripts/generate-covers.mjs`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. The scripts look for a JAR name that the Maven build does not produce

## 18. Constraints and Limitations

- Not executed during documentation.
