# PLAN-<NNN>: <Title>

<!-- A Plan documents the design and implementation strategy for a new feature or
     significant change. It lives at .specify/plans/ or next to the relevant spec.
     Replace every <placeholder> and remove this comment when done. -->

---

## 1. Metadata

| Field | Value |
|---|---|
| **Plan ID** | PLAN-<NNN> |
| **Title** | <Title> |
| **Status** | Draft \| Review \| Approved \| Superseded |
| **Author** | <!-- GitHub handle --> |
| **Created** | YYYY-MM-DD |
| **Last Updated** | YYYY-MM-DD |
| **Related Specs** | SPEC-<DOMAIN>-<NNN> |
| **Related Task** | TASK-<DOMAIN>-<NNN> |

---

## 2. Problem Statement

<!-- What is the specific problem this plan addresses? 3–5 sentences. -->

---

## 3. Goals and Non-Goals

### 3.1 Goals

- <!-- What the plan must achieve -->

### 3.2 Non-Goals

- <!-- What is explicitly out of scope; reference other plans or future work -->

---

## 4. Background and Context

<!-- Relevant architectural context, existing behaviour, constraints, and decisions
     that inform the approach. Link to specs, ADRs, or docs as needed. -->

---

## 5. Proposed Solution

### 5.1 Overview

<!-- High-level description of the approach in 3–5 sentences. -->

### 5.2 Architecture / Design

<!-- Diagrams (Mermaid preferred), data-flow descriptions, or pseudocode. -->

```mermaid
graph TD
    A[Component A] --> B[Component B]
```

### 5.3 Key Design Decisions

| Decision | Rationale | Alternatives Considered |
|---|---|---|
| <!-- Decision --> | <!-- Why --> | <!-- What else was considered --> |

---

## 6. Implementation Plan

### 6.1 Backend Changes

| File | Change Type | Description |
|---|---|---|
| `backend/src/main/java/com/bookworm/<domain>/...` | New / Modify | <!-- description --> |

### 6.2 Frontend Changes

| File | Change Type | Description |
|---|---|---|
| `frontend/src/features/<domain>/...` | New / Modify | <!-- description --> |

### 6.3 Database / Migration Changes

| Migration File | Description |
|---|---|
| `VN__<description>.sql` | <!-- what schema changes --> |

### 6.4 Configuration Changes

| File | Key / Section | Change |
|---|---|---|
| `application.yml` | <!-- key --> | <!-- what changes --> |

---

## 7. Task Breakdown

<!-- Ordered list of tasks that implement this plan. Each maps to a TASK-<DOMAIN>-<NNN>. -->

| Order | Task ID | Title | Estimated Effort |
|---|---|---|---|
| 1 | TASK-<DOMAIN>-<NNN> | <!-- title --> | <!-- S / M / L --> |
| 2 | TASK-<DOMAIN>-<NNN> | <!-- title --> | <!-- S / M / L --> |

---

## 8. Testing Strategy

| Layer | Test Type | Coverage Target | Notes |
|---|---|---|---|
| Backend unit | JUnit 5 | ≥ 80% instruction | <!-- notes --> |
| Backend integration | Testcontainers | Key happy paths + error paths | <!-- notes --> |
| Frontend unit | Vitest | Key components and hooks | <!-- notes --> |
| E2E | Playwright | Critical user journeys | <!-- notes --> |

---

## 9. Rollout and Backward Compatibility

<!-- Describe how the change will be deployed without breaking existing behaviour.
     Note any feature flags, data migrations, or phased rollouts. -->

### 9.1 API Compatibility

<!-- Are existing API clients affected? List any breaking changes and mitigations. -->

### 9.2 Database Compatibility

<!-- Is the migration safe to run while the old code is live? Is it reversible? -->

### 9.3 Feature Flags

<!-- List any feature flags used to gate the rollout. -->

---

## 10. Risks and Mitigations

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| <!-- risk description --> | Low / Medium / High | Low / Medium / High | <!-- mitigation --> |

---

## 11. Open Questions

| # | Question | Owner | Status |
|---|---|---|---|
| 1 | <!-- question --> | <!-- @handle --> | Open / Resolved |

---

## 12. References

- <!-- Link to related spec, PR, issue, or external document -->
