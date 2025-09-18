import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, User, CheckCircle2, XCircle } from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from '../../api/config';

const Register: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    console.log('🚀 Register form submitted');
    console.log('📊 Form data:', { username: formData.username, email: formData.email, passwordLength: formData.password.length });

    if (!formData.username || !formData.email || !formData.password) {
      console.log('❌ Validation failed: Missing required fields');
      setError('All fields are required.');
      return;
    }

    if (formData.password.length < 6) {
      console.log('❌ Validation failed: Password too short');
      setError('Password must be at least 6 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      console.log('❌ Validation failed: Passwords do not match');
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    
    const apiUrl = `${API_BASE_URL}${API_ENDPOINTS.register}`;
    console.log('🌐 API URL:', apiUrl);
    console.log('🔑 API_BASE_URL:', API_BASE_URL);
    console.log('📍 API_ENDPOINTS.register:', API_ENDPOINTS.register);

    const requestData = {
      username: formData.username,
      email: formData.email,
      password: formData.password,
    };
    console.log('📤 Request data:', requestData);

    try {
      console.log('⏳ Sending API request...');
      const response = await axios.post(apiUrl, requestData);
      
      console.log('✅ API response received:', response.status);
      console.log('📥 Response data:', response.data);

      const { access_token, refresh_token } = response.data || {};

      if (access_token) {
        localStorage.setItem('access_token', access_token);
        console.log('💾 Access token stored');
      }
      if (refresh_token) {
        localStorage.setItem('refresh_token', refresh_token);
        console.log('💾 Refresh token stored');
      }

      setSuccess('Account created successfully. Redirecting...');
      console.log('🎉 Registration successful! Redirecting in 900ms...');
      setTimeout(() => {
        window.location.href = '/';
      }, 900);
    } catch (err: any) {
      console.error('❌ API Error occurred:', err);
      console.error('📊 Error details:', {
        status: err?.response?.status,
        statusText: err?.response?.statusText,
        data: err?.response?.data,
        message: err?.message
      });
      
      const apiMessage = err?.response?.data?.message || 'Registration failed. Please try again.';
      console.log('💬 Error message shown to user:', apiMessage);
      setError(apiMessage);
    } finally {
      setIsSubmitting(false);
      console.log('🏁 Form submission completed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-700 via-primary-600 to-accent-600 flex items-center justify-center py-16 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <User className="h-5 w-5 mr-2 text-accent-400" />
            <span className="text-accent-400 font-medium">Create Account</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Join <span className="text-accent-400">Agilopedia</span>
          </h1>
          <p className="text-gray-100">Start your agile journey today</p>
        </div>

        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username */}
            <div>
              <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors text-gray-900 placeholder-gray-500"
                  placeholder="yourusername"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors text-gray-900 placeholder-gray-500"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors text-gray-900 placeholder-gray-500"
                  placeholder="Create a password"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors">
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword2 ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors text-gray-900 placeholder-gray-500"
                  placeholder="Re-enter your password"
                  required
                />
                <button type="button" onClick={() => setShowPassword2(!showPassword2)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors">
                  {showPassword2 ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start space-x-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">
                <XCircle className="h-5 w-5 mt-0.5" />
                <span className="text-sm">{error}</span>
              </div>
            )}
            {success && (
              <div className="flex items-start space-x-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-green-700">
                <CheckCircle2 className="h-5 w-5 mt-0.5" />
                <span className="text-sm">{success}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={`group w-full btn btn-accent bg-gradient-to-r from-accent-600 to-primary-600 hover:from-accent-700 hover:to-primary-700 text-white rounded-xl py-3 px-4 text-lg font-semibold transition-all duration-300 flex items-center justify-center ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="text-center mt-6">
            <a href="/login" className="text-accent-600 hover:text-accent-700 font-semibold transition-colors">Already have an account? Sign In</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;


