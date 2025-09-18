# Google Analytics Integration Guide

## Setup Overview

This website uses **Google Analytics 4 (GA4)** to track user interactions and website performance.

## Configuration

### Environment Variables

Add your Google Analytics Measurement ID to your environment variables:

```bash
# .env or .env.local
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### Files Structure

- `src/utils/analytics.ts` - Main analytics configuration and tracking functions
- `src/hooks/useAnalytics.ts` - React hook for automatic page tracking
- `src/utils/analytics.md` - This documentation file

## Tracked Events

### 1. Page Views
- **Automatic**: All page navigation is tracked automatically
- **Manual**: Service pages track specific service views

### 2. Contact Form Interactions
- Callback requests (`form_submit` -> `contact` -> `callback_[service]`)
- Email submissions (`form_submit` -> `contact` -> `email_[service]`)
- Calendly bookings (`form_submit` -> `contact` -> `calendly_[service]`)

### 3. Button Clicks
- Get Started buttons (`click` -> `button` -> `get_started_[location]`)
- Schedule Meeting (`click` -> `button` -> `schedule_meeting_[type]`)

### 4. Service Tracking
- Service page visits (`page_view` -> `service` -> `[service_name]`)
- Blog article views (`page_view` -> `blog` -> `[article_title]`)

### 5. External Links
- External link clicks (`click` -> `external_link` -> `[link_text]_[url]`)

## Available Functions

### Core Functions
```typescript
initGA()                    // Initialize Google Analytics
trackPageView(path, title)  // Track page views
trackEvent(action, category, label, value) // Generic event tracking
```

### Specialized Functions
```typescript
trackContactForm(type, service)     // Track contact form submissions
trackServiceView(serviceName)       // Track service page visits
trackBlogView(articleTitle)         // Track blog article views
trackButtonClick(button, location)  // Track button interactions
trackExternalLink(url, text)        // Track external link clicks
trackFileDownload(file, type)       // Track file downloads
```

## Implementation Examples

### Page Tracking
```typescript
// Automatic (already implemented)
useAnalytics(); // In App.tsx

// Manual service tracking
useEffect(() => {
  trackServiceView('Delivery Excellence Program');
}, []);
```

### Event Tracking
```typescript
// Button clicks
const handleClick = () => {
  trackButtonClick('get_started', 'hero_section');
  // ... other logic
};

// Form submissions
const handleSubmit = () => {
  trackContactForm('email', 'general_inquiry');
  // ... form logic
};
```

## GA4 Dashboard

Once configured, you can view analytics data in your GA4 dashboard:

1. **Real-time**: See current active users
2. **Events**: View all tracked events and conversions
3. **Pages**: See most popular pages and user flow
4. **Conversions**: Track form submissions and goal completions

## Privacy Compliance

- Tracking respects user privacy settings
- Cookie Policy includes Google Analytics disclosure
- Debug mode enabled in development for testing
- Production tracking only with valid measurement ID

## Testing

In development mode:
1. Check browser console for initialization logs
2. Use GA4 DebugView for real-time event testing
3. Verify events in GA4 dashboard (may take 24-48 hours for full data)

## Troubleshooting

### Common Issues
1. **No data in GA4**: Check measurement ID is correct
2. **Events not firing**: Check browser console for errors
3. **Development tracking**: Set `VITE_GA_MEASUREMENT_ID` in `.env.local`

### Debug Mode
```typescript
// Enable debug logging
if (import.meta.env.DEV) {
  console.log('GA Event:', { action, category, label });
}
```

## Next Steps

1. **Set up your GA4 property** at [analytics.google.com](https://analytics.google.com)
2. **Add your Measurement ID** to environment variables
3. **Configure goals and conversions** in GA4 dashboard
4. **Set up custom reports** for business insights 