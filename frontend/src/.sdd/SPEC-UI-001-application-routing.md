# SPEC-UI-001: Application Routing and Providers

## 1. Specification Metadata

- Specification ID: SPEC-UI-001
- Feature Name: Application Routing and Providers
- Domain: UI
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-UI-002, SPEC-UI-003, SPEC-UI-007, SPEC-UI-008
- Related Tasks: TASK-UI-001

## 2. Purpose

Defines the browser routes and the provider tree that wraps all pages.

## 3. Scope

### In Scope
- `App.tsx` route table and provider order.
- `main.tsx` entry point.
- Not-found page.

### Out of Scope
- Page content (SPEC-UI-004..006).

## 4. Functional Requirements

- **FR-UI-001.1** — The application shall wrap pages in `QueryClientProvider` (stale time 2 minutes, one retry), `ThemeProvider`, `AuthProvider`, `CartProvider` and `BrowserRouter`, in that order.
- **FR-UI-001.2** — All routes shall render inside `MainLayout`.
- **FR-UI-001.3** — Public routes: `/` (home), `/catalogue`, `/catalogue/:categorySlug`, `/books/:slug`, `/cart`, `/login`.
- **FR-UI-001.4** — Protected routes (wrapped in `ProtectedRoute`): `/payment/:orderNumber`, `/orders/success/:orderNumber`, `/orders`, `/my-orders`, `/wishlist`, `/writers`.
- **FR-UI-001.5** — Any other path shall render `NotFoundPage` (text "Page Not Found" with a "Return to Home" link).

## 5. Business Rules

- **BR-UI-001.1** — `/orders` and `/my-orders` render the same `MyOrdersPage`.
- **BR-UI-001.2** — The cart page is public; sign-in is requested when proceeding to checkout (SPEC-CHK-005).
- **BR-UI-001.3** — No route exists for profile, addresses or administration (D-19).

## 6. User Workflow

1. The browser loads `index.html` and `main.tsx`.
2. React Router matches the path and renders the page inside the layout.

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

GIVEN an unknown URL
WHEN the app is opened at that URL
THEN the "Page Not Found" screen is shown

GIVEN a signed-out user
WHEN `/wishlist` is opened
THEN the user is redirected to `/login`

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-UI-002

## 16. Traceability

- Specification ID: SPEC-UI-001
- Requirement IDs: FR-UI-001.1, FR-UI-001.2, FR-UI-001.3, FR-UI-001.4, FR-UI-001.5, BR-UI-001.1, BR-UI-001.2, BR-UI-001.3
- Backend source files: None
- Frontend source files: `frontend/src/main.tsx`; `frontend/src/App.tsx`; `frontend/src/features/common/NotFoundPage.tsx`; `frontend/src/layouts/MainLayout.tsx`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The Footer links use plain anchors (`<a href>`), which trigger full page loads rather than client-side navigation.
