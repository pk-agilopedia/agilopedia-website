#!/bin/bash

# Agilopedia Docker Deployment Script
set -e

echo "🚀 Starting Agilopedia deployment..."

# Check if .env file exists
if [ ! -f .env ]; then
    echo "❌ Error: .env file not found!"
    echo "📝 Please create .env file from .env.example and fill in your values"
    exit 1
fi

# Load environment variables
source .env

# Validate required environment variables
required_vars=("SECRET_KEY" "JWT_SECRET_KEY" "DB_PASSWORD" "EMAIL_PASSWORD")
for var in "${required_vars[@]}"; do
    if [ -z "${!var}" ]; then
        echo "❌ Error: $var is not set in .env file"
        exit 1
    fi
done

echo "✅ Environment variables validated"

# Pull latest code (if in git repo)
if [ -d .git ]; then
    echo "📥 Pulling latest code..."
    git pull origin main
fi

# Build and start services
echo "🐳 Building and starting Docker containers..."
docker-compose down --remove-orphans
docker-compose build --no-cache
docker-compose up -d

# Wait for database to be ready
echo "⏳ Waiting for database to be ready..."
sleep 10

# Run database migrations and static data setup
echo "🗄️ Setting up database and loading static data..."
docker-compose exec -T api python setup_db.py

# Check services health
echo "🏥 Checking services health..."
sleep 5

if docker-compose exec -T api curl -f http://localhost:5000/api >/dev/null 2>&1; then
    echo "✅ API service is healthy"
else
    echo "❌ API service health check failed"
    docker-compose logs api
    exit 1
fi

if docker-compose exec -T db mysqladmin ping -h localhost -u agilopedia_user -p"$DB_PASSWORD" >/dev/null 2>&1; then
    echo "✅ Database service is healthy"
else
    echo "❌ Database service health check failed"
    docker-compose logs db
    exit 1
fi

# Show running services
echo "📊 Running services:"
docker-compose ps

echo ""
echo "🎉 Deployment completed successfully!"
echo "🌐 API available at: http://localhost/api"
echo "📚 API documentation: http://localhost/api"
echo ""
echo "📝 View logs with: docker-compose logs -f"
echo "🛑 Stop services with: docker-compose down" 