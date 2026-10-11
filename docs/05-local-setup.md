# Local Setup Guide — ShelfSpace

## Prerequisites

- **Java:** JDK 17 or higher
- **Node.js:** v18.0.0 or higher
- **Docker:** (Optional) for running PostgreSQL 16 container, or run against embedded H2

## Quick Start (Automated)

### Windows
```cmd
run.bat
```

### Linux / macOS
```bash
cp .env.example .env
chmod +x run.sh
./run.sh
```

---

## Manual Step-by-Step Setup

### 1. Database Setup
Option A (Docker):
```bash
docker compose up -d postgres
```

Option B (H2 in-memory):
The backend includes an embedded H2 configuration. Run with `--spring.profiles.active=h2`.

### 2. Backend Startup
```bash
cd backend
./mvnw spring-boot:run
```
Backend starts on `http://localhost:8080`.
Flyway migrations `V1`, `V2`, `V3` run automatically to seed books, authors, and users.

### 3. Frontend Startup
```bash
cd frontend
npm install
npm run dev
```
Frontend starts on `http://localhost:5173`.
