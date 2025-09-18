# Agilopedia Production Deployment Guide

## Environment Setup for agilopedia.com

### 1. Environment Variables
Set the following environment variables in your production environment:

```bash
# Required for Production
VITE_GA_MEASUREMENT_ID=G-GFH66L7155
VITE_API_BASE_URL=https://api.agilopedia.com/api
VITE_APP_URL=https://agilopedia.com
VITE_ENABLE_HTTPS_ONLY=true

# Optional Configuration
VITE_APP_NAME=Agilopedia
VITE_APP_DOMAIN=agilopedia.com
VITE_CONTACT_EMAIL=contact-us@agilopedia.com
VITE_SUPPORT_EMAIL=contact-us@agilopedia.com
VITE_LINKEDIN_URL=https://linkedin.com/company/agilopedia
VITE_TWITTER_URL=https://twitter.com/agilopedia

# Feature Flags (default: true)
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_EARLY_ACCESS=true
VITE_ENABLE_BLOG=true
```

### 2. Build Configuration

#### Production Build Command
```bash
npm run build
```

#### Build Output
- **Directory**: `dist/`
- **Assets**: Optimized and minified
- **Source Maps**: Disabled for security
- **Code Splitting**: Enabled for better performance

### 3. Backend API Requirements

#### Production API Endpoint
- **URL**: `https://api.agilopedia.com/api`
- **CORS**: Must allow `https://agilopedia.com`
- **HTTPS**: Required for production

#### Required API Endpoints
- `POST /early-access` - Early access registration
- `POST /contact` - Contact form submissions
- `POST /newsletter` - Newsletter subscriptions

### 4. DNS Configuration

#### Required DNS Records
```dns
# Main domain
agilopedia.com A [SERVER_IP]
www.agilopedia.com CNAME agilopedia.com

# API subdomain
api.agilopedia.com A [API_SERVER_IP]
```

### 5. SSL/TLS Configuration
- **HTTPS**: Required for production
- **Certificate**: Valid SSL certificate for agilopedia.com and www.agilopedia.com
- **HSTS**: Recommended for security

### 6. Web Server Configuration

#### Nginx Example
```nginx
server {
    listen 80;
    server_name agilopedia.com www.agilopedia.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name agilopedia.com www.agilopedia.com;
    
    # SSL Configuration
    ssl_certificate /path/to/ssl/certificate.crt;
    ssl_certificate_key /path/to/ssl/private.key;
    
    # Document root
    root /var/www/agilopedia/dist;
    index index.html;
    
    # Handle client-side routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header Strict-Transport-Security "max-age=31536000; includeSubdomains" always;
}
```

#### Apache Example
```apache
<VirtualHost *:80>
    ServerName agilopedia.com
    ServerAlias www.agilopedia.com
    Redirect permanent / https://agilopedia.com/
</VirtualHost>

<VirtualHost *:443>
    ServerName agilopedia.com
    ServerAlias www.agilopedia.com
    
    DocumentRoot /var/www/agilopedia/dist
    
    # SSL Configuration
    SSLEngine on
    SSLCertificateFile /path/to/ssl/certificate.crt
    SSLCertificateKeyFile /path/to/ssl/private.key
    
    # Handle client-side routing
    <Directory "/var/www/agilopedia/dist">
        RewriteEngine On
        RewriteBase /
        RewriteRule ^index\.html$ - [L]
        RewriteCond %{REQUEST_FILENAME} !-f
        RewriteCond %{REQUEST_FILENAME} !-d
        RewriteRule . /index.html [L]
    </Directory>
    
    # Security headers
    Header always set X-Frame-Options "SAMEORIGIN"
    Header always set X-Content-Type-Options "nosniff"
    Header always set X-XSS-Protection "1; mode=block"
    Header always set Strict-Transport-Security "max-age=31536000; includeSubdomains"
</VirtualHost>
```

### 7. Performance Optimizations

#### CDN Configuration
- Use a CDN for static assets
- Configure proper cache headers
- Enable Gzip/Brotli compression

#### Cache Headers
```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

### 8. Monitoring and Analytics

#### Google Analytics
- **Tracking ID**: G-GFH66L7155
- **Environment**: Production
- **Features**: Page views, events, conversions

#### Error Monitoring
Consider adding error monitoring services:
- Sentry
- LogRocket
- Rollbar

### 9. Security Checklist

- [ ] HTTPS enabled with valid certificate
- [ ] Security headers configured
- [ ] CORS properly configured for API
- [ ] Environment variables secured
- [ ] Source maps disabled in production
- [ ] Regular security updates

### 10. Deployment Steps

1. **Build the application**:
   ```bash
   npm ci
   npm run build
   ```

2. **Upload dist/ folder** to your web server

3. **Configure environment variables** in your hosting platform

4. **Set up web server configuration** (Nginx/Apache)

5. **Configure SSL certificate**

6. **Test all functionality**:
   - Contact forms
   - Early access registration
   - Analytics tracking
   - Service pages
   - Legal pages

7. **Monitor for errors** and performance

### 11. Common Issues and Solutions

#### Build Errors
- Ensure all environment variables are set
- Check Node.js version compatibility
- Clear node_modules and package-lock.json if needed

#### API Connection Issues
- Verify CORS settings on backend
- Check API endpoint URLs
- Ensure HTTPS is used in production

#### Analytics Not Working
- Verify GA_MEASUREMENT_ID is correct
- Check console for errors
- Ensure analytics feature flag is enabled

### 12. Rollback Plan

1. Keep previous build as backup
2. Use blue-green deployment if possible
3. Have DNS rollback strategy ready
4. Monitor error rates after deployment 