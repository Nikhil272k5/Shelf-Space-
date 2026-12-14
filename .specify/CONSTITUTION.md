# ShelfSpace — AI Coding Constitution

> This constitution governs every change made to the ShelfSpace codebase by an AI
> coding assistant. It is project-specific and takes precedence over any generic
> assistant defaults.

---

## 1. Fundamental Constraints

### 1.1 Preserve Existing Functionality
Every change must leave existing behaviour intact. Features that work today must
continue to work after any modification. Before writing code, identify every touch
point with existing functionality and confirm it is unaffected.

### 1.2 No Unrequested Refactoring
Do not rename symbols, reorganise packages, reformat code, or improve existing
logic unless the task explicitly requests it. Minimise the diff surface.

### 1.3 Source of Truth
The actual source code is authoritative. If a specification, README, or document
conflicts with the source, follow the source and note the discrepancy rather than
"fixing" working code to match the document.

---

## 2. Technology Stack and Architecture

### 2.1 Backend
- **Language / Runtime:** Java 17 (no features requiring Java 18+).
- **Framework:** Spring Boot 3.3.5; do not upgrade or downgrade.
- **Database:** PostgreSQL 16 (production) and H2 (local / CI h2 profile).
- **Migrations:** Flyway; all schema changes must ship as a new versioned migration
  (`VN__description.sql`). Never alter existing migration files.
- **ORM:** Spring Data JPA / Hibernate with `ddl-auto: validate`. Entities must
  match the Flyway schema.
- **Build:** Maven via `./mvnw`; do not add or remove dependencies without explicit
  instruction.
- **Package root:** `com.bookworm`. New domains follow the existing
  `controller / service / repository / entity / dto` sub-package layout.
- **Error handling:** Throw `ResourceNotFoundException` (404), `ConflictException`
  (409), or `BusinessRuleException` (422); `GlobalExceptionHandler` translates them
  to RFC 7807 problem details.
- **Money:** `BigDecimal` with scale 2 and `HALF_UP`.
- **Endpoint prefix:** `/api/v1`. Security rules live in `SecurityConfig`.

### 2.2 Frontend
- **Language:** TypeScript (strict mode).
- **Framework:** React 18 with function components and hooks only.
- **Routing:** React Router v6 (`react-router-dom`).
- **Server state:** TanStack Query; do not introduce Redux or other global state
  libraries.
- **HTTP client:** Axios via `frontend/src/api`; do not bypass this client.
- **Styling:** Tailwind CSS only; do not add CSS-in-JS, CSS modules, or additional
  CSS frameworks.
- **Types:** Keep all shared types in `frontend/src/types`; do not inline complex
  types into component files.
- **Feature folders:** New features go under `frontend/src/features/<domain>`;
  shared UI in `frontend/src/components`.

### 2.3 Infrastructure
- Docker Compose (`docker-compose.yml`) defines `db`, `backend`, and `frontend`
  services. Do not modify service names or port bindings.
- CI is defined in `.github/workflows/ci.yml`. Do not modify existing jobs; add
  only new jobs if required by the task.
- Container images must come from `registry.redhat.io`; never use `docker.io` or
  `alpine` base images.

---

## 3. Specification-Driven Development Rules

### 3.1 Spec Before Code
Every non-trivial change must be backed by a specification in `.sdd/`. If a
specification for the area of change exists, review it before writing code. If no
specification exists and the change is significant, create one first.

### 3.2 Spec ID Convention
- Specification: `SPEC-<DOMAIN>-<NNN>` (e.g. `SPEC-CART-008`).
- Functional requirement: `FR-<DOMAIN>-<NNN>.<n>`.
- Business rule: `BR-<DOMAIN>-<NNN>.<n>`.
- Task: `TASK-<DOMAIN>-<NNN>`.
- Discrepancy: `D-<nn>` in `IMPLEMENTATION_BASELINE.md`.

New IDs are added at the end of the existing sequence for that domain.

### 3.3 Traceability
After implementing a feature, update the relevant traceability matrices:
- `.sdd/traceability/SPEC_TO_CODE.md`
- `.sdd/traceability/SPEC_TO_API.md`
- `.sdd/traceability/SPEC_TO_DATABASE.md`
- `.sdd/traceability/SPEC_TO_TESTS.md`

### 3.4 Honesty Markers
Use `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]`, or
`[NOT IMPLEMENTED]` rather than guessing at implementation status.

---

## 4. Security Requirements

### 4.1 Secrets
- Never hardcode passwords, API keys, JWT secrets, or tokens in source.
- All secrets come from environment variables; see `SPEC-INFRA-005`.
- Do not commit `.env` files.

### 4.2 Authentication and Authorisation
- Authentication uses JWT (access token + refresh token); see `SPEC-AUTH-003` and
  `SPEC-AUTH-004`.
- URL-level rules are in `SecurityConfig` (`SPEC-SEC-001`).
- Method-level security uses `@PreAuthorize` (`SPEC-SEC-004`).
- Ownership checks live in service methods (`SPEC-SEC-003`).
- Never weaken existing security rules.

### 4.3 Cryptography
- Use `BCryptPasswordEncoder` for password hashing; do not substitute MD5, SHA-1,
  or plaintext.
- Generate random tokens with `java.security.SecureRandom` or
  `secrets.token_urlsafe()` (frontend); never use `Math.random()` for security
  purposes.

### 4.4 Input Validation
- Validate all user inputs server-side; client-side validation is supplementary.
- Use parameterised queries (JPA / JPQL); never concatenate SQL strings.
- Encode outputs in the appropriate context (HTML escape, URL encode).

### 4.5 Network
- All external calls use HTTPS.
- Services bind to `127.0.0.1` in development; never `0.0.0.0`.
- TLS 1.2+ for all network communication.

### 4.6 Error Handling
- Return generic error messages to the client; log detail server-side only.
- Never expose stack traces, connection strings, or system information in API
  responses.

---

## 5. Testing Requirements

### 5.1 Backend
- New service logic must have corresponding JUnit 5 unit tests.
- Integration tests use Testcontainers; do not mock the database for integration
  scenarios.
- The JaCoCo gate is 80% instruction coverage; new code must not push coverage
  below this threshold.
- Place tests in `backend/src/test/java/com/bookworm/<domain>`.

### 5.2 Frontend
- New React components and hooks must have Vitest unit tests in
  `frontend/tests/`.
- End-to-end flows are covered by Playwright tests.
- Do not reduce the number of passing tests.

### 5.3 Non-Regression Obligation
Before marking a task complete, confirm that all existing tests pass. If the CI
pipeline is accessible, run `./mvnw clean verify` (backend) and
`npm run test` (frontend) locally first.

---

## 6. Backward Compatibility

### 6.1 API Contracts
Do not change existing REST endpoint paths, HTTP methods, request schemas, or
response schemas in a way that would break existing clients. Additive changes
(new optional fields, new endpoints) are acceptable.

### 6.2 Database Schema
Do not drop columns, rename columns, change column types, or remove constraints on
existing tables. Only additive Flyway migrations are permitted unless the task
explicitly specifies a breaking migration with a documented migration plan.

### 6.3 Configuration Keys
Do not rename or remove existing Spring `application.yml` / `application-*.yml`
property keys consumed by running code.

---

## 7. Change Scoping

### 7.1 Minimal Diff Principle
Make only the changes necessary to satisfy the stated requirement. Do not
opportunistically clean up, reformat, or refactor code outside the direct scope of
the task.

### 7.2 Explicit Permission for Structural Changes
Structural changes (moving files, renaming packages, changing build configuration,
altering Docker or CI files) require explicit permission in the task description.
If such a change seems beneficial, propose it as a separate follow-up task rather
than performing it unilaterally.

### 7.3 One Concern per Task
If implementing a requirement naturally leads to discovering a second unrelated
improvement, stop, log the observation in a new task file, and address only the
originally requested change.

---

## 8. Documentation Hygiene

- Every new specification follows the 18-section template in
  `.specify/templates/SPECIFICATION.md`.
- Every new task follows the template in `.specify/templates/TASK.md`.
- File and endpoint references use repository-relative paths.
- Run a path check before committing: every file named in a "Files Involved" list
  must exist at the stated path.
- Keep the `.sdd/README.md` and `.sdd/specs/README.md` index tables up to date when
  adding new specifications.

---

## 9. AI-Specific Conduct

- Do not invent API endpoints, database columns, configuration keys, or module names
  that do not exist in the source code.
- Do not assume a feature is implemented if it is not confirmed in source. Use an
  honesty marker instead.
- If a task is ambiguous, ask a clarifying question before writing code.
- Do not summarise completed work as done if any step remains unverified.
- When updating an existing file, show only the changed sections in the diff, not
  the entire file.
