@echo off
setlocal enabledelayedexpansion

echo [shelfspace] Checking prerequisites...

where java >nul 2>&1
if %errorlevel% neq 0 (
    echo [shelfspace] ERROR: Java 17+ is required.
    echo            Install from https://adoptium.net/
    exit /b 1
)
for /f "tokens=3" %%v in ('java -version 2^>^&1 ^| findstr /i "version"') do (
    set JAVA_VER=%%v
    set JAVA_VER=!JAVA_VER:"=!
    for /f "delims=." %%m in ("!JAVA_VER!") do set JAVA_MAJOR=%%m
)
if !JAVA_MAJOR! LSS 17 (
    echo [shelfspace] ERROR: Java 17+ required; found !JAVA_VER!
    exit /b 1
)
echo [shelfspace] Java !JAVA_MAJOR! detected

where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [shelfspace] ERROR: Node 18+ is required.
    echo            Install from https://nodejs.org/
    exit /b 1
)
echo [shelfspace] Node detected

if not exist .env (
    echo [shelfspace] .env not found - copying .env.example
    copy .env.example .env
)

set USE_DOCKER=0
where docker >nul 2>&1
if %errorlevel% equ 0 (
    docker info >nul 2>&1
    if !errorlevel! equ 0 (
        set USE_DOCKER=1
        echo [shelfspace] Docker detected - starting database container
        docker compose up -d db
        echo [shelfspace] Waiting for PostgreSQL...
        timeout /t 10 /nobreak >nul
    )
)

cd frontend
if not exist node_modules (
    echo [shelfspace] Installing frontend dependencies...
    call npm ci
)
if not exist public\covers\the-art-of-focus.svg (
    echo [shelfspace] Generating book covers...
    node scripts\generate-covers.mjs
)
cd ..

echo [shelfspace] Stopping any previous backend/frontend still running...
for %%p in (8080 5173 5174 5175) do (
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr /R /C:":%%p .*LISTENING"') do (
        taskkill /F /T /PID %%a >nul 2>&1
    )
)
timeout /t 2 /nobreak >nul

echo [shelfspace] Building backend...
cd backend
call mvnw.cmd -q clean package -DskipTests
for %%f in (target\shelfspace-*.jar target\bookworm-*.jar) do set BACKEND_JAR=%%f
if "!BACKEND_JAR!"=="" (
    echo [shelfspace] ERROR: Backend JAR not found
    exit /b 1
)
echo [shelfspace] Starting backend on :8080
if !USE_DOCKER! equ 0 (
    start "shelfspace-backend" java -Dspring.profiles.active=h2 -jar "!BACKEND_JAR!" --server.port=8080
) else (
    start "shelfspace-backend" java -jar "!BACKEND_JAR!" --server.port=8080
)
cd ..

echo [shelfspace] Starting frontend on :5173
cd frontend
start "shelfspace-frontend" cmd /c npm run dev
cd ..

echo.
echo =====================================================================
echo   ShelfSpace is starting. Wait ~15 seconds then open:
echo   App     -^>  http://localhost:5173
echo   API     -^>  http://localhost:8080
echo   Swagger -^>  http://localhost:8080/swagger-ui.html
echo.
echo   admin@bookworm.in   / Admin@123
echo   priya@example.com   / Priya@123
echo   arun@example.com    / Arun@123
echo   newuser@example.com / NewUser@123
echo.
echo   Decline card: 4000 0000 0000 0002
echo =====================================================================
