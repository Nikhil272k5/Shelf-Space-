# Non-Functional Requirements

Non-functional characteristics observed in the existing ShelfSpace implementation. Each item names the specification that owns the detail. Items not confirmed in source are flagged `[NOT VERIFIED IN SOURCE CODE]`. No measurement (performance, coverage, CI result) was executed while producing this document.

## 1. Security

| ID | Requirement (as implemented) | Specification |
|---|---|---|
| NFR-SEC-01 | API is stateless; sessions are not created (`STATELESS`); CSRF protection is disabled because authentication uses bearer tokens. | SPEC-SEC-002 |
| NFR-SEC-02 | Passwords are hashed with `BCryptPasswordEncoder(12)`; plain text is never stored. | SPEC-AUTH-007 |
| NFR-SEC-03 | Access tokens are JWTs (HMAC, `role` claim) with a default lifetime of 15 minutes. | SPEC-AUTH-003 |
| NFR-SEC-04 | Refresh tokens are 32 random bytes, stored only as SHA-256 hashes, single-use, default lifetime 7 days. | SPEC-AUTH-004 |
| NFR-SEC-05 | Default-deny URL authorization with explicit public routes; `/api/v1/admin/**` requires ADMIN. | SPEC-SEC-001, SPEC-SEC-004 |
| NFR-SEC-06 | CORS restricted to configured origins (`bookworm.cors.allowed-origins`). | SPEC-SEC-002 |
| NFR-SEC-07 | Secrets are read from environment variables; the base configuration has no default for `JWT_SECRET`. Development literals exist in tracked profile files and `docker-compose.yml`. | SPEC-INFRA-005 |
| NFR-SEC-08 | Ownership is enforced for carts, orders, addresses and payment initiation; not for payment lookup, refund or shipment tracking (D-12). | SPEC-SEC-003 |
| NFR-SEC-09 | No security response headers (CSP, HSTS) and no TLS termination are configured in the repository `[NOT VERIFIED IN SOURCE CODE]`. | SPEC-SEC-002, SPEC-INFRA-003 |
| NFR-SEC-10 | The backend container runs as non-root user (uid 1001). | SPEC-INFRA-002 |

## 2. Reliability and Error Handling

| ID | Requirement (as implemented) | Specification |
|---|---|---|
| NFR-REL-01 | All errors are returned as RFC 7807 style problem details with stable `type` URIs. | SPEC-FOUND-003 |
| NFR-REL-02 | Unhandled exceptions return a generic 500 message; internal details are not exposed. `server.error.include-message` is `never`. | SPEC-FOUND-003 |
| NFR-REL-03 | Order placement and payment initiation are idempotent through `Idempotency-Key` replay. | SPEC-ORDER-006, SPEC-PAY-003 |
| NFR-REL-04 | Order numbers come from an in-memory counter and reset on restart (D-13). | SPEC-ORDER-001 |
| NFR-REL-05 | Containers define health checks against `/actuator/health` (backend) and `pg_isready` (database). | SPEC-INFRA-001 |

## 3. Performance and Scalability

| ID | Requirement (as implemented) | Specification |
|---|---|---|
| NFR-PERF-01 | Hikari connection pool maximum size is 10. | SPEC-FOUND-002 |
| NFR-PERF-02 | Catalogue listings are paginated. | SPEC-SEARCH-004 |
| NFR-PERF-03 | `open-in-view` is disabled. | SPEC-FOUND-002 |
| NFR-PERF-04 | Nginx serves the built frontend with gzip enabled; the Vite build splits `vendor` and `query` chunks. | SPEC-INFRA-003, SPEC-INFRA-004 |
| NFR-PERF-05 | No load, latency or throughput target is defined or measured `[NOT VERIFIED IN SOURCE CODE]`. | — |

## 4. Data Integrity and Persistence

| ID | Requirement (as implemented) | Specification |
|---|---|---|
| NFR-DATA-01 | Schema is managed by Flyway migrations V1 (schema), V2 (reference data) and V3 (seed data); Hibernate runs with `ddl-auto: validate`. | SPEC-DB-001, SPEC-FOUND-002 |
| NFR-DATA-02 | Monetary values use fixed-scale decimals (2 places, HALF_UP). | SPEC-CHK-002 |
| NFR-DATA-03 | Database CHECK constraints protect enumerations and non-negative balances (for example `users.gift_points >= 0`). | SPEC-CPN-005, SPEC-DB-001 |
| NFR-DATA-04 | The `h2` profile builds the schema from entities with `create-drop` and Flyway disabled; its seed data differs from V2/V3 (D-21). | SPEC-DB-005 |

## 5. Maintainability and Quality

| ID | Requirement (as implemented) | Specification |
|---|---|---|
| NFR-MNT-01 | Backend is a modular monolith by feature package under `com.bookworm`. | SPEC-FOUND-001 |
| NFR-MNT-02 | OpenAPI document is generated at `/v3/api-docs`, Swagger UI at `/swagger-ui.html`. | SPEC-FOUND-004 |
| NFR-MNT-03 | JaCoCo enforces 80% line coverage at `verify`; only three backend tests exist, so the gate is not expected to pass (not measured). | SPEC-TEST-001, SPEC-TEST-003 |
| NFR-MNT-04 | Frontend CI runs typecheck, lint (`--max-warnings 0`) and Vitest; no ESLint configuration file was found (D-18). | SPEC-INFRA-006, SPEC-TEST-003 |
| NFR-MNT-05 | CI has no SAST, dependency-scanning or container-scanning step. | SPEC-TEST-003 |

## 6. Usability and Accessibility

| ID | Requirement (as implemented) | Specification |
|---|---|---|
| NFR-UX-01 | Light and dark themes with persisted preference (key mismatch D-25). | SPEC-UI-008 |
| NFR-UX-02 | `StarRating` exposes an accessible label ("Rating: N out of 5"). | SPEC-TEST-002 |
| NFR-UX-03 | Single-page application routing with a not-found page. | SPEC-UI-001 |

## 7. Portability and Deployment

| ID | Requirement (as implemented) | Specification |
|---|---|---|
| NFR-DEP-01 | Whole stack runs with `docker compose up` (PostgreSQL 16, Spring Boot on Java 17, Nginx). | SPEC-INFRA-001 |
| NFR-DEP-02 | Local development works without Docker through the `h2` profile. | SPEC-INFRA-004, SPEC-DB-005 |
| NFR-DEP-03 | Launcher scripts look for `shelfspace-*.jar` while Maven produces `bookworm-1.0.0.jar` (D-14). | SPEC-INFRA-004 |
