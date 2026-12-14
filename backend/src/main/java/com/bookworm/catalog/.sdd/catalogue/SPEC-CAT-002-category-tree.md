# SPEC-CAT-002: Category Tree

## 1. Specification Metadata

- Specification ID: SPEC-CAT-002
- Feature Name: Category Tree
- Domain: CAT
- Version: 1.0
- Status: Implemented
- Priority: High
- Related Specifications: SPEC-SEARCH-002, SPEC-UI-004
- Related Tasks: TASK-CAT-002

## 2. Purpose

Provides the hierarchical category list used for navigation and filtering.

## 3. Scope

### In Scope
- `GET /api/v1/categories`.

### Out of Scope
- Filtering books by category (SPEC-SEARCH-002).

## 4. Functional Requirements

- **FR-CAT-002.1** — The system shall expose `GET /api/v1/categories` returning root categories with nested `children`.
- **FR-CAT-002.2** — The system shall order root categories by `sort_order`.
- **FR-CAT-002.3** — The seeded reference data shall contain 2 root categories and 22 child categories (V2).

## 5. Business Rules

- None identified in source code beyond the functional requirements above.

## 6. User Workflow

1. Page loads (Home, Catalogue).
2. `Sidebar` / filter components call `catalogApi.getCategories`.
3. Tree is displayed; selection navigates to `/catalogue/:categorySlug` or sets `categoryId`.

## 7. API Specification

### GET `/api/v1/categories`
- Controller method: `CatalogController.listCategories`
- Authentication: Public
- Request headers: None specific
- Request: None
- Response: `CategorySummaryResponse[]{id, name, slug, children[]}`
- Status codes: 200
- Validation: None declared

## 8. Data Model

Entity `Category` → `categories` (self-reference `parent_id` ON DELETE SET NULL, unique `slug`, `sort_order`). Query `findAllWithParents` fetches parents.

## 9. Frontend Integration

`Sidebar` and `CataloguePage` consume the tree.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — Public catalogue endpoints under `/api/v1`.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — Catalogue queries, mapping to DTOs.
- `backend/src/main/java/com/bookworm/catalog/entity/Category.java` — JPA entity.
- `backend/src/main/java/com/bookworm/catalog/repository/CategoryRepository.java` — `findAllWithParents`.
- `backend/src/main/java/com/bookworm/catalog/dto/CategorySummaryResponse.java` — Response record.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

Public read.

## 13. Acceptance Criteria

GIVEN seeded reference data
WHEN GET /api/v1/categories is called
THEN root categories are returned with their children nested

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- None

## 16. Traceability

- Specification ID: SPEC-CAT-002
- Requirement IDs: FR-CAT-002.1, FR-CAT-002.2, FR-CAT-002.3
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/entity/Category.java`; `backend/src/main/java/com/bookworm/catalog/repository/CategoryRepository.java`; `backend/src/main/java/com/bookworm/catalog/dto/CategorySummaryResponse.java`
- Frontend source files: `frontend/src/components/Sidebar.tsx`; `frontend/src/features/catalogue/CataloguePage.tsx`; `frontend/src/api/catalog.ts`
- API endpoints: `GET /api/v1/categories` → `CatalogController#listCategories`
- Entities and tables: `Category` → `categories` (V1__schema.sql; V2__reference_data.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The tree is built from only two levels (roots and their children) by grouping on parent id; deeper nesting is supported by the recursive builder but is not present in seed data `[NOT VERIFIED IN SOURCE CODE]`.
- The H2 seeder defines its own category set which differs from V2.
