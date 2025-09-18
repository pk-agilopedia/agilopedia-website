// Environment Configuration
export const ENV = {
  // Environment detection
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
  
  // Application info
  appName: import.meta.env.VITE_APP_NAME || 'Agilopedia',
  appDomain: import.meta.env.VITE_APP_DOMAIN || 'agilopedia.com',
  appUrl: import.meta.env.VITE_APP_URL || 'https://agilopedia.com',
  
  // API Configuration
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || (
    import.meta.env.PROD 
      ? 'https://api.agilopedia.com/api'
      : '/api'  // Use proxy path for development
  ),
  
  // Contact Information
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'info@agilopedia.com',
  supportEmail: import.meta.env.VITE_SUPPORT_EMAIL || 'support@agilopedia.com',
  
  // Analytics
  gaTrackingId: import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-GFH66L7155',
  
  // Social Media
  socialMedia: {
    linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://linkedin.com/company/agilopedia',
    twitter: import.meta.env.VITE_TWITTER_URL || 'https://twitter.com/agilopedia',
  },
  
  // Feature Flags
  features: {
    analytics: import.meta.env.VITE_ENABLE_ANALYTICS !== 'false',
    earlyAccess: import.meta.env.VITE_ENABLE_EARLY_ACCESS !== 'false',
    blog: import.meta.env.VITE_ENABLE_BLOG !== 'false',
  },
  
  // Security
  httpsOnly: import.meta.env.VITE_ENABLE_HTTPS_ONLY === 'true',
};

// Validation function to check required environment variables
export const validateEnvironment = () => {
  const errors: string[] = [];
  
  if (ENV.isProduction) {
    if (!ENV.gaTrackingId || ENV.gaTrackingId === 'G-XXXXXXXXXX') {
      errors.push('VITE_GA_MEASUREMENT_ID is required for production');
    }
    
    if (!ENV.apiBaseUrl.startsWith('https://') && ENV.httpsOnly) {
      errors.push('VITE_API_BASE_URL must use HTTPS in production');
    }
  }
  
  if (errors.length > 0) {
    console.error('Environment validation errors:', errors);
    throw new Error(`Environment configuration errors: ${errors.join(', ')}`);
  }
  
  return true;
};

// Initialize environment validation
if (ENV.isProduction) {
  validateEnvironment();
}

export default ENV; 