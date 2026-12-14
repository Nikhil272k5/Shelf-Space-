# SPEC-UI-007: API Client and Token Refresh

## 1. Specification Metadata

- Specification ID: SPEC-UI-007
- Feature Name: API Client and Token Refresh
- Domain: UI
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-AUTH-004, SPEC-AUTH-008, SPEC-CART-001
- Related Tasks: TASK-UI-007

## 2. Purpose

Central axios client that adds credentials and session key to requests and silently renews expired tokens.

## 3. Scope

### In Scope
- `api/client.ts`, `api/endpoints.ts`, `api/catalog.ts`, `api/index.ts`.

### Out of Scope
- Backend token logic (SPEC-AUTH-004).

## 4. Functional Requirements

- **FR-UI-007.1** — The client shall use `VITE_API_BASE_URL` or `/api/v1` as base URL, JSON content type and `withCredentials: true`.
- **FR-UI-007.2** — A request interceptor shall add `Authorization: Bearer <bw_access_token>` when a token is stored and `X-Session-Key` from `bw_session_key` when present and not already set.
- **FR-UI-007.3** — A response interceptor shall, on a 401 for any URL other than login/refresh and only once per request, post the stored `bw_refresh_token` to `{base}/auth/refresh`, store the new access (and refresh) token and retry the original request.
- **FR-UI-007.4** — While a refresh is running other 401 requests shall be queued and retried with the new token.
- **FR-UI-007.5** — If there is no refresh token it shall remove `bw_access_token` and `bw_user` and reject; if the refresh fails it shall remove all three keys and dispatch the `auth:logout` window event.

## 5. Business Rules

- **BR-UI-007.1** — Tokens are stored in `localStorage`.
- **BR-UI-007.2** — Unauthenticated 401 responses on public pages trigger the same flow.
- **BR-UI-007.3** — With the Docker build `VITE_API_BASE_URL=http://localhost:8080` has no `/api/v1` suffix (D-17).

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

Tokens in `localStorage` are readable by any script running on the page (relevant to XSS). The refresh call uses the bare `axios` instance to avoid interceptor loops.

## 13. Acceptance Criteria

GIVEN an expired access token and a valid refresh token
WHEN a protected request returns 401
THEN the client refreshes once and repeats the request with the new token

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-AUTH-004

## 16. Traceability

- Specification ID: SPEC-UI-007
- Requirement IDs: FR-UI-007.1, FR-UI-007.2, FR-UI-007.3, FR-UI-007.4, FR-UI-007.5, BR-UI-007.1, BR-UI-007.2, BR-UI-007.3
- Backend source files: None
- Frontend source files: `frontend/src/api/client.ts`; `frontend/src/api/endpoints.ts`; `frontend/src/api/catalog.ts`; `frontend/src/api/index.ts`; `frontend/src/context/AuthContext.tsx`
- API endpoints: None
- Entities and tables: None
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- Several endpoint functions are mismatched with the backend (D-01, D-02, D-03, D-04).
