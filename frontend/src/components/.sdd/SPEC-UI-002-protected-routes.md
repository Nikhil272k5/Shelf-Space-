# SPEC-UI-002: Protected Routes and Login Redirect

## 1. Specification Metadata

- Specification ID: SPEC-UI-002
- Feature Name: Protected Routes and Login Redirect
- Domain: UI
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-UI-001, SPEC-AUTH-008, SPEC-CART-002
- Related Tasks: TASK-UI-002

## 2. Purpose

Restricts account-specific pages to signed-in users and returns them to their target after login.

## 3. Scope

### In Scope
- `ProtectedRoute` component.
- Redirect handling in `LoginPage`.

### Out of Scope
- Server-side authorization (SPEC-SEC-001).

## 4. Functional Requirements

- **FR-UI-002.1** — While `AuthContext.isLoading` is true `ProtectedRoute` shall show a spinner.
- **FR-UI-002.2** — If the user is not authenticated it shall navigate (replace) to `/login` with `state.from` set to the current location.
- **FR-UI-002.3** — `LoginPage` shall, after a successful login or registration, navigate (replace) to `state.from.pathname` or `/`.
- **FR-UI-002.4** — A user is considered authenticated when `AuthContext.user` is non-null (restored from `localStorage` key `bw_user` and verified by `GET /auth/me`).

## 5. Business Rules

- **BR-UI-002.1** — The guard is a client-side convenience only; the backend enforces access (SPEC-SEC-001).
- **BR-UI-002.2** — Only `from.pathname` is kept (query strings are dropped).
- **BR-UI-002.3** — `CartPage` redirects guests with `?redirect=/cart`, which `LoginPage` does not read (D-15).

## 6. User Workflow

1. Signed-out user opens a protected URL.
2. Guard redirects to login with the origin.
3. After login the user returns to the original path.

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

GIVEN no authenticated user
WHEN a protected route is rendered
THEN the router navigates to `/login`

GIVEN login succeeds with `state.from` = `/wishlist`
WHEN the form completes
THEN the browser navigates to `/wishlist`

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-008

## 16. Traceability

- Specification ID: SPEC-UI-002
- Requirement IDs: FR-UI-002.1, FR-UI-002.2, FR-UI-002.3, FR-UI-002.4, BR-UI-002.1, BR-UI-002.2, BR-UI-002.3
- Backend source files: None
- Frontend source files: `frontend/src/components/ProtectedRoute.tsx`; `frontend/src/features/auth/LoginPage.tsx`; `frontend/src/context/AuthContext.tsx`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Role-based UI gating does not exist; the guard does not check the ADMIN role.
