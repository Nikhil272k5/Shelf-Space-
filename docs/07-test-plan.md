# Test Plan & Verification Strategy — ShelfSpace

## 1. Testing Pyramid

```mermaid
graph TD
    E2E[End-to-End Playwright Tests]
    INT[Integration Tests Testcontainers / SpringBootTest]
    UNIT[Unit Tests JUnit 5 / Vitest / RTL]
    E2E --> INT --> UNIT
```

## 2. Backend Test Coverage

- **Unit Tests:**
  - `PricingServiceTest`: Verifies subtotal calculations, coupon eligibility, gift points 20% capping, and GST tax computation.
  - `PaymentServiceTest`: Verifies idempotency deduplication and payment method execution.
- **Integration Tests:**
  - `BookwormApplicationTests`: Verifies full application context bootstrap and repository health.
  - Testcontainers verification against live PostgreSQL instance.

## 3. Frontend Test Coverage

- **Component Tests (`Vitest` + `React Testing Library`):**
  - Stepper interaction and limit boundaries.
  - Star rating component interactive and display modes.
  - Filter and search state propagation.
- **End-to-End Tests (`Playwright`):**
  - Full guest cart-to-order flow.
  - User login, wishlist toggle, and follow writer flow.
  - Order cancellation verification within 48h.

## 4. Running the Test Suite

```bash
# Backend tests
cd backend
./mvnw test

# Frontend tests
cd frontend
npm run test
npm run typecheck
```
