# System Architecture

## Runtime View

```mermaid
graph TD
    Browser[Browser: React SPA] -->|static files| Nginx[Nginx :80 in container, host :5173]
    Browser -->|REST /api/v1| API[Spring Boot :8080]
    Nginx -->|/api/ proxy| API
    API -->|JPA + Flyway| PG[(PostgreSQL 16)]
    API -.->|h2 profile| H2[(H2 in-memory)]
    API --> Gateway[Simulated payment gateway]
```

Specifications: SPEC-INFRA-001 (Compose), SPEC-INFRA-003 (Nginx), SPEC-FOUND-002 (profiles), SPEC-PAY-002 (gateway).

## Backend

A single Maven module (`bookworm` 1.0.0) on Spring Boot 3.3.5 and Java 17, started from `BookwormApplication` (SPEC-FOUND-001). Code is organised by domain under `com.bookworm`:

| Package | Responsibility | Specifications |
|---|---|---|
| `member` | Authentication, users, addresses, refresh tokens, gift points | AUTH, PROFILE |
| `catalog` | Books, categories, authors, publishers, follows, admin controller | CAT, SEARCH, FOLLOW, ADMIN |
| `cart` | Guest and user carts, merge | CART |
| `order` | Checkout quote, pricing, coupons, orders | CHK, CPN, ORDER |
| `payment` | Payment initiation, gateway, refund | PAY |
| `shipping` | Rates, estimates, shipments | SHIP |
| `review` | Reviews and ratings | REV |
| `wishlist` | Wishlists | WISH |
| `recommendation` | Bestsellers, new launches, personalised list | REC |
| `security` | JWT provider, filter, user details | AUTH, SEC |
| `config` | `SecurityConfig`, `H2DataSeeder` | SEC, DB |
| `common` | Auditable base entity, exceptions, global handler | FOUND |

Domain packages follow `controller` / `service` / `repository` / `entity` / `dto` where applicable.

Request path: HTTP request -> `JwtAuthenticationFilter` -> URL authorization (`SecurityConfig`) -> controller -> service (transaction, business rules) -> repository -> database. Errors are translated by `GlobalExceptionHandler` into RFC 7807 problem details (SPEC-FOUND-003).

## Frontend

React 18 + TypeScript + Vite single-page application under `frontend/src`: `api` (Axios client), `components`, `context` (Auth, Cart, Theme), `features` (auth, cart, catalogue, home, order, payment, product, wishlist, writers), `layouts`, `styles`, `types`. Routing uses React Router; server state uses TanStack Query (SPEC-UI-001 to 009).

## Deployment

`docker-compose.yml` defines `db`, `backend`, `frontend` and the `postgres-data` volume. The backend image copies a prebuilt JAR; the frontend image builds with Node and serves `dist` from Nginx (SPEC-INFRA-002). Local development without Docker uses `run.sh` / `run.bat` and the `h2` profile (SPEC-INFRA-004). CI is defined in `.github/workflows/ci.yml` (SPEC-INFRA-006).

## Known Architectural Gaps

D-17 (API base URL vs. proxy), D-14 (launcher JAR name), D-21 (H2 seed differs from migrations). See `IMPLEMENTATION_BASELINE.md`.
