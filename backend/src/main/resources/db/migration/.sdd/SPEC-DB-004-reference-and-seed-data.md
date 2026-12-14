# SPEC-DB-004: Reference and Seed Data (PostgreSQL)

## 1. Specification Metadata

- Specification ID: SPEC-DB-004
- Feature Name: Reference and Seed Data (PostgreSQL)
- Domain: DB
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-DB-001, SPEC-DB-005, SPEC-SHIP-001, SPEC-CPN-001
- Related Tasks: TASK-DB-004

## 2. Purpose

Provides the categories, publishers, shipping rates, coupons and demonstration content that make the application usable after the first start.

## 3. Scope

### In Scope
- `V2__reference_data.sql` and `V3__seed_data.sql`.

### Out of Scope
- H2 seeding (SPEC-DB-005).

## 4. Functional Requirements

- **FR-DB-004.1** — V2 shall insert two root categories (Fiction, Non-Fiction) and their sub-categories, eight publishers, shipping rates for PIN prefixes 600, 110, 400, 560, 500, 700, 380 and 411 and a default rate (base 60.00, free above 700.00, ETA 7 days), and the coupons WELCOME100 (FLAT 100, minimum 400), READMORE10 (PERCENT 10, max discount 150) and FREESHIP (FREESHIP).
- **FR-DB-004.2** — V3 shall insert 25 authors, books with category and related-book links, four users (an administrator and three customers), addresses, a wishlist with items, author follows, orders for two customers with payments and two shipments, and about forty reviews, and finally recompute book average ratings.
- **FR-DB-004.3** — Demo user passwords shall be stored as BCrypt hashes in V3 (the plain passwords are published in `README.md` as demonstration credentials).

## 5. Business Rules

- **BR-DB-004.1** — Seed accounts are demonstration data and must not be used in production.
- **BR-DB-004.2** — The administrator seeded by V3 has the email `admin@bookworm.in`, whereas `README.md`, `run.sh` and `LoginPage` mention `admin@shelfspace.in` (D-14).
- **BR-DB-004.3** — Seeded orders: BW-2026-000001 DELIVERED, 000002 SHIPPED (shipment IN_TRANSIT), 000003 CREATED (cancellable), 000004–000006 DELIVERED (WALLET payments) for the first customer; 000010 DELIVERED (coupon discount 100) and 000011 CONFIRMED for the second.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Writes to most tables listed in SPEC-DB-002.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/src/main/resources/db/migration/V2__reference_data.sql` — Reference data.
- `backend/src/main/resources/db/migration/V3__seed_data.sql` — Demonstration data.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a fresh PostgreSQL database after migrations
WHEN `SELECT code FROM coupons` is run
THEN WELCOME100, READMORE10 and FREESHIP are returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-DB-001

## 16. Traceability

- Specification ID: SPEC-DB-004
- Requirement IDs: FR-DB-004.1, FR-DB-004.2, FR-DB-004.3, BR-DB-004.1, BR-DB-004.2, BR-DB-004.3
- Backend source files: `backend/src/main/resources/db/migration/V2__reference_data.sql`; `backend/src/main/resources/db/migration/V3__seed_data.sql`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Seeding is part of the production migration chain (V3), so demo users are created in any PostgreSQL deployment that runs the migrations.
