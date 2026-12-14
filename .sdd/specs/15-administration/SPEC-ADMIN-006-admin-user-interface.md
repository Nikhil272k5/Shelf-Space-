# SPEC-ADMIN-006: Admin: User Interface

## 1. Specification Metadata

- Specification ID: SPEC-ADMIN-006
- Feature Name: Admin: User Interface
- Domain: ADMIN
- Version: 1.0
- Status: Not Implemented
- Priority: Low
- Related Specifications: SPEC-ADMIN-001, SPEC-UI-001
- Related Tasks: TASK-ADMIN-006

## 2. Purpose

Records that administration is available only through the REST API.

## 3. Scope

### In Scope
- Documentation of the gap only.

### Out of Scope
- Anything implemented.

## 4. Functional Requirements

- **FR-ADMIN-006.1** — `[NOT IMPLEMENTED]` The frontend defines no route, page or API function for `/admin/*` endpoints (D-19).

## 5. Business Rules

- **BR-ADMIN-006.1** — The login page contains a demo-admin hint, but no admin screen follows it.

## 6. User Workflow

1. Not applicable — this specification describes configuration, structure or static behaviour rather than a user-driven sequence. See the Functional Requirements and Acceptance Criteria.

## 7. API Specification

Not applicable — this specification does not expose an HTTP endpoint of its own.

## 8. Data Model

Not applicable.

## 9. Frontend Integration

None. Searching `frontend/src` finds no admin feature folder.

## 10. Backend Implementation Mapping

- No backend source file.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN the frontend routes in `App.tsx`
WHEN they are inspected
THEN no admin route exists

## 14. Existing Test Coverage

- None verified. Not applicable.

## 15. Dependencies

- SPEC-ADMIN-001

## 16. Traceability

- Specification ID: SPEC-ADMIN-006
- Requirement IDs: FR-ADMIN-006.1, BR-ADMIN-006.1
- Backend source files: None
- Frontend source files: None
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Not Implemented. No admin pages, routes or components exist in the frontend

## 18. Constraints and Limitations

- Admin operations require direct API calls.
