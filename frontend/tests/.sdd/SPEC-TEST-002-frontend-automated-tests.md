# SPEC-TEST-002: Frontend Automated Tests

## 1. Specification Metadata

- Specification ID: SPEC-TEST-002
- Feature Name: Frontend Automated Tests
- Domain: TEST
- Version: 1.0
- Status: Partially Implemented
- Priority: Medium
- Related Specifications: SPEC-TEST-004, SPEC-UI-009
- Related Tasks: TASK-TEST-002

## 2. Purpose

Records the frontend tests that exist and the test tooling.

## 3. Scope

### In Scope
- `frontend/tests/components.test.tsx`.
- Vitest configuration in `vite.config.ts` and the npm scripts.

### Out of Scope
- Backend tests.

## 4. Functional Requirements

- **FR-TEST-002.1** — Vitest shall run with globals enabled and the `jsdom` environment (`npm run test` → `vitest run`).
- **FR-TEST-002.2** — The file shall test `QuantityStepper`: renders quantity 3; decrement calls `onChange(2)`; increment calls `onChange(4)`; decrement button is disabled at minimum.
- **FR-TEST-002.3** — The file shall test `StarRating`: renders an `img` with aria-label "Rating: 4 out of 5"; clicking the fifth star of an interactive rating calls `onChange(5)`.
- **FR-TEST-002.4** — Scripts `test:watch`, `test:coverage`, `typecheck`, `lint` and `e2e` (Playwright) shall be defined in `package.json`.

## 5. Business Rules

- **BR-TEST-002.1** — No Playwright configuration or e2e test directory was found, although `npm run e2e` is defined (D-20).
- **BR-TEST-002.2** — `@vitest/coverage-v8` is installed; no coverage threshold is configured.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

Tests import `@/components/QuantityStepper` and `@/components/StarRating`.

## 10. Backend Implementation Mapping

- No backend source file. Implementation is in the frontend files listed in section 9.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN the repository
WHEN `npm run test` is run in `frontend`
THEN six tests are discovered `[execution NOT PERFORMED during documentation]`

## 14. Existing Test Coverage

- `frontend/tests/components.test.tsx` → `QuantityStepper Component › renders quantity correctly` — quantity display
- `frontend/tests/components.test.tsx` → `QuantityStepper Component › handles decrement correctly` — decrement callback
- `frontend/tests/components.test.tsx` → `QuantityStepper Component › handles increment correctly` — increment callback
- `frontend/tests/components.test.tsx` → `QuantityStepper Component › disables decrement when quantity is at minimum` — minimum guard
- `frontend/tests/components.test.tsx` → `StarRating Component › renders stars with appropriate aria-label` — accessible label
- `frontend/tests/components.test.tsx` → `StarRating Component › calls onChange when interactive star is clicked` — interactive selection
- Coverage gap: No page, context, API-client or routing test exists.

## 15. Dependencies

- SPEC-UI-009

## 16. Traceability

- Specification ID: SPEC-TEST-002
- Requirement IDs: FR-TEST-002.1, FR-TEST-002.2, FR-TEST-002.3, FR-TEST-002.4, BR-TEST-002.1, BR-TEST-002.2
- Backend source files: None
- Frontend source files: `frontend/tests/components.test.tsx`; `frontend/vite.config.ts`; `frontend/package.json`; `frontend/src/components/QuantityStepper.tsx`; `frontend/src/components/StarRating.tsx`
- API endpoints: None
- Entities and tables: None
- Test files: `frontend/tests/components.test.tsx :: QuantityStepper Component › renders quantity correctly` — quantity display; `frontend/tests/components.test.tsx :: QuantityStepper Component › handles decrement correctly` — decrement callback; `frontend/tests/components.test.tsx :: QuantityStepper Component › handles increment correctly` — increment callback; `frontend/tests/components.test.tsx :: QuantityStepper Component › disables decrement when quantity is at minimum` — minimum guard; `frontend/tests/components.test.tsx :: StarRating Component › renders stars with appropriate aria-label` — accessible label; `frontend/tests/components.test.tsx :: StarRating Component › calls onChange when interactive star is clicked` — interactive selection

## 17. Current Implementation Status

Partially Implemented. Six component tests exist; no page, API or end-to-end tests

## 18. Constraints and Limitations

- See SPEC-TEST-004.
