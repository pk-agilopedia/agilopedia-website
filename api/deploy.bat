@echo off
REM Agilopedia Docker Deployment Script for Windows
setlocal EnableDelayedExpansion

echo 🚀 Starting Agilopedia deployment...

REM Check if .env file exists
if not exist .env (
    echo ❌ Error: .env file not found!
    echo 📝 Please create .env file from .env.example and fill in your values
    exit /b 1
)

echo ✅ Environment file found

REM Pull latest code (if in git repo)
if exist .git (
    echo 📥 Pulling latest code...
    git pull origin main
)

REM Build and start services
echo 🐳 Building and starting Docker containers...
docker-compose down --remove-orphans
docker-compose build --no-cache
docker-compose up -d

REM Wait for database to be ready
echo ⏳ Waiting for database to be ready...
timeout /t 10 /nobreak >nul

REM Run database migrations and static data setup
echo 🗄️ Setting up database and loading static data...
docker-compose exec -T api python setup_db.py

REM Check services health
echo 🏥 Checking services health...
timeout /t 5 /nobreak >nul

echo 📊 Running services:
docker-compose ps

echo.
echo 🎉 Deployment completed successfully!
echo 🌐 API available at: http://localhost/api
echo 📚 API documentation: http://localhost/api
echo.
echo 📝 View logs with: docker-compose logs -f
echo 🛑 Stop services with: docker-compose down

pause 