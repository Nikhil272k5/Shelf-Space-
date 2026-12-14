# SPEC-SEARCH-006: Home Page Discovery

## 1. Specification Metadata

- Specification ID: SPEC-SEARCH-006
- Feature Name: Home Page Discovery
- Domain: SEARCH
- Version: 1.0
- Status: Partially Implemented
- Priority: Medium
- Related Specifications: SPEC-REC-001, SPEC-REC-002, SPEC-REC-003, SPEC-REC-004, SPEC-UI-004
- Related Tasks: TASK-SEARCH-006

## 2. Purpose

Landing page that combines category navigation, a quick filter row and curated book sections.

## 3. Scope

### In Scope
- `HomePage` layout and sections.

### Out of Scope
- Recommendation algorithms (SPEC-REC-*).

## 4. Functional Requirements

- **FR-SEARCH-006.1** — `HomePage` shall render a category sidebar, a `FilterRow` that navigates to `/catalogue?...` on change, a hero strip built from the first four bestsellers, and the sections "Recommended For You", "Bestsellers This Month" and "New Launches".
- **FR-SEARCH-006.2** — Each section shall request six items through `recommendationApi`.
- **FR-SEARCH-006.3** — Each book card shall offer add-to-cart through `CartContext.addItem`.

## 5. Business Rules

- **BR-SEARCH-006.1** — The "Recommended For You" heading is shown to all visitors including guests.

## 6. User Workflow

1. User opens `/`.
2. Page issues four parallel queries (categories, personalised, bestsellers, new launches).
3. Sections render when data is available; empty arrays render nothing.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

See files.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` — Endpoints used by the home page.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN the home page is opened
WHEN the bestsellers response contains books
THEN a hero strip with up to four books is shown

## 14. Existing Test Coverage

- None verified. No frontend test covers `HomePage`.

## 15. Dependencies

- SPEC-REC-002
- SPEC-REC-003

## 16. Traceability

- Specification ID: SPEC-SEARCH-006
- Requirement IDs: FR-SEARCH-006.1, FR-SEARCH-006.2, FR-SEARCH-006.3, BR-SEARCH-006.1
- Backend source files: `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java`
- Frontend source files: `frontend/src/features/home/HomePage.tsx`; `frontend/src/components/HeroStrip.tsx`; `frontend/src/components/BookCard.tsx`; `frontend/src/components/Sidebar.tsx`; `frontend/src/components/FilterRow.tsx`; `frontend/src/api/endpoints.ts`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. The home page shows hero, personalised, bestseller and new-launch sections, but the personalised and list-size requests use URLs/parameters that differ from the backend (see SPEC-REC-004)

## 18. Constraints and Limitations

- The personalised query targets `/recommendations/personalised`, which has no backend mapping (backend uses `/recommendations/for-me`); the section stays empty because the query default is `[]` `[outcome NOT VERIFIED IN SOURCE CODE]`.
