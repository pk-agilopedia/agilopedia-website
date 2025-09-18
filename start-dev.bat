@echo off
REM Agilopedia Development Startup Script for Windows
REM This script helps you start the entire application stack locally

echo [INFO] Starting Agilopedia Development Environment...

REM Check if .env file exists
if not exist .env (
    echo [WARN] No .env file found. Creating one from template...
    copy env.local.example .env
    echo [OK] Created .env file from template. You may want to review and update the values.
)

REM Check if ports are available
echo [INFO] Checking if ports are available...
netstat -an | findstr ":3307 " >nul
if %errorlevel% equ 0 (
    echo [WARN] Port 3307 is already in use. This might cause issues.
    echo [INFO] You may need to stop other services using this port.
)

netstat -an | findstr ":5000 " >nul
if %errorlevel% equ 0 (
    echo [WARN] Port 5000 is already in use. This might cause issues.
)

netstat -an | findstr ":3000 " >nul
if %errorlevel% equ 0 (
    echo [WARN] Port 3000 is already in use. This might cause issues.
)

echo.

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Docker is not running. Please start Docker Desktop and try again.
    pause
    exit /b 1
)

REM Build and start database first
echo [INFO] Starting database service...
docker-compose up --build -d db
if %errorlevel% neq 0 (
    echo [ERROR] Failed to start database. Check the logs above for details.
    pause
    exit /b 1
)

REM Wait for database to be ready
echo [INFO] Waiting for database to be ready...
timeout /t 10 /nobreak >nul

REM Check if this is first deployment (no tables exist)
echo [INFO] Checking database initialization status...
docker-compose exec -T db mysql -u agilopedia_user -pdevpassword123 agilopedia_dev -e "SHOW TABLES;" > temp_tables.txt 2>nul
if %errorlevel% neq 0 (
    echo [INFO] Database not accessible yet, waiting longer...
    timeout /t 10 /nobreak >nul
    docker-compose exec -T db mysql -u agilopedia_user -pdevpassword123 agilopedia_dev -e "SHOW TABLES;" > temp_tables.txt 2>nul
)

findstr /C:"user" temp_tables.txt >nul 2>nul
if errorlevel 1 (
    echo [INFO] First deployment detected - will initialize database tables
    set "FIRST_DEPLOYMENT=true"
) else (
    echo [INFO] Existing database detected - will skip table creation
    set "FIRST_DEPLOYMENT=false"
)
del temp_tables.txt >nul 2>&1

REM Start API with appropriate initialization
if "%FIRST_DEPLOYMENT%"=="true" goto start_api_first
if "%FIRST_DEPLOYMENT%"=="false" goto start_api_existing

:start_api_first
echo [INFO] Starting API with database initialization...
docker-compose up --build -d api
goto check_api_start

:start_api_existing
echo [INFO] Starting API with existing database...
docker-compose up -d api
goto check_api_start

:check_api_start
if %errorlevel% neq 0 (
    echo [ERROR] Failed to start API service. Check the logs above for details.
    echo [INFO] Common issues:
    echo    - Port conflicts on port 5000
    echo    - Database connection issues
    echo    - Docker not running
    echo.
    echo [INFO] Try these solutions:
    echo    - Stop other services using port 5000
    echo    - Run: docker-compose down
    echo    - Check: docker-compose logs api
    pause
    exit /b 1
)

REM Wait for API to initialize
if "%FIRST_DEPLOYMENT%"=="true" goto wait_first
if "%FIRST_DEPLOYMENT%"=="false" goto wait_existing

:wait_first
echo [INFO] Waiting for database initialization to complete...
timeout /t 20 /nobreak >nul
goto continue_startup

:wait_existing
echo [INFO] Waiting for API to start...
timeout /t 10 /nobreak >nul
goto continue_startup

:continue_startup

REM Start UI service
echo [INFO] Starting UI service...
docker-compose up -d ui
if %errorlevel% neq 0 (
    echo [ERROR] Failed to start UI service.
    pause
    exit /b 1
)

REM Wait for UI to be ready
echo [INFO] Waiting for UI to be ready...
timeout /t 10 /nobreak >nul

REM Check service health
echo [INFO] Checking service health...

REM Check API (try multiple times)
set /a api_attempts=0

:check_api
set /a api_attempts+=1
curl -f http://localhost:5000/api >nul 2>&1
if %errorlevel% equ 0 goto api_success
if %api_attempts% lss 3 goto api_retry
echo [WARN] API might still be starting up or having issues...
goto check_ui

:api_retry
echo [INFO] API not ready yet, waiting 5 seconds... ^(attempt %api_attempts%/3^)
timeout /t 5 /nobreak >nul
goto check_api

:api_success
echo [OK] API is running at http://localhost:5000

REM Check UI (try multiple times)
:check_ui
set /a ui_attempts=0

:check_ui_loop
set /a ui_attempts+=1
curl -f http://localhost:3000 >nul 2>&1
if %errorlevel% equ 0 goto ui_success
if %ui_attempts% lss 3 goto ui_retry
echo [WARN] UI might still be starting up or having issues...
goto health_done

:ui_retry
echo [INFO] UI not ready yet, waiting 5 seconds... ^(attempt %ui_attempts%/3^)
timeout /t 5 /nobreak >nul
goto check_ui_loop

:ui_success
echo [OK] UI is running at http://localhost:3000

:health_done

echo.
echo [SUCCESS] Development environment is starting up!
echo.
echo [INFO] Access your application:
echo    - Frontend (UI): http://localhost:3000
echo    - Backend (API): http://localhost:5000
echo    - API Documentation: http://localhost:5000
echo    - Database: localhost:3307 (user: agilopedia_user, password: devpassword123)
echo.
echo [INFO] Useful commands:
echo    - View logs: docker-compose logs -f
echo    - Stop services: docker-compose down
echo    - Restart services: docker-compose restart
echo    - Rebuild and restart: docker-compose up --build -d
echo.
echo [INFO] Development tips:
echo    - Code changes in ./ui/src will hot-reload in the browser
echo    - Code changes in ./api/app will require container restart
echo    - Database data persists in Docker volumes
echo.
pause
