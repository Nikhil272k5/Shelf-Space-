# SPEC-UI-009: Design System and Responsive Layout

## 1. Specification Metadata

- Specification ID: SPEC-UI-009
- Feature Name: Design System and Responsive Layout
- Domain: UI
- Version: 1.0
- Status: Implemented
- Priority: Low
- Related Specifications: SPEC-UI-008, SPEC-UI-003
- Related Tasks: TASK-UI-009

## 2. Purpose

Shared visual language: colour tokens, fonts, and responsive utilities.

## 3. Scope

### In Scope
- `tailwind.config.js`, `globals.css`, shared components `Modal`, `QuantityStepper`, `StarRating`.

### Out of Scope
- Theme switching (SPEC-UI-008).

## 4. Functional Requirements

- **FR-UI-009.1** — Colours `surface`, `surface-raised`, `border`, `text-primary`, `text-muted`, `accent`, `accent-hover` shall map to CSS variables.
- **FR-UI-009.2** — Fonts: Fraunces (headings, via `font-serif` classes) and Inter, loaded from `@fontsource` packages.
- **FR-UI-009.3** — A global `:focus-visible` outline in the accent colour shall be applied.
- **FR-UI-009.4** — A `prefers-reduced-motion: reduce` media query shall shorten animations and transitions to 0.01 ms.
- **FR-UI-009.5** — Layouts shall use Tailwind responsive prefixes (`sm:`, `md:`, `lg:`) such as the hidden sidebar below `lg` and a grid that goes from one to two or four columns.
- **FR-UI-009.6** — `QuantityStepper` shall expose "Decrease quantity"/"Increase quantity" buttons; `StarRating` shall expose an `img` role with an aria-label "Rating: N out of 5" and buttons when interactive.

## 5. Business Rules

- **BR-UI-009.1** — `tailwind.config.js` defines the font family key `display` while pages use `font-serif`; Tailwind's default serif stack applies unless overridden `[VISUAL RESULT NOT VERIFIED IN SOURCE CODE]`.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

See files.

## 10. Backend Implementation Mapping

- No backend source file. Implementation is in the frontend files listed in section 9.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a user prefers reduced motion
WHEN the page renders
THEN CSS durations are reduced to 0.01 ms

## 14. Existing Test Coverage

- `frontend/tests/components.test.tsx` → `QuantityStepper Component › renders quantity correctly` — covers quantity rendering
- `frontend/tests/components.test.tsx` → `StarRating Component › renders stars with appropriate aria-label` — covers accessible label
- Coverage gap: Responsive behaviour, focus styling and reduced-motion handling are not tested.

## 15. Dependencies

- SPEC-UI-008

## 16. Traceability

- Specification ID: SPEC-UI-009
- Requirement IDs: FR-UI-009.1, FR-UI-009.2, FR-UI-009.3, FR-UI-009.4, FR-UI-009.5, FR-UI-009.6, BR-UI-009.1
- Backend source files: None
- Frontend source files: `frontend/tailwind.config.js`; `frontend/src/styles/globals.css`; `frontend/src/components/Modal.tsx`; `frontend/src/components/QuantityStepper.tsx`; `frontend/src/components/StarRating.tsx`
- API endpoints: None
- Entities and tables: None
- Test files: `frontend/tests/components.test.tsx :: QuantityStepper Component › renders quantity correctly` — covers quantity rendering; `frontend/tests/components.test.tsx :: StarRating Component › renders stars with appropriate aria-label` — covers accessible label

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No visual regression or accessibility test exists.
