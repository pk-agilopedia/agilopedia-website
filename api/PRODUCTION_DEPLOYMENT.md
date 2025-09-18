# Agilopedia API - Production Deployment Guide

## 🐳 Docker Deployment (Recommended)

### Prerequisites
- Docker and Docker Compose installed
- Domain name pointing to your server
- SSL certificates (optional, can use Let's Encrypt)

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/pk-agilopedia/agilopedia-api.git
   cd agilopedia-api
   ```

2. **Create environment file**
   ```bash
   cp .env.example .env
   nano .env  # Fill in your production values
   ```

3. **Deploy with one command**
   ```bash
   chmod +x deploy.sh
   ./deploy.sh
   ```

### Environment Variables Required

```bash
# Database
DB_PASSWORD=your-secure-database-password
DB_ROOT_PASSWORD=your-secure-root-password

# Application Security  
SECRET_KEY=your-super-secret-key-32-characters-minimum
JWT_SECRET_KEY=your-different-jwt-secret-key-here

# Email Configuration
EMAIL_PASSWORD=your-gmail-app-specific-password

# Twilio SMS Configuration
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=your-twilio-phone-number

# Optional
DOMAIN=www.agilopedia.com
```

### Docker Services

The deployment includes:
- **MySQL 8.0** - Production database
- **Flask API** - Your application with Gunicorn via entrypoint.sh
- **Nginx** - Reverse proxy with rate limiting

### Entrypoint Script Features

The `entrypoint.sh` script provides:
- **Automatic database waiting** - Waits for MySQL to be ready
- **Database initialization** - Runs setup_db.py automatically
- **Production startup** - Launches Gunicorn with optimal settings
- **Development mode** - `docker-compose exec api /entrypoint.sh dev`
- **Shell access** - `docker-compose exec api /entrypoint.sh bash`

### Development Commands

```bash
# Development mode with live reloading
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up

# Production mode
docker-compose up -d

# Shell access for debugging
docker-compose exec api /entrypoint.sh bash

# Run tests
docker-compose exec api /entrypoint.sh test
```

### Manual Commands

```bash
# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Rebuild and restart
docker-compose up -d --build

# Database backup
docker-compose exec db mysqldump -u agilopedia_user -p agilopedia_prod > backup.sql

# Database restore
docker-compose exec -T db mysql -u agilopedia_user -p agilopedia_prod < backup.sql
```

---

## 🖥️ Traditional EC2 Deployment

Set these environment variables in your production environment:

### Core Application Settings
```bash
APP_ENV=production
SECRET_KEY=your-super-secret-production-key-here
JWT_SECRET_KEY=your-jwt-secret-production-key-here
```

### Database Configuration
```bash
# MySQL recommended for production
DATABASE_URL=mysql://username:password@host:port/database_name
# OR use separate prod URL
PROD_DATABASE_URL=mysql://username:password@host:port/database_name
```

### Email Service Configuration
```bash
EMAIL_PASSWORD=your-gmail-app-specific-password
# Optional overrides (defaults to Gmail SMTP):
# MAIL_SERVER=smtp.gmail.com
# MAIL_PORT=587
# MAIL_USERNAME=priyanka@agilopedia.com
```

### SMS Service Configuration (Twilio)
```bash
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=your-twilio-phone-number
```

## CORS Configuration

The API is configured to automatically allow the following origins in production:
- `https://www.agilopedia.com`
- `https://agilopedia.com`
- `https://api.agilopedia.com`

## Security Considerations

1. **SECRET_KEY**: Generate a strong, random secret key (minimum 32 characters)
2. **JWT_SECRET_KEY**: Use a different key from SECRET_KEY
3. **Database**: Use MySQL in production (not PostgreSQL)
4. **HTTPS**: Ensure your frontend and API use HTTPS in production
5. **Environment Variables**: Never commit production secrets to version control

## Production Checklist

- [ ] Set `APP_ENV=production`
- [ ] Configure production database
- [ ] Set strong SECRET_KEY and JWT_SECRET_KEY
- [ ] Configure email credentials
- [ ] Configure Twilio for SMS
- [ ] Test CORS with your frontend domain
- [ ] Verify all API endpoints work
- [ ] Set up proper logging and monitoring
- [ ] Set up SSL certificates
- [ ] Configure domain name
- [ ] Set up database backups

## Database Migration

Before deploying to production, run:
```python
from app.models import db
from app.run import run

app_context = run.app_context()
app_context.push()
db.create_all()
```

## Testing Production Configuration

You can test production configuration locally by setting:
```bash
APP_ENV=production
```

Make sure all required environment variables are set, or the app will raise errors on startup.

## SSL Setup with Let's Encrypt

```bash
# Install certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d www.agilopedia.com -d agilopedia.com

# Auto-renewal
sudo systemctl enable certbot.timer
```

## Monitoring and Logs

```bash
# View API logs
docker-compose logs -f api

# View database logs
docker-compose logs -f db

# View nginx logs
docker-compose logs -f nginx

# System resource usage
docker stats
``` 