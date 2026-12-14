# SPEC-TEST-003: Coverage and Quality Gates

## 1. Specification Metadata

- Specification ID: SPEC-TEST-003
- Feature Name: Coverage and Quality Gates
- Domain: TEST
- Version: 1.0
- Status: Partially Implemented
- Priority: Medium
- Related Specifications: SPEC-TEST-001, SPEC-INFRA-006
- Related Tasks: TASK-TEST-003

## 2. Purpose

Records the automated quality checks configured in the build and CI.

## 3. Scope

### In Scope
- JaCoCo plugin in `pom.xml`.
- Frontend lint/typecheck scripts and CI steps.

### Out of Scope
- Test content.

## 4. Functional Requirements

- **FR-TEST-003.1** — The JaCoCo plugin shall bind `prepare-agent`, run `report` in phase `test` and define a `check` execution with a BUNDLE rule requiring a line COVEREDRATIO of at least 0.80.
- **FR-TEST-003.2** — The `check` execution declares no explicit phase; the default phase of the `check` goal is `verify`, so `./mvnw verify` (used in CI) evaluates it `[default-phase behaviour is Maven/JaCoCo knowledge, NOT VERIFIED IN SOURCE CODE]`.
- **FR-TEST-003.3** — CI shall upload the JaCoCo HTML report as an artifact.
- **FR-TEST-003.4** — The frontend CI job shall run `tsc --noEmit`, ESLint with `--max-warnings 0` and the Vitest suite.

## 5. Business Rules

- **BR-TEST-003.1** — With three backend tests the 80% line-coverage gate is not expected to be met (D-20); this was not measured.
- **BR-TEST-003.2** — No ESLint configuration file was found, so the lint script is not expected to run successfully (D-18).
- **BR-TEST-003.3** — No SAST, dependency-scanning or container-scanning step exists in the workflow.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

No frontend integration for this specification.

## 10. Backend Implementation Mapping

- `backend/pom.xml` — JaCoCo configuration.
- `.github/workflows/ci.yml` — CI steps.
- `frontend/package.json` — Scripts.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN the build configuration
WHEN the pom is inspected
THEN a JaCoCo `check` rule with minimum 0.80 is present

## 14. Existing Test Coverage

- None verified. Gate outcome unknown.

## 15. Dependencies

- SPEC-TEST-001

## 16. Traceability

- Specification ID: SPEC-TEST-003
- Requirement IDs: FR-TEST-003.1, FR-TEST-003.2, FR-TEST-003.3, FR-TEST-003.4, BR-TEST-003.1, BR-TEST-003.2, BR-TEST-003.3
- Backend source files: `backend/pom.xml`; `.github/workflows/ci.yml`; `frontend/package.json`
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. Gates are configured but cannot be shown to pass with the existing tests

## 18. Constraints and Limitations

- Not executed during documentation.
