# SPEC-REC-004: Recommendation Frontend Integration

## 1. Specification Metadata

- Specification ID: SPEC-REC-004
- Feature Name: Recommendation Frontend Integration
- Domain: REC
- Version: 1.0
- Status: Partially Implemented
- Priority: Medium
- Related Specifications: SPEC-REC-001, SPEC-REC-002, SPEC-REC-003, SPEC-UI-004
- Related Tasks: TASK-REC-004

## 2. Purpose

Home page sections "Recommended For You", "Bestsellers This Month" and "New Launches", plus the hero strip.

## 3. Scope

### In Scope
- `recommendationApi` and `HomePage`.

### Out of Scope
- Backend logic.

## 4. Functional Requirements

- **FR-REC-004.1** — `HomePage` shall request six books for each of personalised, bestsellers and new launches through React Query.
- **FR-REC-004.2** — `recommendationApi.getPersonalised` shall GET `/recommendations/personalised` with param `limit`.
- **FR-REC-004.3** — `recommendationApi.getBestsellers` and `getNewLaunches` shall GET `/recommendations/bestsellers` and `/recommendations/new-launches` with param `limit`.
- **FR-REC-004.4** — The hero strip shall show the first four bestsellers when any exist.

## 5. Business Rules

- **BR-REC-004.1** — The backend path for personalised results is `/for-me` and the size parameter is `size`; so the personalised URL has no backend mapping, and `limit` is ignored by the other two (backend default 10 applies) (D-02).
- **BR-REC-004.2** — Sections render an empty grid when data is missing (query default `[]`).

## 6. User Workflow

1. Home page mounts.
2. Three queries fire.
3. Results render as `BookCard` lists.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

`HomePage`, `HeroStrip`, `BookCard`, `recommendationApi`.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` — Target endpoints.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN the home page is opened
WHEN the bestsellers request completes
THEN bestseller cards and the hero strip render

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-REC-001
- SPEC-REC-002
- SPEC-REC-003

## 16. Traceability

- Specification ID: SPEC-REC-004
- Requirement IDs: FR-REC-004.1, FR-REC-004.2, FR-REC-004.3, FR-REC-004.4, BR-REC-004.1, BR-REC-004.2
- Backend source files: `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java`
- Frontend source files: `frontend/src/features/home/HomePage.tsx`; `frontend/src/components/HeroStrip.tsx`; `frontend/src/components/BookCard.tsx`; `frontend/src/api/endpoints.ts`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Partially Implemented. The frontend calls URLs and parameter names that differ from the backend (D-02)

## 18. Constraints and Limitations

- D-02 mismatch; no frontend test.
