# SPEC-DB-001: Flyway Schema Migrations

## 1. Specification Metadata

- Specification ID: SPEC-DB-001
- Feature Name: Flyway Schema Migrations
- Domain: DB
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-DB-002, SPEC-DB-004, SPEC-FOUND-002
- Related Tasks: TASK-DB-001

## 2. Purpose

Creates and versions the PostgreSQL schema and reference data on application start.

## 3. Scope

### In Scope
- Three versioned migrations V1, V2, V3 under `db/migration`.
- Flyway settings in `application.yml`.

### Out of Scope
- H2 profile schema generation (SPEC-DB-005).

## 4. Functional Requirements

- **FR-DB-001.1** — Flyway shall be enabled and read migrations from `classpath:db/migration` with `baseline-on-migrate: false`.
- **FR-DB-001.2** — `V1__schema.sql` shall create the `pg_trgm` extension and 22 tables: users, addresses, refresh_tokens, categories, authors, publishers, books, book_categories, book_related, carts, cart_items, orders, order_items, coupons, payments, wallet_transactions, shipments, shipping_rates, reviews, wishlists, wishlist_items, author_follows.
- **FR-DB-001.3** — `V2__reference_data.sql` shall insert the category tree, eight publishers, nine shipping-rate rows (eight PIN prefixes and one default) and three coupons.
- **FR-DB-001.4** — `V3__seed_data.sql` shall insert demonstration authors, books, links, users, addresses, wishlist, follows, orders, payments, shipments and reviews (SPEC-DB-004).
- **FR-DB-001.5** — Hibernate shall run with `ddl-auto: validate`, so entity mappings must match the migrated schema.

## 5. Business Rules

- **BR-DB-001.1** — Migrations are append-only; changes require a new versioned file.
- **BR-DB-001.2** — The `docker` profile and default profile use Flyway; the `h2` profile disables it.

## 6. User Workflow

1. Application starts with a PostgreSQL datasource.
2. Flyway applies pending migrations.
3. Hibernate validates the schema.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

See SPEC-DB-002 and SPEC-DB-003.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/resources/db/migration/V1__schema.sql` — Schema DDL.
- `backend/src/main/resources/db/migration/V2__reference_data.sql` — Reference data.
- `backend/src/main/resources/db/migration/V3__seed_data.sql` — Seed data.
- `backend/src/main/resources/application.yml` — Flyway and JPA settings.
- `backend/pom.xml` — Dependencies `flyway-core`, `flyway-database-postgresql`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN an empty PostgreSQL database
WHEN the application starts with the default profile
THEN the 22 tables exist and Hibernate validation passes

## 14. Existing Test Coverage

- `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` → `contextLoads` — runs under the `h2` profile, where Flyway is disabled, so the migrations themselves are not exercised
- Coverage gap: No test applies the Flyway migrations to PostgreSQL (the Testcontainers dependency is declared in the pom but no test uses it).

## 15. Dependencies

- SPEC-FOUND-002

## 16. Traceability

- Specification ID: SPEC-DB-001
- Requirement IDs: FR-DB-001.1, FR-DB-001.2, FR-DB-001.3, FR-DB-001.4, FR-DB-001.5, BR-DB-001.1, BR-DB-001.2
- Backend source files: `backend/src/main/resources/db/migration/V1__schema.sql`; `backend/src/main/resources/db/migration/V2__reference_data.sql`; `backend/src/main/resources/db/migration/V3__seed_data.sql`; `backend/src/main/resources/application.yml`; `backend/pom.xml`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: `backend/src/test/java/com/bookworm/BookwormApplicationTests.java :: contextLoads` — runs under the `h2` profile, where Flyway is disabled, so the migrations themselves are not exercised

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Migration success on PostgreSQL is exercised only by running the application or the CI backend job.
