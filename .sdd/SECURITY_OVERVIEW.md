# Security Overview

Summary of the implemented security model. Per-area detail is in SPEC-SEC-001 to 004 and SPEC-AUTH-001 to 008. This document describes behaviour found in source; it is not a security assessment.

## Authentication

| Mechanism | Detail | Specification |
|---|---|---|
| Registration | Always creates a CUSTOMER; password 8-72 characters | AUTH-001 |
| Password storage | `BCryptPasswordEncoder(12)` | AUTH-007 |
| Access token | JWT, subject = email, `role` claim, default 15 minutes, HMAC key from `JWT_SECRET` | AUTH-003 |
| Refresh token | 32 random bytes, SHA-256 hash stored, single-use rotation, default 7 days | AUTH-004 |
| Filter | `JwtAuthenticationFilter` runs before `UsernamePasswordAuthenticationFilter`; invalid or missing tokens continue unauthenticated | AUTH-003 |
| Client storage | Tokens are kept in browser `localStorage` | AUTH-008, SEC-002 |

## Authorization

- Default-deny: any request not matched by a public rule needs authentication.
- Public: `GET` on books, categories, publishers, authors, recommendations, `shipping/estimate`, `coupons/validate`; everything under `auth/**` and `cart/**`; Swagger and actuator `health`/`info`.
- `/api/v1/admin/**` requires `ROLE_ADMIN`, enforced by URL rule and by `@PreAuthorize` on `AdminController`.
- Ownership is checked in services for carts, orders, addresses and payment initiation. It is not checked for payment lookup, refund or shipment tracking (D-12).
- Any authenticated user may call the refund endpoint (SPEC-PAY-004, SPEC-SEC-004).

## Transport and Browser Policy

- Stateless sessions; CSRF disabled.
- CORS limited to `bookworm.cors.allowed-origins` (default `http://localhost:5173`), credentials allowed.
- No TLS termination, CSP or HSTS is configured in the repository `[NOT VERIFIED IN SOURCE CODE]`.

## Secrets

- `JWT_SECRET` has no default in `application.yml`; the application cannot start in the default or docker profile without it.
- Development literals (database credentials, JWT secret for `h2`/`local`, Compose defaults) are tracked in the repository for local use. Deployments must supply their own values (SPEC-INFRA-005).
- `.env` is listed in `.gitignore`.

## Error Disclosure

Unhandled exceptions return a generic 500 message; `server.error.include-message` and `include-binding-errors` are `never` (SPEC-FOUND-003).

## Containers

The backend image runs as uid 1001 and uses Red Hat registry base images; the frontend image does not set an explicit non-root user (SPEC-INFRA-002).

## Known Gaps (recorded, not corrected)

| Gap | Reference |
|---|---|
| Missing ownership checks on payment lookup/refund and shipment tracking | D-12, SEC-003 |
| `revokeAllForUser` is declared but never called; logout revokes only the presented refresh token, so there is no revoke-all-sessions path | AUTH-004, AUTH-005 |
| Anonymous calls to `/authors/followed` and `/cart/merge` fail in the controller rather than at the URL rule | D-07 |
| No rate limiting, lockout or CI security scanning found | SEC-001, TEST-003 |
| No automated security tests | TEST-004 |
