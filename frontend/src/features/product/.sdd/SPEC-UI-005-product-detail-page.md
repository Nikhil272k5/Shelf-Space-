# SPEC-UI-005: Product Detail Page

## 1. Specification Metadata

- Specification ID: SPEC-UI-005
- Feature Name: Product Detail Page
- Domain: UI
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-CAT-001, SPEC-SHIP-001, SPEC-REV-001, SPEC-REV-002, SPEC-WISH-002, SPEC-FOLLOW-001
- Related Tasks: TASK-UI-005

## 2. Purpose

Shows one book with purchase actions, delivery check, wishlist toggle, author follow and reviews.

## 3. Scope

### In Scope
- `ProductDetailPage` at `/books/:slug`.

### Out of Scope
- Backend behaviour of each action.

## 4. Functional Requirements

- **FR-UI-005.1** — The page shall load the book by slug, the related books and the reviews.
- **FR-UI-005.2** — The page shall offer a PIN field that calls `shippingApi.getEstimate`.
- **FR-UI-005.3** — The page shall provide add-to-cart, wishlist toggle (add or remove by `isWishlisted`), follow/unfollow author (by `author.followed`) and a review form (SPEC-REV-002).
- **FR-UI-005.4** — The wishlist and follow actions shall invalidate the corresponding React Query keys on success.

## 5. Business Rules

- **BR-UI-005.1** — The page is public; wishlist, follow and review actions fail for signed-out users with authentication errors; the review form shows "Please sign in to submit a review".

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

GIVEN a valid slug
WHEN the page opens
THEN title, price, stock status and reviews section render

GIVEN a PIN is submitted
WHEN the estimate succeeds
THEN the estimated delivery text is shown

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-CAT-001
- SPEC-SHIP-001

## 16. Traceability

- Specification ID: SPEC-UI-005
- Requirement IDs: FR-UI-005.1, FR-UI-005.2, FR-UI-005.3, FR-UI-005.4, BR-UI-005.1
- Backend source files: None
- Frontend source files: `frontend/src/features/product/ProductDetailPage.tsx`; `frontend/src/components/StarRating.tsx`; `frontend/src/components/QuantityStepper.tsx`; `frontend/src/api/catalog.ts`; `frontend/src/api/endpoints.ts`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Review list typing mismatch (D-03).
