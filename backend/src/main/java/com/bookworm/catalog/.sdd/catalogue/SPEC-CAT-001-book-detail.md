# SPEC-CAT-001: Book Detail

## 1. Specification Metadata

- Specification ID: SPEC-CAT-001
- Feature Name: Book Detail
- Domain: CAT
- Version: 1.0
- Status: Implemented
- Priority: Critical
- Related Specifications: SPEC-CAT-005, SPEC-SEARCH-005, SPEC-WISH-004, SPEC-REV-001, SPEC-UI-005
- Related Tasks: TASK-CAT-001

## 2. Purpose

Returns the full information for one active book identified by slug, including author, publisher, categories, pricing, stock, an optional delivery date and the caller's wishlist flag.

## 3. Scope

### In Scope
- `GET /api/v1/books/{slug}`.
- Optional `pin` for the delivery-date estimate.
- `isWishlisted` flag for signed-in callers.

### Out of Scope
- Reviews (SPEC-REV-001).
- Related books (SPEC-CAT-005).

## 4. Functional Requirements

- **FR-CAT-001.1** — The system shall expose `GET /api/v1/books/{slug}` returning `BookDetailResponse` for an active book.
- **FR-CAT-001.2** — The system shall return 404 when no active book has the slug.
- **FR-CAT-001.3** — When `pin` is provided the system shall compute `deliveryDate` from the shipping rate for the pin (SPEC-SHIP-001).
- **FR-CAT-001.4** — When the request carries a valid JWT the system shall set `isWishlisted` according to the user's wishlist; otherwise it shall be false.

## 5. Business Rules

- **BR-CAT-001.1** — Only books with `is_active = true` are returned (`findBySlugAndActiveTrue`).

## 6. User Workflow

1. User clicks a book card.
2. Frontend routes to `/books/:slug`.
3. `ProductDetailPage` calls `catalogApi.getBookBySlug(slug, pin)`.
4. Backend loads the book, computes delivery date and wishlist flag.
5. Page renders cover, description, price, rating, stock status, related reads and reviews.

## 7. API Specification

### GET `/api/v1/books/{slug}`
- Controller method: `CatalogController.getBook`
- Authentication: Public (GET `/api/v1/books/**` permitAll); a Bearer token, when sent, enables `isWishlisted`
- Request headers: None specific
- Request: Path `slug`; optional query `pin`
- Response: `BookDetailResponse{id, title, slug, author, publisher, description, longDescription, pullQuote, isbn, format, language, categories, price, mrp, coverImageUrl, accentColour, averageRating, copiesSold, stockQuantity, publishedDate, deliveryDate, isWishlisted}`
- Status codes: 200; 404 book not found
- Validation: None declared

## 8. Data Model

Entity `Book` → `books` (unique `slug`, `format` CHECK PAPERBACK/HARDCOVER/EBOOK, `stock_quantity >= 0`, `average_rating` 0-5, `is_active`); joins `authors`, `publishers`, `book_categories`/`categories`.

## 9. Frontend Integration

`ProductDetailPage` renders the detail and offers add-to-cart, wishlist toggle, author follow, reviews and related reads.

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — Public catalogue endpoints under `/api/v1`.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — Catalogue queries, mapping to DTOs.
- `backend/src/main/java/com/bookworm/catalog/entity/Book.java` — JPA entity (extends `AuditableEntity`).
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — `findBySlugAndActiveTrue`.
- `backend/src/main/java/com/bookworm/catalog/dto/BookDetailResponse.java` — Response record.
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java` — Delivery date calculation.

## 11. Error Handling

Unknown or inactive slug → 404 "Book not found: {slug}".

## 12. Security Considerations

Public read. Wishlist flag is derived only from the authenticated principal.

## 13. Acceptance Criteria

GIVEN an active book with slug "the-art-of-focus"
WHEN GET /api/v1/books/the-art-of-focus is called
THEN a 200 response with the book detail is returned

GIVEN a deactivated or unknown slug
WHEN GET /api/v1/books/{slug} is called
THEN a 404 problem response is returned

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-SHIP-001
- SPEC-WISH-004

## 16. Traceability

- Specification ID: SPEC-CAT-001
- Requirement IDs: FR-CAT-001.1, FR-CAT-001.2, FR-CAT-001.3, FR-CAT-001.4, BR-CAT-001.1
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/entity/Book.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`; `backend/src/main/java/com/bookworm/catalog/dto/BookDetailResponse.java`; `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java`
- Frontend source files: `frontend/src/features/product/ProductDetailPage.tsx`; `frontend/src/api/catalog.ts`; `frontend/src/types/index.ts`
- API endpoints: `GET /api/v1/books/{slug}` → `CatalogController#getBook`
- Entities and tables: `Book` → `books` (V1__schema.sql; seed V3__seed_data.sql); `Author` → `authors` (V1__schema.sql); `Publisher` → `publishers` (V1__schema.sql); `Category` → `categories, book_categories` (V1__schema.sql; V2__reference_data.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- The `slug` path pattern shares the `/books/{x}` shape with `/books/{id}/related`; the numeric id route is distinguished by its trailing `/related` segment.
- Seeded book data in V3 contains mojibake characters in some pull quotes (data-quality observation).
