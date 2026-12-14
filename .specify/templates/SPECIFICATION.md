# SPEC-<DOMAIN>-<NNN>: <Title>

<!-- Replace every <placeholder> with the actual value. Remove this comment when done. -->

---

## 1. Metadata

| Field | Value |
|---|---|
| **Spec ID** | SPEC-<DOMAIN>-<NNN> |
| **Title** | <Title> |
| **Domain** | <DOMAIN> |
| **Status** | Draft \| Review \| Approved \| Implemented \| Deprecated |
| **Version** | 1.0 |
| **Author** | <!-- GitHub handle --> |
| **Created** | YYYY-MM-DD |
| **Last Updated** | YYYY-MM-DD |
| **Related Task** | TASK-<DOMAIN>-<NNN> |
| **Related Specs** | <!-- SPEC-X-NNN, SPEC-Y-NNN --> |

---

## 2. Purpose

<!-- 2–4 sentences: what problem does this specification solve and why is it needed? -->

---

## 3. Scope

### 3.1 In Scope

- <!-- bullet list of what is covered -->

### 3.2 Out of Scope

- <!-- bullet list of explicitly excluded concerns; reference other specs if applicable -->

---

## 4. Functional Requirements

<!-- Use stable IDs: FR-<DOMAIN>-<NNN>.<n>. Add new requirements at the end; never renumber. -->

| ID | Requirement | Priority |
|---|---|---|
| FR-<DOMAIN>-<NNN>.1 | <!-- description --> | Must / Should / Could |
| FR-<DOMAIN>-<NNN>.2 | <!-- description --> | Must / Should / Could |

---

## 5. Business Rules

<!-- Use stable IDs: BR-<DOMAIN>-<NNN>.<n>. -->

| ID | Rule |
|---|---|
| BR-<DOMAIN>-<NNN>.1 | <!-- rule description --> |

---

## 6. User Workflow

<!-- Describe the end-to-end user journey for this feature. Use numbered steps or a swimlane diagram. -->

1. <!-- Step 1 -->
2. <!-- Step 2 -->

---

## 7. API

<!-- List every HTTP endpoint this feature exposes or modifies. -->

| Method | Path | Auth Required | Request Body | Response | Notes |
|---|---|---|---|---|---|
| <!-- GET / POST / PUT / PATCH / DELETE --> | `/api/v1/...` | Yes / No | <!-- schema or — --> | `200 { ... }` | <!-- notes --> |

### 7.1 Request Schema

```json
{
  "field": "type — description"
}
```

### 7.2 Response Schema

```json
{
  "field": "type — description"
}
```

---

## 8. Data Model

<!-- New or modified tables, columns, or constraints introduced by this spec. -->

### 8.1 New / Modified Tables

| Table | Column | Type | Constraints | Notes |
|---|---|---|---|---|
| `table_name` | `column_name` | `VARCHAR(255)` | `NOT NULL` | <!-- notes --> |

### 8.2 Flyway Migration

```
File: backend/src/main/resources/db/migration/VN__<description>.sql
```

<!-- Show the SQL (or mark [NOT REQUIRED] if no schema change is needed). -->

---

## 9. Frontend Integration

<!-- Which React components, pages, contexts, or hooks are involved? -->

| Component / Hook | Path | Responsibility |
|---|---|---|
| `ComponentName` | `frontend/src/features/<domain>/...` | <!-- role --> |

---

## 10. Backend Mapping

<!-- Which Java classes and methods implement the requirements of this spec? -->

| Layer | Class | Method / Endpoint | Notes |
|---|---|---|---|
| Controller | `XxxController` | `POST /api/v1/...` | <!-- notes --> |
| Service | `XxxService` | `doSomething()` | <!-- notes --> |
| Repository | `XxxRepository` | `findBy...()` | <!-- notes --> |
| Entity | `XxxEntity` | — | <!-- notes --> |

---

## 11. Error Handling

| Scenario | HTTP Status | Error Code | Message |
|---|---|---|---|
| <!-- scenario --> | 4xx / 5xx | `ERR_CODE` | `"Human-readable message"` |

All errors follow the RFC 7807 problem-details format produced by
`GlobalExceptionHandler`. Do not expose stack traces or internal details.

---

## 12. Security

### 12.1 Authentication
<!-- Describe which endpoints require authentication and via what mechanism (JWT Bearer). -->

### 12.2 Authorisation
<!-- Describe role checks (CUSTOMER / ADMIN) and ownership enforcement. -->

### 12.3 Input Validation
<!-- List every input field and its validation rule. -->

| Field | Validation |
|---|---|
| `fieldName` | <!-- e.g. Not null, max 255 chars, UUID format --> |

---

## 13. Acceptance Criteria

<!-- Each criterion must be verifiable (automated test or manual step). -->

| ID | Criterion | Test Type |
|---|---|---|
| AC-<DOMAIN>-<NNN>.1 | <!-- Given / When / Then description --> | Unit / Integration / E2E / Manual |

---

## 14. Existing Test Coverage

<!-- List tests that already exercise some or all of this spec's behaviour. -->

| Test Class / File | What It Covers | Status |
|---|---|---|
| <!-- TestClass --> | <!-- description --> | Passing / Failing / [NOT VERIFIED] |

---

## 15. Dependencies

<!-- Other specs that must be implemented before this one can be completed. -->

| Spec | Dependency Type | Notes |
|---|---|---|
| SPEC-<DOMAIN>-<NNN> | Must be implemented first / Informational | <!-- notes --> |

---

## 16. Traceability

| Artefact | Reference |
|---|---|
| Source (backend) | `backend/src/main/java/com/bookworm/<domain>/...` |
| Source (frontend) | `frontend/src/features/<domain>/...` |
| API | `GET /api/v1/...` |
| Database | `table_name` |
| Test | `XxxTest.java`, `frontend/tests/...` |

---

## 17. Implementation Status

<!-- Choose one and remove the others. -->

- [ ] **Not started**
- [ ] **In progress** — `<!-- what remains -->`
- [ ] **Complete** — implemented and tested
- [ ] **Deprecated** — `<!-- reason -->`

Honesty markers used in this document:
- `[NOT VERIFIED IN SOURCE CODE]` — claim could not be confirmed in source.
- `[PARTIALLY IMPLEMENTED]` — partially present; details noted inline.
- `[NOT IMPLEMENTED]` — described behaviour does not yet exist in source.

---

## 18. Constraints and Notes

<!-- Any additional constraints, known gaps (D-xx), or design decisions that do not
     fit the sections above. -->
