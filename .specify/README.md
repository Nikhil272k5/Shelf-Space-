# GitHub Spec Kit — ShelfSpace

This directory contains the **GitHub Spec Kit** configuration for the ShelfSpace
project. It defines the rules, templates, and structure for Spec-Driven
Development (SDD) in this repository.

> **Integration note:** Spec Kit was added additively. No existing application
> files were modified.

---

## Contents

| Path | Purpose |
|---|---|
| [`CONSTITUTION.md`](CONSTITUTION.md) | Project-specific governing rules for all AI coding assistants |
| [`config.yml`](config.yml) | Spec Kit configuration (project metadata, stack, paths) |
| [`templates/SPECIFICATION.md`](templates/SPECIFICATION.md) | 18-section template for every new specification |
| [`templates/PLAN.md`](templates/PLAN.md) | Template for feature design and implementation plans |
| [`templates/TASK.md`](templates/TASK.md) | Template for atomic implementation tasks |
| [`plans/`](plans/README.md) | Feature-level plans (multi-spec coordination) |

### Agent Instruction Files (outside `.specify/`)

| Path | Read By |
|---|---|
| [`.github/copilot-instructions.md`](../.github/copilot-instructions.md) | GitHub Copilot |
| [`AGENTS.md`](../AGENTS.md) | Claude, Cursor, Windsurf, and other AI agents |
| [`.cursorrules`](../.cursorrules) | Cursor IDE |

---

## How It Fits with the Existing `.sdd/` Directory

ShelfSpace already has a rich `.sdd/` directory that contains **111 specifications**
written before Spec Kit was integrated. The Spec Kit configuration complements
this existing work:

| `.sdd/` | `.specify/` |
|---|---|
| Contains all current specifications, tasks, and traceability matrices | Contains the Spec Kit configuration, constitution, and templates |
| Source of truth for existing feature specs | Governs how future specs are written |
| Organised by domain in sub-folders | Provides reusable templates for all domains |

All new specifications must continue to follow the same patterns established in
`.sdd/`: 18-section template, stable IDs, traceability matrices, honesty markers.

---

## Quick-Start for New Features

### 1. Create a Specification

```bash
cp .specify/templates/SPECIFICATION.md \
   .sdd/specs/<NN>-<domain>/SPEC-<DOMAIN>-<NNN>-<slug>.md
# or next to the code:
cp .specify/templates/SPECIFICATION.md \
   backend/src/main/java/com/bookworm/<domain>/.sdd/SPEC-<DOMAIN>-<NNN>-<slug>.md
```

### 2. Create a Task

```bash
cp .specify/templates/TASK.md \
   .sdd/tasks/TASK-<DOMAIN>-<NNN>-<slug>.md
```

### 3. (Optional) Create a Plan

```bash
cp .specify/templates/PLAN.md \
   .specify/plans/PLAN-<NNN>-<slug>.md
```

### 4. Update the Index

Add a row in `.sdd/README.md` and `.sdd/specs/README.md`.

### 5. Implement

Follow the checklist in the task file. Update traceability matrices when done.

---

## Domain Code Reference

| Code | Domain |
|---|---|
| AUTH, PROFILE | Authentication, user profile |
| CAT, SEARCH | Catalogue, search |
| CART | Shopping cart |
| CHK, CPN, ORDER | Checkout, coupons, orders |
| PAY | Payment |
| SHIP | Shipping |
| REV, WISH, FOLLOW, REC | Reviews, wishlist, follows, recommendations |
| ADMIN | Administration |
| SEC | Security and authorisation |
| DB | Database and migrations |
| INFRA | Infrastructure and deployment |
| TEST | Testing and quality |
| UI | Frontend / UI |
| FOUND | Project foundation |

---

## References

- [GitHub Spec Kit](https://github.com/github/spec-kit)
- [`.sdd/README.md`](../.sdd/README.md) — specification index
- [`.sdd/DEVELOPMENT_GUIDELINES.md`](../.sdd/DEVELOPMENT_GUIDELINES.md) — coding conventions
- [`.sdd/PROJECT_CONTEXT.md`](../.sdd/PROJECT_CONTEXT.md) — product scope
- [`.sdd/SYSTEM_ARCHITECTURE.md`](../.sdd/SYSTEM_ARCHITECTURE.md) — architecture
