#!/bin/bash

# Agilopedia Development Startup Script
# This script helps you start the entire application stack locally

set -e

echo "🚀 Starting Agilopedia Development Environment..."

# Check if .env file exists
if [ ! -f .env ]; then
    echo "⚠️  No .env file found. Creating one from template..."
    cp env.local.example .env
    echo "✅ Created .env file from template. You may want to review and update the values."
fi

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop and try again."
    exit 1
fi

# Build and start services
echo "🔨 Building and starting services..."
docker-compose up --build -d

# Wait for services to be ready
echo "⏳ Waiting for services to be ready..."
sleep 10

# Check service health
echo "🔍 Checking service health..."

# Check API
if curl -f http://localhost:5000/api > /dev/null 2>&1; then
    echo "✅ API is running at http://localhost:5000"
else
    echo "⚠️  API might still be starting up..."
fi

# Check UI
if curl -f http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ UI is running at http://localhost:3000"
else
    echo "⚠️  UI might still be starting up..."
fi

echo ""
echo "🎉 Development environment is starting up!"
echo ""
echo "📱 Access your application:"
echo "   • Frontend (UI): http://localhost:3000"
echo "   • Backend (API): http://localhost:5000"
echo "   • API Documentation: http://localhost:5000"
echo "   • Database: localhost:3306 (user: agilopedia_user, password: devpassword123)"
echo ""
echo "📋 Useful commands:"
echo "   • View logs: docker-compose logs -f"
echo "   • Stop services: docker-compose down"
echo "   • Restart services: docker-compose restart"
echo "   • Rebuild and restart: docker-compose up --build -d"
echo ""
echo "🔧 Development tips:"
echo "   • Code changes in ./ui/src will hot-reload in the browser"
echo "   • Code changes in ./api/app will require container restart"
echo "   • Database data persists in Docker volumes"
echo ""
