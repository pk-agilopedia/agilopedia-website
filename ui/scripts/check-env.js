#!/usr/bin/env node

// Environment validation script for Agilopedia
const requiredEnvVars = {
  production: [
    'VITE_GA_MEASUREMENT_ID',
    'VITE_API_BASE_URL',
    'VITE_APP_URL'
  ],
  development: [
    'VITE_GA_MEASUREMENT_ID'
  ]
};

const optionalEnvVars = [
  'VITE_APP_NAME',
  'VITE_APP_DOMAIN',
  'VITE_CONTACT_EMAIL',
  'VITE_SUPPORT_EMAIL',
  'VITE_LINKEDIN_URL',
  'VITE_TWITTER_URL',
  'VITE_ENABLE_ANALYTICS',
  'VITE_ENABLE_EARLY_ACCESS',
  'VITE_ENABLE_BLOG',
  'VITE_ENABLE_HTTPS_ONLY'
];

function checkEnvironment() {
  const isProduction = process.env.NODE_ENV === 'production';
  const environment = isProduction ? 'production' : 'development';
  const required = requiredEnvVars[environment];
  
  console.log(`🔍 Checking environment variables for ${environment}...`);
  console.log('');
  
  const missing = [];
  const present = [];
  
  // Check required variables
  required.forEach(varName => {
    if (process.env[varName]) {
      present.push(varName);
      console.log(`✅ ${varName}: ${process.env[varName]}`);
    } else {
      missing.push(varName);
      console.log(`❌ ${varName}: Not set`);
    }
  });
  
  console.log('');
  console.log('📋 Optional environment variables:');
  
  // Check optional variables
  optionalEnvVars.forEach(varName => {
    if (process.env[varName]) {
      console.log(`✅ ${varName}: ${process.env[varName]}`);
    } else {
      console.log(`⚪ ${varName}: Using default`);
    }
  });
  
  console.log('');
  
  if (missing.length > 0) {
    console.log('❌ Missing required environment variables:');
    missing.forEach(varName => {
      console.log(`   - ${varName}`);
    });
    console.log('');
    console.log('💡 Create a .env.local file or set these in your deployment environment.');
    console.log('📖 See env.example for reference values.');
    process.exit(1);
  } else {
    console.log('✅ All required environment variables are set!');
    
    if (isProduction) {
      // Additional production checks
      const apiUrl = process.env.VITE_API_BASE_URL;
      const appUrl = process.env.VITE_APP_URL;
      
      if (apiUrl && !apiUrl.startsWith('https://')) {
        console.log('⚠️  Warning: API URL should use HTTPS in production');
      }
      
      if (appUrl && !appUrl.startsWith('https://')) {
        console.log('⚠️  Warning: App URL should use HTTPS in production');
      }
      
      if (process.env.VITE_ENABLE_HTTPS_ONLY === 'true') {
        console.log('🔒 HTTPS-only mode enabled');
      }
    }
    
    console.log('');
    console.log('🚀 Ready for deployment!');
  }
}

if (require.main === module) {
  checkEnvironment();
}

module.exports = { checkEnvironment }; 