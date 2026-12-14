# SPEC-UI-008: Dark and Light Theme

## 1. Specification Metadata

- Specification ID: SPEC-UI-008
- Feature Name: Dark and Light Theme
- Domain: UI
- Version: 1.0
- Status: Partially Implemented
- Priority: Low
- Related Specifications: SPEC-UI-003, SPEC-UI-009
- Related Tasks: TASK-UI-008

## 2. Purpose

Lets the user choose a dark (default) or light colour scheme that is remembered.

## 3. Scope

### In Scope
- `ThemeContext`, CSS variables in `globals.css`, inline script in `index.html`.

### Out of Scope
- Component styling.

## 4. Functional Requirements

- **FR-UI-008.1** — `ThemeProvider` shall initialise the theme from `localStorage` key `bw_theme` (`light` → light, anything else → dark).
- **FR-UI-008.2** — It shall add the class `light` to `<html>` for the light theme and remove it for dark, and persist the value to `bw_theme` on each change.
- **FR-UI-008.3** — `toggleTheme` shall flip between dark and light; the header button calls it.
- **FR-UI-008.4** — `globals.css` shall define the colour variables for dark in `:root` and override them in `.light`.

## 5. Business Rules

- **BR-UI-008.1** — `frontend/index.html` runs an inline script reading key `bw-theme` (hyphen) and adds that value (default "dark") as a class on `<html>` before React starts; the context uses `bw_theme` (underscore). The inline script therefore never sees the saved choice, so a saved light theme only takes effect after React mounts (D-25).
- **BR-UI-008.2** — The Tailwind config uses `darkMode: "class"`, but styling relies on CSS variables.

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

GIVEN the dark theme is active
WHEN the toggle button is clicked
THEN `<html>` gains class `light` and `bw_theme` becomes "light"

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-UI-003

## 16. Traceability

- Specification ID: SPEC-UI-008
- Requirement IDs: FR-UI-008.1, FR-UI-008.2, FR-UI-008.3, FR-UI-008.4, BR-UI-008.1, BR-UI-008.2
- Backend source files: None
- Frontend source files: `frontend/src/context/ThemeContext.tsx`; `frontend/src/styles/globals.css`; `frontend/index.html`; `frontend/tailwind.config.js`; `frontend/src/components/Header.tsx`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. Theme switching works, but `index.html` reads a differently named storage key than the theme context

## 18. Constraints and Limitations

- Key mismatch D-25.
