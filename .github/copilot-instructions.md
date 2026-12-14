# GitHub Copilot Instructions — ShelfSpace

> These instructions are read automatically by GitHub Copilot when working in this
> repository. They supplement the project constitution in
> `.specify/CONSTITUTION.md` and must be followed at all times.

---

## Project Overview

ShelfSpace is a fullstack e-bookstore (internal code name: **bookworm**).

| Layer | Technology |
|---|---|
| Backend | Java 17, Spring Boot 3.3.5, PostgreSQL 16, Flyway, Maven |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, TanStack Query |
| Tests | JUnit 5, Testcontainers (backend); Vitest, Playwright (frontend) |
| Infrastructure | Docker Compose, GitHub Actions |

---

## Absolute Rules

1. **Do not modify existing source code** unless the task explicitly asks for it.
2. **Preserve all existing functionality.** Every feature that works today must
   continue working after any change you make.
3. **Never hardcode secrets.** Use environment variables exclusively.
4. **Never expose stack traces or system internals** in API responses.
5. **Follow the existing code style** — do not reformat or reorganise unrelated
   code.

---

## Specification-Driven Development

- All significant changes must be backed by a spec in `.sdd/`.
- Spec IDs: `SPEC-<DOMAIN>-<NNN>`. Task IDs: `TASK-<DOMAIN>-<NNN>`.
- Before suggesting code, check whether a relevant spec already exists.
- After implementing a feature, update the traceability matrices in
  `.sdd/traceability/`.

---

## Backend Conventions

- Package by domain under `com.bookworm` with `controller / service / repository /
  entity / dto` sub-packages.
- Throw `ResourceNotFoundException` (404), `ConflictException` (409), or
  `BusinessRuleException` (422); `GlobalExceptionHandler` handles translation.
- Endpoint paths: `/api/v1/...`. Security rules in `SecurityConfig`.
- Use `BigDecimal` with scale 2 and `HALF_UP` for all monetary values.
- Schema changes require a new Flyway migration (`VN__description.sql`).
- Never edit existing migration files.

---

## Frontend Conventions

- Feature folders: `frontend/src/features/<domain>/`.
- Shared UI: `frontend/src/components/`.
- API calls via the Axios client in `frontend/src/api/`.
- Server state via TanStack Query only — no Redux.
- Tailwind CSS only — no CSS-in-JS.
- Keep shared types in `frontend/src/types/`.

---

## Security Requirements

- Authentication: JWT Bearer tokens (access + refresh). See `SPEC-AUTH-003`,
  `SPEC-AUTH-004`.
- Password hashing: `BCryptPasswordEncoder` only.
- Never use `Math.random()` for security-sensitive operations.
- Parameterised queries only — never concatenate SQL strings.
- Container images from `registry.redhat.io` only.
- Services bind to `127.0.0.1`, never `0.0.0.0`.

---

## Testing

- New backend logic requires JUnit 5 unit tests and, for integration scenarios,
  Testcontainers-based integration tests.
- JaCoCo gate: 80% instruction coverage. New code must not drop below this.
- New frontend components require Vitest tests in `frontend/tests/`.
- All existing tests must continue to pass.

---

## When in Doubt

- Read `.specify/CONSTITUTION.md` for the full governing rules.
- Read `.sdd/DEVELOPMENT_GUIDELINES.md` for coding conventions.
- Read the relevant spec in `.sdd/specs/` before changing an existing feature.
- Ask a clarifying question rather than guessing at intent.
