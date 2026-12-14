# ShelfSpace — AI Agent Instructions

> This file is read by AI coding agents (Claude, Cursor, Windsurf, etc.) when
> working in this repository. Follow these instructions in addition to any
> platform-specific rules. The full project constitution is in
> `.specify/CONSTITUTION.md`.

---

## Quick Reference

| Item | Value |
|---|---|
| Project | ShelfSpace (bookworm) |
| Backend | Java 17 + Spring Boot 3.3.5 + PostgreSQL 16 |
| Frontend | React 18 + TypeScript + Vite + Tailwind CSS |
| Spec directory | `.sdd/` |
| Constitution | `.specify/CONSTITUTION.md` |
| Spec template | `.specify/templates/SPECIFICATION.md` |
| Task template | `.specify/templates/TASK.md` |
| Plan template | `.specify/templates/PLAN.md` |

---

## Mandatory Reading Before Any Change

1. `.specify/CONSTITUTION.md` — governing rules for all AI changes.
2. `.sdd/DEVELOPMENT_GUIDELINES.md` — project conventions.
3. `.sdd/PROJECT_CONTEXT.md` — product scope and actors.
4. `.sdd/SYSTEM_ARCHITECTURE.md` — runtime components and modules.
5. The relevant spec in `.sdd/specs/` for the domain you are working in.

---

## Non-Negotiable Safety Rules

1. **Never modify existing source files** unless the task explicitly requires it.
2. **Never hardcode credentials, API keys, or secrets** — use environment
   variables.
3. **Never break backward compatibility** on existing REST endpoints or database
   columns.
4. **Never lower the JaCoCo coverage below 80%** — new code must be tested.
5. **Never introduce dependencies** (Maven or npm) without explicit instruction.
6. **Never run destructive commands** — no `DROP TABLE`, `DELETE FROM`, database
   resets, or `git reset --hard`.
7. **Never expose stack traces** in API responses — log server-side only.
8. **Never bind services to `0.0.0.0`** — use `127.0.0.1` or `localhost`.

---

## Working with Specifications

### Reading a Spec
- Specs live in `.sdd/specs/<NN>-<domain>/SPEC-<DOMAIN>-<NNN>-<slug>.md` or in
  `.sdd/` sub-folders next to the code they describe.
- Cross-reference the full index in `.sdd/README.md`.
- Use `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]`, or
  `[NOT IMPLEMENTED]` when status is uncertain — never guess.

### Creating a New Spec
1. Copy `.specify/templates/SPECIFICATION.md`.
2. Choose the next available NNN for the domain.
3. Place it next to the code it describes (in the nearest `.sdd/` folder) or in
   `.sdd/specs/<NN>-<domain>/` for cross-cutting concerns.
4. Add a row to `.sdd/README.md` and `.sdd/specs/README.md`.
5. Create a corresponding task file from `.specify/templates/TASK.md`.

### Creating a New Plan
1. Copy `.specify/templates/PLAN.md`.
2. Place it in `.specify/plans/` or next to the relevant spec.

---

## Workflow for Implementing a Feature

```
1. Find or create the spec  →  SPEC-<DOMAIN>-<NNN>
2. Find or create the task  →  TASK-<DOMAIN>-<NNN>
3. Confirm you understand the acceptance criteria
4. Make the minimal code change that satisfies the ACs
5. Write / update tests
6. Update traceability matrices in .sdd/traceability/
7. Mark the spec implementation status as Implemented
8. Mark the task checklist as Done
```

---

## Domain Map

| Domain Code | Package | Description |
|---|---|---|
| AUTH | `com.bookworm.member` | Registration, login, JWT, refresh tokens |
| PROFILE | `com.bookworm.member` | Addresses, profile management |
| CAT | `com.bookworm.catalog` | Books, categories, authors, publishers |
| SEARCH | `com.bookworm.catalog` | Keyword search, filters, sorting, pagination |
| CART | `com.bookworm.cart` | Guest and authenticated carts, merge |
| CHK | `com.bookworm.order` | Checkout quote, pricing, tax, delivery |
| CPN | `com.bookworm.order` | Coupons, gift points |
| ORDER | `com.bookworm.order` | Order placement, history, cancellation |
| PAY | `com.bookworm.payment` | Payment initiation, gateway, refund |
| SHIP | `com.bookworm.shipping` | Shipping estimates, tracking |
| REV | `com.bookworm.review` | Book reviews and ratings |
| WISH | `com.bookworm.wishlist` | Wishlist management |
| FOLLOW | `com.bookworm.catalog` | Author following |
| REC | `com.bookworm.recommendation` | Bestsellers, new launches, personalised |
| ADMIN | `com.bookworm.catalog` | Admin book management, order listing |
| SEC | `com.bookworm.security` / `config` | Security config, JWT filter |
| DB | migrations + common | Schema, migrations, audit |
| INFRA | docker + CI | Compose, Dockerfiles, CI pipeline |
| TEST | test sources | Test coverage and quality |
| UI | `frontend/src` | React components, pages, routing |
| FOUND | root + common | Module structure, error handling |

---

## Common Commands

```bash
# Backend — run tests
cd backend && ./mvnw test

# Backend — full verify (includes JaCoCo gate)
cd backend && ./mvnw clean verify

# Frontend — install and test
cd frontend && npm ci && npm run test

# Frontend — typecheck
cd frontend && npm run typecheck

# Frontend — lint
cd frontend && npm run lint

# Full local stack
./run.sh          # Linux / macOS
run.bat           # Windows
```

---

## Error Handling Reference

| Exception | HTTP Status | When to Throw |
|---|---|---|
| `ResourceNotFoundException` | 404 | Entity not found |
| `ConflictException` | 409 | Duplicate / state conflict |
| `BusinessRuleException` | 422 | Business rule violation |

`GlobalExceptionHandler` converts these to RFC 7807 problem details automatically.

---

## Security Quick-Check

Before submitting any change, confirm:

- [ ] No hardcoded secrets
- [ ] All new endpoints have appropriate `SecurityConfig` rules
- [ ] Ownership checked in service layer for user-owned resources
- [ ] Parameterised queries used (no string concatenation in JPQL/SQL)
- [ ] Input validated server-side
- [ ] No stack traces in API responses
- [ ] All existing tests still pass
