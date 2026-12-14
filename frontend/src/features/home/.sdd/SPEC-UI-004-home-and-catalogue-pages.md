# SPEC-UI-004: Home and Catalogue Pages

## 1. Specification Metadata

- Specification ID: SPEC-UI-004
- Feature Name: Home and Catalogue Pages
- Domain: UI
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-CAT-003, SPEC-SEARCH-001, SPEC-SEARCH-006, SPEC-REC-004
- Related Tasks: TASK-UI-004

## 2. Purpose

The landing page and the browsable, filterable book listing.

## 3. Scope

### In Scope
- `HomePage`, `CataloguePage`, `FilterRow`, `Sidebar`, `HeroStrip`, `BookCard`.

### Out of Scope
- Backend queries (SPEC-SEARCH-*).

## 4. Functional Requirements

- **FR-UI-004.1** — `HomePage` shall show the category sidebar (desktop only), a filter row that navigates to `/catalogue?…`, a hero strip of up to four bestsellers and sections "Recommended For You", "Bestsellers This Month" and "New Launches".
- **FR-UI-004.2** — `CataloguePage` shall list books with filters, sorting and pagination as described in SPEC-SEARCH-001..006 and the category given by `:categorySlug`.
- **FR-UI-004.3** — `BookCard` shall present cover, title, author, price, rating and an add-to-cart action.

## 5. Business Rules

- **BR-UI-004.1** — The home page add-to-cart action calls `addItem(bookId, 1)` and ignores errors.
- **BR-UI-004.2** — The home recommendation calls use mismatched URLs (SPEC-REC-004).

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

GIVEN the home page is opened
WHEN queries succeed
THEN three book sections are rendered

GIVEN a filter is applied on the home page
WHEN the filter row changes
THEN the browser navigates to `/catalogue` with matching query parameters

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-SEARCH-001
- SPEC-REC-004

## 16. Traceability

- Specification ID: SPEC-UI-004
- Requirement IDs: FR-UI-004.1, FR-UI-004.2, FR-UI-004.3, BR-UI-004.1, BR-UI-004.2
- Backend source files: None
- Frontend source files: `frontend/src/features/home/HomePage.tsx`; `frontend/src/features/catalogue/CataloguePage.tsx`; `frontend/src/components/FilterRow.tsx`; `frontend/src/components/Sidebar.tsx`; `frontend/src/components/HeroStrip.tsx`; `frontend/src/components/BookCard.tsx`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Only `QuantityStepper` and `StarRating` have automated tests.
