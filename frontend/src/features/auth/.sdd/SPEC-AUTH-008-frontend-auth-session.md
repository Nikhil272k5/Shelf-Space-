# SPEC-AUTH-008: Frontend Authentication Session

## 1. Specification Metadata

- Specification ID: SPEC-AUTH-008
- Feature Name: Frontend Authentication Session
- Domain: AUTH
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-AUTH-001, SPEC-AUTH-002, SPEC-AUTH-005, SPEC-UI-002, SPEC-UI-007
- Related Tasks: TASK-AUTH-008

## 2. Purpose

Keeps the signed-in state in the React app, persists it across reloads and exposes it to components.

## 3. Scope

### In Scope
- `AuthProvider` / `useAuth`.
- localStorage keys for tokens and cached profile.
- Route protection.

### Out of Scope
- Backend token logic (SPEC-AUTH-003/004).

## 4. Functional Requirements

- **FR-AUTH-008.1** — The frontend shall persist `bw_access_token`, `bw_refresh_token` and the cached profile `bw_user` in localStorage.
- **FR-AUTH-008.2** — On start-up the frontend shall initialise `user` from `bw_user` and, if an access token exists, refresh the profile from `/auth/me`; if the call fails it shall clear the three keys.
- **FR-AUTH-008.3** — The frontend shall listen for the `auth:logout` window event and clear the `user` state.
- **FR-AUTH-008.4** — `ProtectedRoute` shall redirect unauthenticated users to `/login` carrying `from` in router state.
- **FR-AUTH-008.5** — The Login page shall offer a login/register toggle and demo-login buttons.

## 5. Business Rules

- None identified in source code beyond the functional requirements above.

## 6. User Workflow

1. App loads `AuthProvider`.
2. Cached user is read; `fetchProfile` validates it.
3. Components read `useAuth()`.
4. `ProtectedRoute` guards `/payment/:orderNumber`, `/orders/success/:orderNumber`, `/orders`, `/my-orders`, `/wishlist`, `/writers`.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Browser localStorage keys: `bw_access_token`, `bw_refresh_token`, `bw_user`.

## 9. Frontend Integration

See files below. `CartPage` redirects guests to `/login?redirect=/cart`, but `LoginPage` reads `location.state.from`, not the `redirect` query parameter.

## 10. Backend Implementation Mapping

- No backend source file. Implementation is in the frontend files listed in section 9.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Tokens are stored in localStorage (readable by any script on the origin).

## 13. Acceptance Criteria

GIVEN an unauthenticated visitor
WHEN they open /orders
THEN they are redirected to /login

GIVEN a stored access token that the backend rejects
WHEN the app starts
THEN the stored session keys are cleared and the user is signed out

## 14. Existing Test Coverage

- None verified. No frontend test covers `AuthContext`, `ProtectedRoute` or `LoginPage`.

## 15. Dependencies

- SPEC-AUTH-002
- SPEC-AUTH-004
- SPEC-AUTH-006

## 16. Traceability

- Specification ID: SPEC-AUTH-008
- Requirement IDs: FR-AUTH-008.1, FR-AUTH-008.2, FR-AUTH-008.3, FR-AUTH-008.4, FR-AUTH-008.5
- Backend source files: None
- Frontend source files: `frontend/src/context/AuthContext.tsx`; `frontend/src/components/ProtectedRoute.tsx`; `frontend/src/features/auth/LoginPage.tsx`; `frontend/src/App.tsx`; `frontend/src/main.tsx`; `frontend/src/types/index.ts`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- `redirect` query parameter from CartPage is not honoured by LoginPage (discrepancy D-15).
