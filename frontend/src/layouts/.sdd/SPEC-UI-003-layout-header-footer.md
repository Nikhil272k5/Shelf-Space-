# SPEC-UI-003: Layout, Header, Footer and Navigation

## 1. Specification Metadata

- Specification ID: SPEC-UI-003
- Feature Name: Layout, Header, Footer and Navigation
- Domain: UI
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-UI-001, SPEC-UI-008, SPEC-CART-002
- Related Tasks: TASK-UI-003

## 2. Purpose

Provides the shared page frame: brand, navigation, cart badge, theme switch and account menu.

## 3. Scope

### In Scope
- `MainLayout`, `Header`, `Footer`.

### Out of Scope
- Page contents.

## 4. Functional Requirements

- **FR-UI-003.1** — `MainLayout` shall render `Header`, an `Outlet` inside a centred container (max width 7xl) and `Footer`.
- **FR-UI-003.2** — `Header` shall show the brand "ShelfSpace", a "Catalogue" link, a theme toggle button (aria-label "Toggle theme"), a cart link whose aria-label contains the item count and a badge when the count is above zero.
- **FR-UI-003.3** — For authenticated users the header shall also show links to "My Orders" (`/orders`), "My Wishlist" and "My Writers", and an account dropdown with name, email, gift-point balance, the same links and "Sign Out".
- **FR-UI-003.4** — For anonymous users the header shall show a "Sign In" link to `/login`.
- **FR-UI-003.5** — "Sign Out" shall call `logout()` and navigate to `/`.
- **FR-UI-003.6** — `Footer` shall show a description, "Explore" category links and account links such as "My Wishlist".

## 5. Business Rules

- **BR-UI-003.1** — The dropdown closes when a click lands outside `#user-menu-button` and `#user-dropdown`.
- **BR-UI-003.2** — The navigation row is hidden below the `md` breakpoint (`hidden md:flex`).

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

GIVEN a signed-in user
WHEN the header renders
THEN the account dropdown shows the user's first name and gift points

GIVEN items in the cart
WHEN the header renders
THEN the badge shows the total quantity

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-UI-001

## 16. Traceability

- Specification ID: SPEC-UI-003
- Requirement IDs: FR-UI-003.1, FR-UI-003.2, FR-UI-003.3, FR-UI-003.4, FR-UI-003.5, FR-UI-003.6, BR-UI-003.1, BR-UI-003.2
- Backend source files: None
- Frontend source files: `frontend/src/layouts/MainLayout.tsx`; `frontend/src/components/Header.tsx`; `frontend/src/components/Footer.tsx`; `frontend/src/context/CartContext.tsx`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No mobile navigation menu exists for the links hidden below `md` other than the account dropdown.
