# API Integration Configuration

## Backend Integration

The contact form is now integrated with your Flask backend endpoints and configured to send all user queries to **info@agilopedia.com**.

### Endpoints Used

1. **Email Contact Form**: `POST /contact`
   - Sends contact form data via email to info@agilopedia.com
   - Creates database record
   - Sends acknowledgment email to user

2. **SMS Contact**: `POST /contact/sms`
   - Sends SMS confirmation
   - Creates database record with SMS contact method

### Email Configuration

**Important**: Ensure your backend is configured to send emails to `info@agilopedia.com` for all user queries.

In your Flask backend, you should have:

```python
# Email configuration for receiving user queries
RECIPIENT_EMAIL = 'info@agilopedia.com'

# Email templates
USER_QUERY_TEMPLATE = '''
New User Query from {name}

Email: {email}
Phone: {phone}
Company: {company}
Service Interest: {service_name}
Preferred Contact Time: {preferred_contact_time}

Message:
{message}

---
Submitted at: {timestamp}
'''

USER_CONFIRMATION_TEMPLATE = '''
Dear {name},

Thank you for contacting Agilopedia! We have received your inquiry about {service_name}.

We will review your message and respond within 24 hours. If you requested a callback, we'll contact you at {phone} during your preferred time.

Best regards,
The Agilopedia Team
info@agilopedia.com
'''
```

### Configuration

Update the API URL in `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  // Development
  DEV_URL: 'http://localhost:5000',
  
  // Production - replace with your actual production backend URL
  PROD_URL: 'https://your-production-backend.com',
  
  // Current environment URL
  BASE_URL: 'http://localhost:5000'  // Change this for production
};
```

### Data Mapping

**Frontend Form Data → Backend API**

For `/contact` endpoint:
- `name` → `name`
- `email` → `email`
- `phone` → `phone` (includes country code)
- `company` → `company`
- `message` → `message`
- `preferredTime` → `preferred_contact_time`

For `/contact/sms` endpoint:
- `${countryCode} ${phone}` → `phone_number`
- `name` → `name`
- `company` → `company`
- `message` → `message`
- `preferredTime` → `preferred_contact_time`

### Email Flow

1. **User submits form** → Frontend validates and sends to backend
2. **Backend receives data** → Saves to database
3. **Backend sends notification** → Email to info@agilopedia.com with user query
4. **Backend sends confirmation** → Email to user confirming receipt
5. **Team responds** → Manual response from info@agilopedia.com within 24 hours

### Error Handling

The frontend includes comprehensive error handling:
- Network errors are caught and logged
- User-friendly error messages are displayed
- Failed requests show graceful fallback messages

### Testing

1. Start your Flask backend on `localhost:5000`
2. Ensure the `/contact` and `/contact/sms` endpoints are working
3. Test the contact form from the frontend
4. Verify emails are being sent to info@agilopedia.com
5. Check console logs for debugging information

### User Experience Features

- **Footer Contact**: Click on info@agilopedia.com in footer to open contact form
- **Header Get Started**: Global access to contact form
- **Service Pages**: Context-specific contact forms
- **Clear Messaging**: Users know their message goes to info@agilopedia.com
- **Process Transparency**: Clear explanation of callback and email processes 