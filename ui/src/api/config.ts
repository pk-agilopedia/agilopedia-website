import { ENV } from '../config/environment';

// API Configuration using centralized environment settings
export const API_BASE_URL = ENV.apiBaseUrl;
export const API_TIMEOUT = 10000; // 10 seconds
export const API_RETRY_ATTEMPTS = 3;

// API endpoints
export const API_ENDPOINTS = {
  earlyAccess: '/early-access',
  contact: '/contact',
  newsletter: '/newsletter',
  // Auth
  login: '/login',
  register: '/register',
  refresh: '/refresh',
  // Add more endpoints as needed
};

export default {
  API_BASE_URL,
  API_TIMEOUT,
  API_RETRY_ATTEMPTS,
  API_ENDPOINTS
}; 