# SPEC-DB-005: H2 Demo Profile and Data Seeder

## 1. Specification Metadata

- Specification ID: SPEC-DB-005
- Feature Name: H2 Demo Profile and Data Seeder
- Domain: DB
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-DB-004, SPEC-FOUND-002, SPEC-INFRA-004
- Related Tasks: TASK-DB-005

## 2. Purpose

Allows the backend to run without PostgreSQL for demonstrations and for the context-load test.

## 3. Scope

### In Scope
- `application-h2.yml`, `H2DataSeeder`, `data/seed/*.json`.

### Out of Scope
- PostgreSQL migrations (SPEC-DB-001).

## 4. Functional Requirements

- **FR-DB-005.1** — The `h2` profile shall use an in-memory H2 database in PostgreSQL mode, `ddl-auto: create-drop`, with Flyway disabled and the H2 console enabled at `/h2-console`.
- **FR-DB-005.2** — `H2DataSeeder` (`@Profile("h2")`, `CommandLineRunner`) shall create categories, publishers, authors, books, users, addresses, coupons, shipping rates, orders, payments and shipments from code and the JSON files `authors.json`, `books.json` and `users.json`.
- **FR-DB-005.3** — The h2 profile shall define its own development JWT secret in `application-h2.yml`.

## 5. Business Rules

- **BR-DB-005.1** — Data created by the seeder differs from V2/V3 (coupons, shipping rates, users) (D-21).
- **BR-DB-005.2** — Whether wishlist, follow and review data are seeded for H2 is `[NOT VERIFIED IN SOURCE CODE]`.
- **BR-DB-005.3** — The H2 console endpoint is enabled by this profile; it is not intended for production.
- **BR-DB-005.4** — The native query `INSERT … ON CONFLICT DO NOTHING` in the follow feature is PostgreSQL syntax `[H2 compatibility NOT VERIFIED IN SOURCE CODE]`.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

In-memory only.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/resources/application-h2.yml` — H2 settings.
- `backend/src/main/java/com/bookworm/config/H2DataSeeder.java` — Seeder.
- `backend/src/main/resources/data/seed/authors.json` — Seed authors.
- `backend/src/main/resources/data/seed/books.json` — Seed books.
- `backend/src/main/resources/data/seed/users.json` — Seed users.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Contains a development-only JWT secret literal; only used in the `h2` profile.

## 13. Acceptance Criteria

GIVEN profile h2
WHEN the application starts
THEN it serves requests without PostgreSQL

## 14. Existing Test Coverage

- `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` → `contextLoads` — boots the application with profile h2 (seeder runs)
- Coverage gap: Seeded content is not asserted.

## 15. Dependencies

- SPEC-DB-004

## 16. Traceability

- Specification ID: SPEC-DB-005
- Requirement IDs: FR-DB-005.1, FR-DB-005.2, FR-DB-005.3, BR-DB-005.1, BR-DB-005.2, BR-DB-005.3, BR-DB-005.4
- Backend source files: `backend/src/main/resources/application-h2.yml`; `backend/src/main/java/com/bookworm/config/H2DataSeeder.java`; `backend/src/main/resources/data/seed/authors.json`; `backend/src/main/resources/data/seed/books.json`; `backend/src/main/resources/data/seed/users.json`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: `backend/src/test/java/com/bookworm/BookwormApplicationTests.java :: contextLoads` — boots the application with profile h2 (seeder runs)

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Data resets on each restart.
