# 🚨 Production Troubleshooting Guide

## Quick Diagnosis

**First, run the debugging script:**
```bash
# On your production server
python debug_production.py
```

This will test all your configurations and identify specific issues.

---

## 📧 Email Issues

### Common Causes & Solutions

#### 1. **Gmail App Password Issues**
**Symptoms:** Email sending fails with authentication errors

**Solutions:**
```bash
# Check if you're using App Password (not regular Gmail password)
# 1. Enable 2-Factor Authentication on Gmail
# 2. Generate App Password: https://myaccount.google.com/apppasswords
# 3. Use the generated 16-character password in EMAIL_PASSWORD

# In your .env file:
EMAIL_PASSWORD=abcd efgh ijkl mnop  # 16-character app password
```

#### 2. **Server Firewall Blocking SMTP**
**Symptoms:** Connection timeouts or "Connection refused"

**Solutions:**
```bash
# Test if port 587 is accessible
telnet smtp.gmail.com 587

# If blocked, try alternative ports:
# Port 465 (SSL) or Port 25 (if allowed)

# Check Docker container network access
docker-compose exec api curl -v telnet://smtp.gmail.com:587
```

#### 3. **Docker Container Network Issues**
**Symptoms:** Works locally but fails in Docker

**Solutions:**
```yaml
# In docker-compose.yml, ensure API service has internet access
api:
  # ... your config
  dns:
    - 8.8.8.8
    - 8.8.4.4
```

#### 4. **Production vs Development Configuration**
**Check your production .env file:**
```bash
# Required for email
EMAIL_PASSWORD=your-gmail-app-password
APP_ENV=production
```

---

## 📱 SMS Issues

### Common Causes & Solutions

#### 1. **Twilio Account Not Active**
**Symptoms:** "Unable to create record" errors

**Solutions:**
```bash
# 1. Login to Twilio Console: https://console.twilio.com
# 2. Check account status
# 3. Verify phone number is verified
# 4. Check account balance
# 5. Ensure you're using the correct Account SID and Auth Token
```

#### 2. **Wrong Twilio Credentials**
**Check your .env file:**
```bash
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx  # Starts with AC
TWILIO_AUTH_TOKEN=your-auth-token-32-characters
TWILIO_PHONE_NUMBER=+1234567890  # Must include country code with +
```

#### 3. **Phone Number Format Issues**
**Symptoms:** SMS sends but never arrives

**Solutions:**
```bash
# Ensure phone numbers are in E.164 format
# Correct: +1234567890
# Wrong: (123) 456-7890, 123-456-7890, 1234567890
```

#### 4. **Twilio Trial Account Limitations**
**Symptoms:** Can only send to verified numbers

**Solutions:**
```bash
# Trial accounts can only send to verified phone numbers
# 1. Verify recipient numbers in Twilio Console
# 2. OR upgrade to paid account
# 3. Check if you've exceeded trial credits
```

---

## 🗄️ Database Issues

### Common Causes & Solutions

#### 1. **Wrong DATABASE_URL Format**
**For MySQL:**
```bash
# Correct format:
DATABASE_URL=mysql+pymysql://agilopedia_user:password@db:3306/agilopedia_prod

# Check if password has special characters that need encoding
# Use URL encoding for special characters
```

#### 2. **Database Service Not Ready**
**Symptoms:** Connection refused errors

**Solutions:**
```bash
# Check if database container is running
docker-compose ps

# Check database logs
docker-compose logs db

# Restart database service
docker-compose restart db
```

---

## 🔧 Production Environment Checklist

### ✅ Environment Variables Check
```bash
# Required in production .env file:
APP_ENV=production
SECRET_KEY=your-32-character-secret-key
JWT_SECRET_KEY=different-from-secret-key
DB_PASSWORD=your-database-password
DB_ROOT_PASSWORD=your-root-password
EMAIL_PASSWORD=your-gmail-app-password
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your-auth-token
TWILIO_PHONE_NUMBER=+1234567890
```

### ✅ Server Configuration
```bash
# 1. Ensure outbound ports are open
# Port 587 (SMTP TLS)
# Port 465 (SMTP SSL)
# Port 443 (HTTPS)

# 2. Check DNS resolution
nslookup smtp.gmail.com
nslookup api.twilio.com

# 3. Test internet connectivity from container
docker-compose exec api ping google.com
```

### ✅ Docker Container Health
```bash
# Check all containers are running
docker-compose ps

# Check API container logs
docker-compose logs api

# Check database container logs
docker-compose logs db

# Test API health endpoint
curl http://localhost/api/health
```

---

## 🚀 Step-by-Step Debugging Process

### Step 1: Run Automated Diagnosis
```bash
python debug_production.py
```

### Step 2: Check Container Status
```bash
docker-compose ps
docker-compose logs api
```

### Step 3: Test Individual Services

#### Email Test:
```bash
# SSH into API container
docker-compose exec api python3 -c "
from flask_mail import Mail, Message
from flask import Flask
import os

app = Flask(__name__)
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = 'priyanka@agilopedia.com'
app.config['MAIL_PASSWORD'] = os.environ.get('EMAIL_PASSWORD')

mail = Mail(app)
with app.app_context():
    msg = Message('Test', recipients=['priyanka@agilopedia.com'], body='Test email')
    mail.send(msg)
    print('Email sent successfully!')
"
```

#### SMS Test:
```bash
# SSH into API container
docker-compose exec api python3 -c "
from twilio.rest import Client
import os

client = Client(
    os.environ.get('TWILIO_ACCOUNT_SID'),
    os.environ.get('TWILIO_AUTH_TOKEN')
)

account = client.api.accounts(os.environ.get('TWILIO_ACCOUNT_SID')).fetch()
print(f'Twilio account status: {account.status}')
"
```

### Step 4: Check Application Logs
```bash
# Monitor logs in real-time
docker-compose logs -f api

# Look for specific error patterns:
# - "Failed to send email"
# - "Twilio error"
# - "Authentication failed"
# - "Connection refused"
```

---

## 📞 Emergency Fixes

### Quick Email Fix (Alternative SMTP)
If Gmail is not working, temporarily use alternative SMTP:

```python
# In app/config.py, temporarily change:
MAIL_SERVER = 'smtp.sendgrid.net'  # or 'smtp.mailgun.org'
MAIL_PORT = 587
MAIL_USERNAME = 'your-sendgrid-username'
MAIL_PASSWORD = 'your-sendgrid-password'
```

### Quick SMS Fix (Log Only)
If Twilio is not working, temporarily log instead of sending:

```python
# In app/services/contact_service.py, temporarily replace SMS sending with:
current_app.logger.info(f"SMS would be sent to {phone_number}: {message_content}")
return {
    'status': 'success',
    'message': f'SMS logged (not sent) to {phone_number}',
    'data': {'phone_number': phone_number, 'name': name}
}
```

---

## 🆘 Need Help?

If you're still having issues:

1. **Run the debug script:** `python debug_production.py`
2. **Check container logs:** `docker-compose logs api`
3. **Test manually:** Use the test commands above
4. **Check server firewall/security groups**
5. **Verify all environment variables are correctly set**

Most production email/SMS issues are related to:
- ❌ Wrong or missing environment variables
- ❌ Server firewall blocking outbound connections
- ❌ Using regular Gmail password instead of App Password
- ❌ Twilio account not active or trial limitations 