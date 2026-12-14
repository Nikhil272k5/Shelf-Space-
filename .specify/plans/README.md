# Plans

This directory contains Plan documents for the ShelfSpace project.

A **Plan** describes the design and implementation strategy for a new feature or
significant change. Plans are larger in scope than a single specification —
they coordinate multiple specs and tasks.

## Naming Convention

```
PLAN-<NNN>-<slug>.md
```

Example: `PLAN-001-wishlist-social-sharing.md`

## Template

Use `.specify/templates/PLAN.md` as the starting point for every new plan.

## Index

| Plan ID | Title | Status | Related Specs |
|---|---|---|---|
| *(no plans yet)* | | | |

---

Plans are created when a feature requires:
- Changes across multiple backend domains,
- A new database schema and migration,
- New frontend pages and API client code, and/or
- A phased rollout or backward-compatibility concern.

For smaller, self-contained changes a specification + task pair is sufficient.
