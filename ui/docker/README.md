# Agilopedia Docker Deployment Guide

## Overview
This guide covers Docker deployment for Agilopedia UI and its connection to the backend API using containerized approach with proper networking.

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│  Load Balancer  │    │   Agilopedia    │    │   Agilopedia    │
│  (Nginx/Proxy) │────│       UI        │────│       API       │
│                 │    │   (React/Vite)  │    │   (Flask)       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                │                       │
                         ┌─────────────────┐    ┌─────────────────┐
                         │     Docker      │    │     MySQL       │
                         │    Network      │    │   (Database)    │
                         │ (app-network)   │    │                 │
                         └─────────────────┘    └─────────────────┘
```

## 🚀 Deployment Options

### Option 1: UI Only (Connect to Existing Backend)
Use this when your backend API is already running.

```bash
# Start the backend API first (in your agilopedia-api directory)
cd ../agilopedia-api
docker-compose up -d

# Then start the UI (in your agilopedia-ui directory)
cd ../agilopedia-ui
npm run docker:ui

# Access:
# UI: http://localhost:3000
# API: http://localhost:80/api (via backend nginx)
```

### Option 2: Combined Setup (UI + API Together)
Run both UI and API in the same Docker network.

```bash
# Run everything together
npm run docker:combined

# View logs
npm run docker:combined:logs

# Access:
# UI: http://localhost (served by nginx)
# API: http://localhost/api (served by nginx)
```

### Option 3: Production Deployment
For production deployment on agilopedia.com.

```bash
# Set production environment variables
export VITE_GA_MEASUREMENT_ID=G-GFH66L7155
export DB_PASSWORD=your_secure_password
export DB_ROOT_PASSWORD=your_root_password

# Start production stack
npm run docker:prod

# Access:
# UI: http://localhost:8080 (to avoid conflicts)
```

## 📋 Available Docker Commands

### UI-Only Commands
```bash
# Build UI image
npm run docker:build

# Run UI container only (connects to existing backend)
npm run docker:ui

# View UI logs
npm run docker:ui:logs

# Stop UI
npm run docker:ui:down
```

### Combined Commands (UI + API)
```bash
# Run both UI and API together
npm run docker:combined

# View all logs
npm run docker:combined:logs

# Stop everything
npm run docker:combined:down
```

### Production Commands
```bash
# Production UI only
npm run docker:prod
npm run docker:prod:logs
npm run docker:prod:down
```

## 🔧 Configuration

### Network Connection
The UI connects to your backend API using Docker networking:

- **Network Name**: `app-network` (same as your backend)
- **API Connection**: `http://api:5000/api` (internal Docker network)
- **UI Access**: Port 3000 (development) or 8080 (production)

### Environment Variables

#### Required for Backend Connection
```bash
# UI Configuration
VITE_GA_MEASUREMENT_ID=G-GFH66L7155
VITE_API_BASE_URL=http://api:5000/api  # Internal Docker network
VITE_APP_URL=https://agilopedia.com

# Backend Configuration (from your API)
DB_PASSWORD=your_secure_password
DB_ROOT_PASSWORD=your_root_password
SECRET_KEY=your_secret_key
JWT_SECRET_KEY=your_jwt_secret
EMAIL_PASSWORD=your_email_password
TWILIO_ACCOUNT_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_token
TWILIO_PHONE_NUMBER=your_twilio_number
```

### Port Mapping

#### UI Only Setup
- **UI**: `localhost:3000` → Container port 80
- **Backend API**: `localhost:80/api` (via your backend nginx)

#### Combined Setup
- **All Services**: `localhost:80` → Nginx proxy serving both UI and API
- **Direct API**: `localhost/api` → Proxied to Flask API
- **UI**: `localhost/` → Proxied to React UI

#### Production Setup
- **UI**: `localhost:8080` → Container port 80 (avoids conflict with backend)
- **Backend**: `localhost:80/443` → Your backend nginx

## 🔍 Connection Testing

### Verify Network Connection
```bash
# Check if containers can reach each other
docker exec -it agilopedia-ui curl http://api:5000/api

# Check network connectivity
docker network inspect app-network

# View container status
docker ps
```

## 🛠️ Troubleshooting

### Common Connection Issues

#### Network Not Found
```bash
# Error: network app-network not found
# Solution: Start backend first or create network manually
docker network create app-network
```

#### API Connection Refused
```bash
# Check if API service is running
docker ps | grep api

# Check API health
curl http://localhost/api

# View API logs
docker logs agilopedia-api
```

## 🚀 Production Deployment

### Step 1: Deploy Backend First
```bash
# In your agilopedia-api directory
docker-compose up -d
```

### Step 2: Deploy UI
```bash
# In your agilopedia-ui directory
npm run docker:prod
```

## 🐳 Docker Images

### UI Image Layers
1. **Builder Stage**: Node.js 18 Alpine + npm build
2. **Production Stage**: Nginx Alpine + built assets

### Image Sizes
- **Development**: ~500MB (includes build tools)
- **Production**: ~50MB (optimized Nginx + static files)

## 🔍 Health Checks

All services include health checks:
- **UI**: `curl -f http://localhost:80/health`
- **API**: `curl -f http://localhost:5000/health`
- **Database**: `pg_isready`
- **Redis**: `redis-cli ping`

## 📊 Monitoring

### Container Logs
```bash
# Real-time logs
docker-compose logs -f

# Service-specific logs
docker-compose logs -f ui
docker-compose logs -f api
docker-compose logs -f db

# Log files location
./logs/ui/
./logs/api/
```

### Container Stats
```bash
# Resource usage
docker stats

# Container status
docker-compose ps
```

## 🔒 Security

### Production Security Checklist
- [ ] Use non-root user in containers
- [ ] Set proper file permissions
- [ ] Use secrets management for sensitive data
- [ ] Enable container scanning
- [ ] Regular security updates
- [ ] Network isolation
- [ ] SSL/TLS encryption

### Secrets Management
```bash
# Use Docker secrets (Swarm mode)
echo "my_secret_password" | docker secret create db_password -

# Or use external secrets manager
# - HashiCorp Vault
# - AWS Secrets Manager
# - Azure Key Vault
```

## 🚀 Deployment Strategies

### Rolling Deployment
```bash
# Update with zero downtime
docker-compose up -d --scale ui=2
docker-compose stop ui_old
docker-compose rm ui_old
```

### Blue-Green Deployment
```bash
# Deploy to green environment
docker-compose -f docker-compose.green.yml up -d

# Switch traffic (update load balancer)
# Remove blue environment
docker-compose -f docker-compose.blue.yml down
```

## 📈 Scaling

### Horizontal Scaling
```bash
# Scale UI containers
docker-compose up -d --scale ui=3

# Load balancer will distribute traffic
```

### Vertical Scaling
```yaml
# Increase container resources
deploy:
  resources:
    limits:
      memory: 2G
      cpus: '4.0'
```

## 🔧 Advanced Configuration

### Custom Dockerfile
```dockerfile
# Multi-arch build
FROM --platform=$BUILDPLATFORM node:18-alpine AS builder
ARG TARGETPLATFORM
ARG BUILDPLATFORM

# Build for multiple architectures
docker buildx build --platform linux/amd64,linux/arm64 -t agilopedia-ui .
```

### Docker Swarm
```bash
# Initialize swarm
docker swarm init

# Deploy stack
docker stack deploy -c docker-compose.prod.yml agilopedia

# Scale services
docker service scale agilopedia_ui=3
```

## 📞 Support

For Docker-related issues:
1. Check container logs: `docker-compose logs`
2. Verify environment variables: `docker-compose config`
3. Test connectivity: `docker exec -it container_name ping api`
4. Review resource usage: `docker stats`

For application issues, refer to the main documentation. 