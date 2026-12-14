# Implementation Baseline

This document records the state of the repository that the specifications in `.sdd/` describe, and defines the discrepancy identifiers (`D-xx`) referenced from specifications. The specifications document existing behaviour only. No application code was changed to produce them.

## 1. Technology Baseline

| Area | Value | Source |
|---|---|---|
| Backend framework | Spring Boot 3.3.5, Java 17 | `backend/pom.xml` |
| Maven coordinates | artifactId `bookworm`, version `1.0.0` | `backend/pom.xml` |
| Java base package | `com.bookworm` | `backend/src/main/java` |
| Database | PostgreSQL 16 (Compose), H2 in PostgreSQL mode (`h2` profile) | `docker-compose.yml`, `application-h2.yml` |
| Migrations | Flyway V1 schema, V2 reference data, V3 seed data | `backend/src/main/resources/db/migration` |
| Frontend | React 18, TypeScript 5, Vite 5, React Router 6, TanStack Query 5, Axios, Tailwind CSS 3 | `frontend/package.json` |
| Frontend tests | Vitest 2 | `frontend/package.json` |
| API docs | springdoc OpenAPI, `api-spec/openapi.yaml` | `pom.xml`, `api-spec/` |
| CI | GitHub Actions | `.github/workflows/ci.yml` |

## 2. Naming

The product name is ShelfSpace; the code name is `bookworm` (package, artifact, error URIs, JWT/CORS property prefix). Both appear in the repository.

## 3. Status Vocabulary

- **Implemented** - behaviour found in source and consistent with the specification.
- **Partially Implemented** - behaviour exists but a part is missing, mismatched or unreachable from the frontend.
- **Not Implemented** - described by project documentation or UI but absent from source.
- Markers inside specifications: `[NOT VERIFIED IN SOURCE CODE]`, `[PARTIALLY IMPLEMENTED]`, `[NOT IMPLEMENTED]`.

## 4. Not Performed

Tests, builds, Docker Compose, CI and runtime behaviour were not executed. Statements about runtime outcomes are marked accordingly.

## 5. Discrepancy Register

Each entry was observed by reading source and is cited by the listed specifications. Numbers not listed are unused.

| ID | Discrepancy | Cited in |
|---|---|---|
| D-01 | Frontend requests `/shipping/tracking/{orderNumber}`; backend maps `GET /api/v1/shipments/{orderNumber}`. | SPEC-SHIP-002, SPEC-UI-007 |
| D-02 | Frontend recommendation URLs and parameter names (`limit`, personalised path) differ from the backend (`/for-me`, `size`). | SPEC-REC-004, SPEC-UI-007 |
| D-03 | `catalogApi.getReviews` is typed as an array; backend returns a page object with `content`. | SPEC-REV-001, SPEC-UI-005, SPEC-UI-007 |
| D-04 | Frontend sort value `RATING` ("Highest Rated") is not a backend key; default `copiesSold` ordering applies. | SPEC-SEARCH-003, SPEC-UI-007 |
| D-05 | Frontend does not send `availableGiftPoints` to the quote endpoint, so UI quotes never show a gift discount. | SPEC-CHK-001, SPEC-CPN-005 |
| D-06 | `POST /api/v1/coupons/validate` is not in the public rule (only GET is), so it requires authentication. | SPEC-SEC-001, SPEC-CPN-001 |
| D-07 | `/authors/**` and `/cart/**` are public, so `GET /authors/followed` and `POST /cart/merge` pass the URL rule; anonymous calls fail inside the controller. | SPEC-SEC-001, SPEC-FOLLOW-003, SPEC-CART-006 |
| D-08 | No code creates, updates or deletes coupons. | SPEC-ADMIN-005 |
| D-09 | No code sets order status CONFIRMED, SHIPPED, DELIVERED or RETURNED, and no shipment is created by code. | SPEC-ORDER-007, SPEC-SHIP-002 |
| D-11 | Order cancellation does not refund the payment. | SPEC-ORDER-004 |
| D-12 | Payment lookup, refund and shipment tracking do not compare the caller with the owner. | SPEC-SEC-003, SPEC-SHIP-002, SPEC-PAY-004 |
| D-13 | Order numbers use an in-memory counter that resets on restart. | SPEC-ORDER-001 |
| D-14 | `run.sh`/`run.bat` look for `shelfspace-*.jar` (Maven builds `bookworm-1.0.0.jar`); documentation and scripts show admin email `admin@shelfspace.in` while V3 seeds `admin@bookworm.in`. | SPEC-INFRA-004, SPEC-DB-004, SPEC-SEC-004, SPEC-FOUND-001 |
| D-15 | `CartPage` redirects with `?redirect=`; `LoginPage` reads router state `from`. | SPEC-UI-002, SPEC-AUTH-008, SPEC-CHK-005 |
| D-16 | The frontend does not call the reorder endpoint. | SPEC-ORDER-005 |
| D-17 | Default `VITE_API_BASE_URL=http://localhost:8080` has no `/api/v1` path, and an absolute URL lets the browser bypass the Nginx proxy. | SPEC-INFRA-001, SPEC-INFRA-003, SPEC-UI-007 |
| D-18 | No ESLint configuration file was found although lint is run in CI. | SPEC-INFRA-006, SPEC-TEST-003, SPEC-UI-006 |
| D-19 | No frontend route, page or API function for profile, addresses or administration. | SPEC-UI-001, SPEC-ADMIN-001, SPEC-ADMIN-006 |
| D-20 | Only three backend tests and six frontend tests exist; `npm run e2e` has no Playwright configuration; the 80% coverage gate is not expected to pass. | SPEC-TEST-002, SPEC-TEST-003, SPEC-UI-006 |
| D-21 | Data created by the H2 seeder differs from V2/V3 (coupons, shipping rates, users). | SPEC-DB-005, SPEC-SHIP-001 |
| D-22 | Recommendation Javadoc claims exclusion of out-of-stock and in-cart books; code excludes only already-ordered books. | SPEC-REC-001 |
| D-25 | Theme storage key is `bw-theme` in `index.html` and `bw_theme` in the context. | SPEC-UI-008 |

## 6. Cross-Cutting Limitations

- No rate limiting, account lockout, email verification or password reset is implemented `[NOT VERIFIED IN SOURCE CODE beyond the searched sources]`.
- `RefreshTokenRepository.revokeAllForUser` is declared but not called by `AuthService`.
- Payments are simulated by an in-process gateway; no external provider is called.
- The order sequence and demo credentials noted above are development conveniences.
