import ReactGA from 'react-ga4';
import { ENV } from '../config/environment';

// Initialize Google Analytics
export const initGA = () => {
  // Only initialize if analytics is enabled and we have a valid measurement ID
  if (!ENV.features.analytics || !ENV.gaTrackingId || ENV.gaTrackingId === 'G-XXXXXXXXXX') {
    if (ENV.isDevelopment) {
      console.warn('Google Analytics disabled or not configured. Please set VITE_GA_MEASUREMENT_ID in your environment variables.');
    }
    return;
  }

  ReactGA.initialize(ENV.gaTrackingId, {
    gtagOptions: {
      // Additional gtag configuration
      send_page_view: false // We'll manually control page views
    }
  });
  
  // Log initialization in development
  if (ENV.isDevelopment) {
    console.log('Google Analytics initialized with ID:', ENV.gaTrackingId);
  }
};

// Track page views
export const trackPageView = (path: string, title?: string) => {
  if (!ENV.features.analytics) return;
  
  ReactGA.send({
    hitType: 'pageview',
    page: path,
    title: title || document.title
  });
};

// Track events
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  if (!ENV.features.analytics) return;
  
  ReactGA.event({
    action,
    category,
    label,
    value
  });
};

// Track contact form submissions
export const trackContactForm = (formType: 'callback' | 'email' | 'calendly', serviceName: string) => {
  trackEvent('form_submit', 'contact', `${formType}_${serviceName}`);
};

// Track service page visits
export const trackServiceView = (serviceName: string) => {
  trackEvent('page_view', 'service', serviceName);
};

// Track blog article views
export const trackBlogView = (articleTitle: string) => {
  trackEvent('page_view', 'blog', articleTitle);
};

// Track button clicks
export const trackButtonClick = (buttonName: string, location: string) => {
  trackEvent('click', 'button', `${buttonName}_${location}`);
};

// Track external link clicks
export const trackExternalLink = (url: string, linkText: string) => {
  trackEvent('click', 'external_link', `${linkText}_${url}`);
};

// Track file downloads (if you have any)
export const trackFileDownload = (fileName: string, fileType: string) => {
  trackEvent('download', 'file', `${fileName}_${fileType}`);
};

export default {
  initGA,
  trackPageView,
  trackEvent,
  trackContactForm,
  trackServiceView,
  trackBlogView,
  trackButtonClick,
  trackExternalLink,
  trackFileDownload
}; 