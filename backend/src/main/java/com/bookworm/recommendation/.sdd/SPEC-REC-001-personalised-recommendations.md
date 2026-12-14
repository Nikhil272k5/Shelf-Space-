# SPEC-REC-001: Personalised Recommendations

## 1. Specification Metadata

- Specification ID: SPEC-REC-001
- Feature Name: Personalised Recommendations
- Domain: REC
- Version: 1.0
- Status: Implemented
- Priority: Medium
- Related Specifications: SPEC-REC-004, SPEC-ORDER-002, SPEC-REV-003
- Related Tasks: TASK-REC-001

## 2. Purpose

Suggests books based on the categories and authors in the user's order history.

## 3. Scope

### In Scope
- `GET /api/v1/recommendations/for-me`.

### Out of Scope
- Bestsellers and new launches (SPEC-REC-002/003).
- Frontend wiring (SPEC-REC-004).

## 4. Functional Requirements

- **FR-REC-001.1** — The system shall expose `GET /api/v1/recommendations/for-me` with `size` (default 10) and optional `pin`.
- **FR-REC-001.2** — For an anonymous caller, an unknown user, a user with no orders, or an order history without categories the system shall return the top-rated books (`averageRating` desc, then `copiesSold` desc, active only).
- **FR-REC-001.3** — Otherwise the system shall read up to 50 most recent orders, collect the book ids, category ids and author ids of their items, fetch up to `size × 5` active candidates in those categories that are not already ordered (ordered by rating), score them and return the best `size`.
- **FR-REC-001.4** — Score = `categoryOverlap × 40 + authorMatch × 30 + averageRating × 10 + ln(1 + copiesSold) × 5`, where `categoryOverlap` is the share of the candidate's categories found in the user's categories and `authorMatch` is 1 if the author appears in the history.
- **FR-REC-001.5** — When `pin` is given each result shall carry a delivery date string for that PIN.

## 5. Business Rules

- **BR-REC-001.1** — Only already-ordered books are excluded; the class Javadoc also claims that out-of-stock books and books in the cart are excluded, but no such filter exists in the code (D-22).
- **BR-REC-001.2** — A candidate with no categories would cause a division by zero (`NaN`); candidates are selected by category join so this cannot occur through the query `[NOT VERIFIED IN SOURCE CODE: runtime]`.
- **BR-REC-001.3** — Orders of any status, including CANCELLED, contribute to the history.

## 6. User Workflow

1. Home page requests recommendations.
2. Backend builds the fingerprint, scores candidates and returns the list.

## 7. API Specification

### GET `/api/v1/recommendations/for-me?size=&pin=`
- Controller method: `RecommendationController.recommendForMe`
- Authentication: Public (permitAll GET); personalised only when a valid JWT is sent
- Request headers: None specific
- Request: None
- Response: `BookSummaryResponse[]`
- Status codes: 200
- Validation: None declared

## 8. Data Model

Reads `orders`, `order_items`, `books`, `book_categories`.

## 9. Frontend Integration

See SPEC-REC-004.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java` — Endpoints under `/api/v1/recommendations`.
- `backend/src/main/java/com/bookworm/recommendation/service/RecommendationService.java` — Recommendation logic.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — JPQL queries `findTopBestsellers`, `findNewLaunches`, `findTopRated`, `findByCategoriesExcluding`.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — `toSummary`, `deliveryDateFor`.
- `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java` — `findByUserOrderByPlacedAtDesc`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a user whose history contains books of category X
WHEN GET /api/v1/recommendations/for-me is called
THEN books of category X that the user has not ordered are returned, highest score first

GIVEN an anonymous request
WHEN the call is made
THEN the top-rated books are returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-ORDER-002
- SPEC-REV-003

## 16. Traceability

- Specification ID: SPEC-REC-001
- Requirement IDs: FR-REC-001.1, FR-REC-001.2, FR-REC-001.3, FR-REC-001.4, FR-REC-001.5, BR-REC-001.1, BR-REC-001.2, BR-REC-001.3
- Backend source files: `backend/src/main/java/com/bookworm/recommendation/controller/RecommendationController.java`; `backend/src/main/java/com/bookworm/recommendation/service/RecommendationService.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/order/repository/OrderRepository.java`
- Frontend source files: None
- API endpoints: `GET /api/v1/recommendations/for-me` → `RecommendationController#recommendForMe`
- Entities and tables: `Book` → `books` (V1__schema.sql); `Order` → `orders` (V1__schema.sql); `OrderItem` → `order_items` (V1__schema.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- No automated test.
- Scores are computed in memory over the candidate list.
