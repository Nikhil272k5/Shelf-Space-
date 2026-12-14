#!/usr/bin/env bash
set -euo pipefail

RED='\033[0;31m'; YELLOW='\033[1;33m'; GREEN='\033[0;32m'; RESET='\033[0m'

info()    { echo -e "${GREEN}[shelfspace]${RESET} $*"; }
warn()    { echo -e "${YELLOW}[shelfspace]${RESET} $*"; }
die()     { echo -e "${RED}[shelfspace] ERROR:${RESET} $*" >&2; exit 1; }

require_java() {
    if ! command -v java &>/dev/null; then
        die "Java 17+ is required. Install from https://adoptium.net/ or run: sudo apt install openjdk-17-jdk"
    fi
    JAVA_VER=$(java -version 2>&1 | awk -F '"' '/version/ {print $2}' | cut -d. -f1)
    [[ "$JAVA_VER" -ge 17 ]] || die "Java 17+ required; found version $JAVA_VER"
    info "Java $JAVA_VER detected"
}

require_node() {
    if ! command -v node &>/dev/null; then
        die "Node 18+ is required. Install from https://nodejs.org/ or run: nvm install 20"
    fi
    NODE_VER=$(node --version | tr -d 'v' | cut -d. -f1)
    [[ "$NODE_VER" -ge 18 ]] || die "Node 18+ required; found $NODE_VER"
    info "Node $NODE_VER detected"
}

require_java
require_node

[[ -f .env ]] || { warn ".env not found — copying .env.example"; cp .env.example .env; }
source .env

USE_DOCKER=false
if command -v docker &>/dev/null && docker info &>/dev/null 2>&1; then
    USE_DOCKER=true
    info "Docker detected — starting database container"
    docker compose up -d db
    info "Waiting for PostgreSQL to be healthy…"
    for i in $(seq 1 30); do
        docker compose exec db pg_isready -U "${POSTGRES_USER:-shelfspace}" -d "${POSTGRES_DB:-shelfspace}" &>/dev/null && break
        sleep 2
    done
else
    warn "Docker not available — falling back to local PostgreSQL (or H2 if Postgres absent)"
    if command -v psql &>/dev/null; then
        info "Using local PostgreSQL"
        export SPRING_PROFILES_ACTIVE="local"
    else
        warn "PostgreSQL not found — starting backend with embedded H2 profile (demo only)"
        export SPRING_PROFILES_ACTIVE="h2"
    fi
fi

cd frontend
if [[ ! -d node_modules ]]; then
    info "Installing frontend dependencies…"
    npm ci
fi
if [[ ! -f public/covers/the-art-of-focus.svg ]]; then
    info "Generating book covers, author portraits and backdrops…"
    node scripts/generate-covers.mjs
fi
cd ..

info "Building backend…"
cd backend
./mvnw -q clean package -DskipTests
BACKEND_JAR=$(ls target/shelfspace-*.jar target/bookworm-*.jar 2>/dev/null | head -1)
[[ -n "$BACKEND_JAR" ]] || die "Backend JAR not found after build"
info "Starting backend on :8080 (profile: ${SPRING_PROFILES_ACTIVE:-docker})"
java -jar "$BACKEND_JAR" \
    --spring.profiles.active="${SPRING_PROFILES_ACTIVE:-docker}" \
    --server.port=8080 &
BACKEND_PID=$!
cd ..

info "Starting frontend on :5173…"
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

cleanup() {
    info "Shutting down…"
    kill "$BACKEND_PID" "$FRONTEND_PID" 2>/dev/null || true
    [[ "$USE_DOCKER" == "true" ]] && docker compose stop db
}
trap cleanup EXIT INT TERM

info "Waiting for backend health check…"
for i in $(seq 1 30); do
    curl -sf http://localhost:8080/actuator/health &>/dev/null && break
    sleep 3
done

echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}"
echo -e "${GREEN}  ShelfSpace is running${RESET}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}"
echo "  App        →  http://localhost:5173"
echo "  API        →  http://localhost:8080"
echo "  Swagger    →  http://localhost:8080/swagger-ui.html"
echo ""
echo "  Demo users:"
echo "    admin@shelfspace.in / Admin@123   (ADMIN)"
echo "    priya@example.com   / Priya@123   (CUSTOMER, 6 orders)"
echo "    arun@example.com    / Arun@123    (CUSTOMER, 2 orders)"
echo "    newuser@example.com / NewUser@123 (CUSTOMER, no history)"
echo ""
echo "  Decline card: 4000 0000 0000 0002"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${RESET}"

wait "$BACKEND_PID"
