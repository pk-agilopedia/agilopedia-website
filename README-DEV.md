# Agilopedia Development Setup

This guide will help you set up and run the Agilopedia application locally using Docker Compose.

## Prerequisites

- Docker Desktop installed and running
- Git (to clone the repository)

## Quick Start

### Option 1: Using the startup script (Recommended)

**For Windows:**
```bash
start-dev.bat
```

**For Linux/Mac:**
```bash
chmod +x start-dev.sh
./start-dev.sh
```

### Option 2: Manual setup

1. **Create environment file:**
   ```bash
   cp env.local.example .env
   ```

2. **Start the services:**
   ```bash
   docker-compose up --build -d
   ```

3. **Access the application:**
   - Frontend (UI): http://localhost:3000
   - Backend (API): http://localhost:5000
   - Database: localhost:3306

## Project Structure

```
agilopedia-website/
├── api/                    # Flask API backend
│   ├── app/               # Application code
│   ├── Dockerfile         # API container configuration
│   └── requirements.prod.txt
├── ui/                    # React frontend
│   ├── src/               # Source code
│   ├── Dockerfile         # UI container configuration
│   └── package.json
├── docker-compose.yml     # Main orchestration file
├── env.local.example      # Environment variables template
├── start-dev.sh           # Linux/Mac startup script
└── start-dev.bat          # Windows startup script
```

## Services

### Database (MySQL)
- **Port:** 3306
- **Database:** agilopedia_dev
- **User:** agilopedia_user
- **Password:** devpassword123 (configurable in .env)

### API (Flask)
- **Port:** 5000
- **Environment:** Development mode with hot reloading
- **Health Check:** http://localhost:5000/api

### UI (React + Vite)
- **Port:** 3000
- **Environment:** Development mode with hot reloading
- **Health Check:** http://localhost:3000

## Development Workflow

### Making Changes

1. **Frontend changes:** Edit files in `./ui/src/` - changes will hot-reload automatically
2. **Backend changes:** Edit files in `./api/app/` - restart the API container to see changes:
   ```bash
   docker-compose restart api
   ```

### Viewing Logs

```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f api
docker-compose logs -f ui
docker-compose logs -f db
```

### Database Management

```bash
# Connect to database
docker-compose exec db mysql -u agilopedia_user -p agilopedia_dev

# Reset database (removes all data)
docker-compose down -v
docker-compose up --build -d
```

## Environment Variables

Key environment variables you can customize in `.env`:

```bash
# Database
DB_PASSWORD=devpassword123
DB_ROOT_PASSWORD=rootpassword123

# Application secrets
SECRET_KEY=dev-secret-key-change-in-production
JWT_SECRET_KEY=dev-jwt-secret-key-change-in-production

# UI Configuration
VITE_APP_NAME=Agilopedia
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_EARLY_ACCESS=true
```

## Troubleshooting

### Common Issues

1. **Port conflicts:** If ports 3000, 5000, or 3306 are already in use, modify the ports in `docker-compose.yml`

2. **Database connection issues:** Ensure the database container is healthy:
   ```bash
   docker-compose ps
   ```

3. **Build failures:** Clean Docker cache and rebuild:
   ```bash
   docker-compose down
   docker system prune -f
   docker-compose up --build -d
   ```

4. **Permission issues (Linux/Mac):** Make sure the startup script is executable:
   ```bash
   chmod +x start-dev.sh
   ```

### Useful Commands

```bash
# Stop all services
docker-compose down

# Stop and remove volumes (clears database)
docker-compose down -v

# Rebuild specific service
docker-compose build api
docker-compose up -d api

# Access container shell
docker-compose exec api bash
docker-compose exec ui sh

# View resource usage
docker-compose top
```

## Production Deployment

This setup is for local development only. For production deployment, refer to:
- `api/PRODUCTION_DEPLOYMENT.md`
- `ui/docker-compose.prod.yml`

## Support

If you encounter issues:
1. Check the logs: `docker-compose logs -f`
2. Verify Docker is running: `docker info`
3. Ensure ports are available
4. Check the troubleshooting section above
