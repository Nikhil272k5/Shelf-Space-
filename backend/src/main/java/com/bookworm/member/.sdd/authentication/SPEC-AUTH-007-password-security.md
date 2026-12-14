# SPEC-AUTH-007: Password Security

## 1. Specification Metadata

- Specification ID: SPEC-AUTH-007
- Feature Name: Password Security
- Domain: AUTH
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-AUTH-001, SPEC-AUTH-002
- Related Tasks: TASK-AUTH-007

## 2. Purpose

Defines how passwords are protected at rest and checked at login.

## 3. Scope

### In Scope
- BCrypt hashing with strength 12.
- Length validation of passwords at registration.

### Out of Scope
- Password reset or change (not implemented).

## 4. Functional Requirements

- **FR-AUTH-007.1** — The system shall hash passwords with `BCryptPasswordEncoder(12)` before persistence.
- **FR-AUTH-007.2** — The system shall verify passwords through Spring Security's `AuthenticationManager` using the same encoder.
- **FR-AUTH-007.3** — The system shall limit registration passwords to 8-72 characters (BCrypt input limit).
- **FR-AUTH-007.4** — The system shall store hashes in `users.password_hash` VARCHAR(72).

## 5. Business Rules

- **BR-AUTH-007.1** — Plain-text passwords are never stored.

## 6. User Workflow

1. Registration submits a password.
2. `AuthService.register` encodes it using the `PasswordEncoder` bean.
3. Login compares the submitted password with the stored hash via the authentication manager.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Column `users.password_hash`.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/config/SecurityConfig.java` — Declares `BCryptPasswordEncoder(12)`.
- `backend/src/main/java/com/bookworm/member/service/AuthService.java` — Encodes the password at registration.
- `backend/src/main/java/com/bookworm/member/dto/RegisterRequest.java` — `@Size(min = 8, max = 72)`.
- `backend/src/main/java/com/bookworm/member/entity/User.java` — `passwordHash` field.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

BCrypt strength 12 with per-hash salt (library behaviour). No complexity rules beyond length.

## 13. Acceptance Criteria

GIVEN a newly registered user
WHEN the `users` row is inspected
THEN password_hash holds a BCrypt hash and not the submitted password

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-001
- SPEC-AUTH-002

## 16. Traceability

- Specification ID: SPEC-AUTH-007
- Requirement IDs: FR-AUTH-007.1, FR-AUTH-007.2, FR-AUTH-007.3, FR-AUTH-007.4, BR-AUTH-007.1
- Backend source files: `backend/src/main/java/com/bookworm/config/SecurityConfig.java`; `backend/src/main/java/com/bookworm/member/service/AuthService.java`; `backend/src/main/java/com/bookworm/member/dto/RegisterRequest.java`; `backend/src/main/java/com/bookworm/member/entity/User.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: `User` → `users` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No password change, reset or forgot-password endpoint exists `[NOT IMPLEMENTED]`.
- Seed users in V3 and the H2 seeder carry pre-computed hashes for demonstration data.
