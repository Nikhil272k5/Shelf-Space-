# ShelfSpace — E-Bookstore

A production-shaped fullstack e-commerce bookstore. Books, authors, carts, orders, payments, wishlists and personalised recommendations — all in one runnable stack.

[![CI](https://github.com/your-org/shelfspace/actions/workflows/ci.yml/badge.svg)](https://github.com/your-org/shelfspace/actions/workflows/ci.yml)

## Stack

| Layer | Technology |
|---|---|
| Backend | Java 17, Spring Boot 3.3.x, PostgreSQL 16, Flyway |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| Tests | JUnit 5, Testcontainers, Vitest, Playwright |
| Infra | Docker Compose |

## Quick Start

```bash
cp .env.example .env          # fill in any local overrides
./run.sh                       # starts Postgres, backend :8080, frontend :5173
```

On Windows: `run.bat`

Both scripts check for Java 17+, Node 18+, and Docker. If Docker is absent they fall back to a local PostgreSQL instance, and if that is unavailable they start the backend on the embedded H2 profile.

## URLs

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8080 |
| Swagger UI | http://localhost:8080/swagger-ui.html |
| Health check | http://localhost:8080/actuator/health |

## Demo Credentials

| Email | Password | Role | Notes |
|---|---|---|---|
| admin@shelfspace.in | Admin@123 | ADMIN | Full admin access |
| priya@example.com | Priya@123 | CUSTOMER | 6 orders, 340 gift points |
| arun@example.com | Arun@123 | CUSTOMER | 2 orders |
| newuser@example.com | NewUser@123 | CUSTOMER | No order history |

**Test card (decline):** `4000 0000 0000 0002` — any future expiry, any CVV.

## Documentation

- [Architecture](docs/01-architecture.md)
- [Data Model](docs/02-data-model.md)
- [API Guide](docs/03-api-guide.md)
- [Frontend Guide](docs/04-frontend-guide.md)
- [Local Setup](docs/05-local-setup.md)
- [Cloud Deployment](docs/06-cloud-deployment.md)
- [Test Plan](docs/07-test-plan.md)
- [Demo Script](docs/08-demo-script.md)
- [Design System](docs/09-design-system.md)
