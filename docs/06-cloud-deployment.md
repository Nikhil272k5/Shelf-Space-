# Cloud Deployment Guide — ShelfSpace

## Container Architecture

Both backend and frontend are containerized and ready for orchestration via Kubernetes / OpenShift / Docker Compose.

### Backend Dockerfile
- Base image: Minimal JDK 17 Alpine or Red Hat UBI minimal runtime.
- Multi-stage build generates optimized Spring Boot fat JAR.
- Non-root user execution (`USER 1001`).

### Frontend Dockerfile
- Multi-stage build with Node 18 generating static bundle.
- Deployed on lightweight Nginx Alpine container serving static files with SPA routing fallback.

---

## Production Deployment via Docker Compose

```bash
docker compose up -d --build
```

Services started:
- `postgres`: Port 5432 with health check and persistent volumes.
- `backend`: Port 8080 connected to Postgres with automatic Flyway migration.
- `frontend`: Port 80 with reverse proxy to backend `/api`.

---

## Environment Configuration

| Variable | Description | Default |
|---|---|---|
| `SPRING_PROFILES_ACTIVE` | Active profile | `local` / `docker` |
| `SPRING_DATASOURCE_URL` | PostgreSQL JDBC URL | `jdbc:postgresql://postgres:5432/shelfspace` |
| `SHELFSPACE_JWT_SECRET` | 256-bit secret key for JWT signing | Set in production |
| `VITE_API_BASE_URL` | Frontend API URL | `/api/v1` |
