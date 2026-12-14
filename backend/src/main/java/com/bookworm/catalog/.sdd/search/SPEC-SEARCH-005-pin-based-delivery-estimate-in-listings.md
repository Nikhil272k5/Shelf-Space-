# SPEC-SEARCH-005: PIN-Based Delivery Date in Listings

## 1. Specification Metadata

- Specification ID: SPEC-SEARCH-005
- Feature Name: PIN-Based Delivery Date in Listings
- Domain: SEARCH
- Version: 1.0
- Status: Implemented
- Priority: Low
- Related Specifications: SPEC-SHIP-001, SPEC-CAT-001
- Related Tasks: TASK-SEARCH-005

## 2. Purpose

Attaches an estimated delivery date to each book in listings and detail when a delivery PIN is supplied.

## 3. Scope

### In Scope
- Optional `pin` query parameter on `GET /books`, `GET /books/{slug}` and the recommendation endpoints.

### Out of Scope
- Shipping rate lookup logic (SPEC-SHIP-001).

## 4. Functional Requirements

- **FR-SEARCH-005.1** — When `pin` is not null the system shall compute `deliveryDate` using `ShippingService.deliveryDate(rate.etaDays)` and format it as "EEE, d MMM".
- **FR-SEARCH-005.2** — When `pin` is absent `deliveryDate` shall be null.

## 5. Business Rules

- **BR-SEARCH-005.1** — Delivery date skips Sundays when adding ETA days (see SPEC-SHIP-001).

## 6. User Workflow

1. A client passes `pin`.
2. Backend finds the shipping rate for the PIN prefix and computes the date once.
3. The same date is attached to every item in the response.

## 7. API Specification

### GET `/api/v1/books`
- Controller method: `CatalogController.listBooks`
- Authentication: Public (GET `/api/v1/books/**` permitAll)
- Request headers: None specific
- Request: Query: `q`, `categoryId`, `publisherId`, `language`, `format`, `minPrice`, `maxPrice`, `sort` (default RELEVANCE), `page` (default 0), `size` (default 12), `pin`
- Response: Spring `Page<BookSummaryResponse>` JSON (`content`, `totalElements`, `totalPages`, `number`, `size`, ...)
- Status codes: 200; 500 for an unknown `format` value (IllegalArgumentException via catch-all handler)
- Validation: None declared

## 8. Data Model

Reads `shipping_rates`.

## 9. Frontend Integration

`catalogApi.getBooks` and `getBookBySlug` accept `pin`; whether a page currently supplies a pin to listings is `[NOT VERIFIED IN SOURCE CODE]` (`CataloguePage` does not pass it).

## 10. Backend Implementation Mapping

- `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java` — `listBooks` request mapping and defaults.
- `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java` — `searchBooks`, `resolveSort`, `emptyToNull`.
- `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java` — JPQL `search` query.
- `backend/src/main/java/com/bookworm/catalog/dto/BookSummaryResponse.java` — Result item record.
- `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java` — `rateForPin`, `deliveryDate`, `formatDeliveryDate`.

## 11. Error Handling

No feature-specific error scenarios beyond those mapped by SPEC-FOUND-003.

## 12. Security Considerations

No feature-specific security mechanism beyond the global rules in SPEC-SEC-001.

## 13. Acceptance Criteria

GIVEN a valid pin with a configured rate
WHEN GET /api/v1/books?pin=560001 is called
THEN every item carries a non-null deliveryDate string

## 14. Existing Test Coverage

- None verified. No automated test in the repository exercises this specification.

## 15. Dependencies

- SPEC-SHIP-001

## 16. Traceability

- Specification ID: SPEC-SEARCH-005
- Requirement IDs: FR-SEARCH-005.1, FR-SEARCH-005.2, BR-SEARCH-005.1
- Backend source files: `backend/src/main/java/com/bookworm/catalog/controller/CatalogController.java`; `backend/src/main/java/com/bookworm/catalog/service/CatalogService.java`; `backend/src/main/java/com/bookworm/catalog/repository/BookRepository.java`; `backend/src/main/java/com/bookworm/catalog/dto/BookSummaryResponse.java`; `backend/src/main/java/com/bookworm/shipping/service/ShippingService.java`
- Frontend source files: `frontend/src/api/catalog.ts`
- API endpoints: `GET /api/v1/books` → `CatalogController#listBooks`
- Entities and tables: `ShippingRate` → `shipping_rates` (V1__schema.sql; V2__reference_data.sql)
- Test files: None verified

## 17. Current Implementation Status

Implemented.

## 18. Constraints and Limitations

- A non-numeric or short PIN is not validated on this endpoint `[NOT VERIFIED IN SOURCE CODE]`.
- If no default shipping rate exists, rate lookup throws `IllegalStateException` (500).
