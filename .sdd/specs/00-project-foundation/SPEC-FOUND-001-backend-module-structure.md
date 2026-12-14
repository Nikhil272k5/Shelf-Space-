# SPEC-FOUND-001: Backend Module Structure

## 1. Specification Metadata

- Specification ID: SPEC-FOUND-001
- Feature Name: Backend Module Structure
- Domain: FOUND
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-FOUND-002, SPEC-DB-006
- Related Tasks: TASK-FOUND-001

## 2. Purpose

Documents how the ShelfSpace backend is organised: a single Spring Boot 3.3.5 / Java 17 application whose Java root package is `com.bookworm` (the product is branded ShelfSpace, the code base uses the earlier "bookworm" name). Understanding the module layout is the entry point to every other specification.

## 3. Scope

### In Scope
- Maven project definition and artifact name.
- Package-per-domain layout and layering inside each package.

### Out of Scope
- Individual feature behaviour (see domain specifications).
- Runtime configuration (SPEC-FOUND-002).

## 4. Functional Requirements

- **FR-FOUND-001.1** — The backend is a single Maven module (`bookworm`, version `1.0.0`) built as a Spring Boot application started from `BookwormApplication`.
- **FR-FOUND-001.2** — Code is split into domain packages under `com.bookworm`: `cart`, `catalog`, `common`, `config`, `member`, `order`, `payment`, `recommendation`, `review`, `security`, `shipping`, `wishlist`.
- **FR-FOUND-001.3** — Domain packages follow a `controller` / `service` / `repository` / `entity` / `dto` sub-package convention where those layers exist (for example `recommendation` has only `controller` and `service`; `wishlist` has no `dto` package).

## 5. Business Rules

- **BR-FOUND-001.1** — Controllers are mounted under `/api/v1` (each controller declares its own `@RequestMapping` prefix beginning with `/api/v1`).

## 6. User Workflow

Not user-facing. Developer workflow: locate a feature by domain package, then follow controller → service → repository → entity.

## 7. API Specification

Not applicable.

## 8. Data Model

Not applicable (see SPEC-DB-002).

## 9. Frontend Integration

Not applicable.

## 10. Backend Implementation Mapping

- `backend/pom.xml` — dependency and plugin definition (Spring Boot, JPA, Security, Flyway, JJWT, springdoc, Lombok, JaCoCo, Testcontainers dependencies).
- `backend/src/main/java/com/bookworm/BookwormApplication.java` — application entry point.
- `backend/src/main/java/com/bookworm/common/*` — shared base entity and exception types.
- `backend/src/main/java/com/bookworm/config/*` — `SecurityConfig` and `H2DataSeeder`.
- `backend/src/main/java/com/bookworm/security/*` — JWT provider, filter and user-details service.

## 11. Error Handling

Not applicable (see SPEC-FOUND-003).

## 12. Security Considerations

Security classes are isolated in `security` and `config` packages (see SPEC-SEC-001, SPEC-SEC-002).

## 13. Acceptance Criteria

GIVEN the repository is checked out
WHEN `backend/src/main/java/com/bookworm` is listed
THEN the domain packages listed in FR-FOUND-001.2 exist.

GIVEN `backend/pom.xml`
WHEN its artifactId is read
THEN it is `bookworm`.

## 14. Existing Test Coverage

- `backend/src/test/java/com/bookworm/BookwormApplicationTests.java` → `contextLoads` verifies that the Spring context starts under profile `h2`.

## 15. Dependencies

None.

## 16. Traceability

- Specification ID: SPEC-FOUND-001
- Requirement IDs: FR-FOUND-001.1, FR-FOUND-001.2, FR-FOUND-001.3, BR-FOUND-001.1
- Backend source files: `backend/pom.xml`; `backend/src/main/java/com/bookworm/BookwormApplication.java`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Migrations: None
- Test files: `backend/src/test/java/com/bookworm/BookwormApplicationTests.java :: contextLoads`

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Product name (ShelfSpace) and code name (bookworm) differ; `run.sh` / `run.bat` look for `target/shelfspace-*.jar` while the Maven artifact is `bookworm-1.0.0` (see IMPLEMENTATION_BASELINE discrepancy D-14).
