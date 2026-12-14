# TASK-<DOMAIN>-<NNN>: <Title>

<!-- A Task is the atomic unit of work that implements or documents a specification.
     Replace every <placeholder> and remove this comment when done. -->

---

## 1. Metadata

| Field | Value |
|---|---|
| **Task ID** | TASK-<DOMAIN>-<NNN> |
| **Title** | <Title> |
| **Status** | Backlog \| In Progress \| Review \| Done \| Blocked |
| **Assignee** | <!-- GitHub handle or unassigned --> |
| **Created** | YYYY-MM-DD |
| **Updated** | YYYY-MM-DD |
| **Linked Spec** | SPEC-<DOMAIN>-<NNN> |
| **Linked Plan** | PLAN-<NNN> <!-- or N/A --> |
| **Priority** | P0 Critical \| P1 High \| P2 Medium \| P3 Low |
| **Effort Estimate** | S (< 4 h) \| M (4–16 h) \| L (> 16 h) |

---

## 2. Objective

<!-- One sentence: what must be true when this task is done? -->

---

## 3. Background

<!-- Why is this task needed? Link to the driving spec or plan. -->

---

## 4. Acceptance Criteria

<!-- Each item must be objectively verifiable. Copy ACs from the spec or add task-specific ones. -->

- [ ] <!-- AC 1 -->
- [ ] <!-- AC 2 -->
- [ ] <!-- AC 3 -->

---

## 5. Implementation Checklist

<!-- Ordered, actionable steps. Check off each step as it is completed. -->

### 5.1 Backend

- [ ] <!-- e.g. Create entity XxxEntity in com.bookworm.<domain>.entity -->
- [ ] <!-- e.g. Add Flyway migration VN__add_xxx_table.sql -->
- [ ] <!-- e.g. Implement XxxService.doSomething() -->
- [ ] <!-- e.g. Add POST /api/v1/xxx endpoint in XxxController -->
- [ ] <!-- e.g. Write JUnit 5 unit tests for XxxService -->
- [ ] <!-- e.g. Write integration test with Testcontainers -->

### 5.2 Frontend

- [ ] <!-- e.g. Add XxxPage component in frontend/src/features/<domain>/ -->
- [ ] <!-- e.g. Add useXxx hook for TanStack Query -->
- [ ] <!-- e.g. Add route /xxx in App.tsx -->
- [ ] <!-- e.g. Write Vitest unit tests for XxxPage -->

### 5.3 Documentation

- [ ] Update `SPEC-<DOMAIN>-<NNN>` implementation status to Implemented
- [ ] Update `.sdd/traceability/SPEC_TO_CODE.md`
- [ ] Update `.sdd/traceability/SPEC_TO_API.md` (if API changed)
- [ ] Update `.sdd/traceability/SPEC_TO_DATABASE.md` (if schema changed)
- [ ] Update `.sdd/traceability/SPEC_TO_TESTS.md`

---

## 6. Files to Create or Modify

<!-- List every file this task touches. Use repository-relative paths. -->

| Action | File Path | Notes |
|---|---|---|
| Create | `backend/src/main/java/com/bookworm/<domain>/...` | <!-- notes --> |
| Modify | `backend/src/main/resources/application.yml` | <!-- notes --> |
| Create | `frontend/src/features/<domain>/...` | <!-- notes --> |

---

## 7. Testing Requirements

<!-- Describe the tests that must pass before this task can be marked Done. -->

| Test | Location | What It Verifies |
|---|---|---|
| `XxxServiceTest.shouldDoSomething()` | `backend/src/test/java/...` | <!-- description --> |
| `xxx.test.tsx` | `frontend/tests/...` | <!-- description --> |

---

## 8. Dependencies

<!-- Tasks or specs that must be complete before this task can start. -->

| Dependency | Type | Status |
|---|---|---|
| TASK-<DOMAIN>-<NNN> | Blocking / Informational | Done / In Progress / Backlog |

---

## 9. Risks and Notes

<!-- Any implementation risks, gotchas, or notes the assignee should be aware of. -->

---

## 10. Review Notes

<!-- Reviewer feedback and resolution. Filled in during code review. -->

| Reviewer | Comment | Resolution |
|---|---|---|
| <!-- @handle --> | <!-- comment --> | <!-- resolved / pending --> |

---

## 11. Completion Summary

<!-- Filled in when the task is Done. Summarise what was changed and where. -->

- **PR / Commit:** <!-- #PR-number or commit SHA -->
- **Branch:** <!-- feature/TASK-<DOMAIN>-<NNN>-short-description -->
- **Changes summary:** <!-- 2–3 sentences -->
- **Verified:** <!-- how was the work verified? tests run, manual test, CI green? -->
