# SPEC-SEC-004: Role-Based Access and Method Security

## 1. Specification Metadata

- Specification ID: SPEC-SEC-004
- Feature Name: Role-Based Access and Method Security
- Domain: SEC
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-SEC-001, SPEC-ADMIN-001, SPEC-AUTH-003
- Related Tasks: TASK-SEC-004

## 2. Purpose

Restricts administrative operations to users holding the ADMIN role.

## 3. Scope

### In Scope
- `@EnableMethodSecurity`, `@PreAuthorize("hasRole('ADMIN')")` on `AdminController`, URL rule for `/admin/**`.
- Role claim and authority mapping.

### Out of Scope
- Admin features (SPEC-ADMIN-*).

## 4. Functional Requirements

- **FR-SEC-004.1** — The JWT shall carry the user role in the `role` claim.
- **FR-SEC-004.2** — `JwtAuthenticationFilter` / `BookwormUserDetailsService` shall grant the authority `ROLE_<role>` and mark the account disabled when `is_active` is false.
- **FR-SEC-004.3** — `AdminController` shall be annotated `@PreAuthorize("hasRole('ADMIN')")` and the URL rule shall require `hasRole("ADMIN")` for `/api/v1/admin/**`.
- **FR-SEC-004.4** — Registration shall always assign the CUSTOMER role (SPEC-AUTH-001).

## 5. Business Rules

- **BR-SEC-004.1** — Roles allowed by the schema are GUEST, CUSTOMER and ADMIN; only CUSTOMER and ADMIN are used by code and seeds.
- **BR-SEC-004.2** — No endpoint outside `/admin` checks roles, so refund and other sensitive operations are available to any authenticated user (SPEC-PAY-004).

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

`users.role` CHECK (GUEST, CUSTOMER, ADMIN); `users.is_active`.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — `@EnableMethodSecurity` and URL rule.
- `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java` — Class-level `@PreAuthorize`.
- `backend/src/main/java/com/bookworm/security/BookwormUserDetailsService.java` — Authorities and enabled flag.
- `backend/src/main/java/com/bookworm/security/JwtAuthenticationFilter.java` — Builds the authentication.
- `backend/src/main/java/com/bookworm/security/JwtTokenProvider.java` — Writes the `role` claim.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Defence in depth: URL rule and method annotation.

## 13. Acceptance Criteria

GIVEN a CUSTOMER token
WHEN any `/api/v1/admin/**` endpoint is called
THEN HTTP 403 is returned

GIVEN an ADMIN token
WHEN the same endpoint is called
THEN the request is processed

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-003

## 16. Traceability

- Specification ID: SPEC-SEC-004
- Requirement IDs: FR-SEC-004.1, FR-SEC-004.2, FR-SEC-004.3, FR-SEC-004.4, BR-SEC-004.1, BR-SEC-004.2
- Backend source files: `backend/src/main/java/com/bookworm/config/SecurityConfig.java`; `backend/src/main/java/com/bookworm/catalog/controller/AdminController.java`; `backend/src/main/java/com/bookworm/security/BookwormUserDetailsService.java`; `backend/src/main/java/com/bookworm/security/JwtAuthenticationFilter.java`; `backend/src/main/java/com/bookworm/security/JwtTokenProvider.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: `User` → `users (role, is_active)` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The admin demo account email differs between documentation and seed data (D-14).
