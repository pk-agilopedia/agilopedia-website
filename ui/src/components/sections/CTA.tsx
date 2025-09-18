import React, { useRef, useEffect, useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL } from '../../api/config';

const CTA: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'scale-100');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = {
      name: (document.getElementById('name') as HTMLInputElement).value,
      email: (document.getElementById('email') as HTMLInputElement).value,
      company: (document.getElementById('company') as HTMLInputElement).value,
      message: (document.getElementById('message') as HTMLTextAreaElement).value,
    };

    try {
      console.log('🚀 CTA Form - Sending contact form data:', formData);
      console.log('🌐 CTA Form - API_BASE_URL:', API_BASE_URL);
      console.log('🔗 CTA Form - Full URL:', `${API_BASE_URL}/contact`);
      console.log('📝 CTA Form - Request details:', {
        method: 'POST',
        url: `${API_BASE_URL}/contact`,
        data: formData,
        headers: { 'Content-Type': 'application/json' }
      });

      const response = await axios.post(`${API_BASE_URL}/contact`, formData, {
        timeout: 10000, // 10 second timeout
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      console.log('✅ CTA Form - Backend response:', {
        status: response.status,
        statusText: response.statusText,
        data: response.data,
        headers: response.headers
      });
      
      // Check for successful HTTP status AND backend status
      if (response.status === 200 || response.status === 201 || response.status === 204) {
        // Check if backend returned success status
        if (response.data && response.data.status === 'success') {
          setIsSuccess(true);
          // Reset form fields
          (document.getElementById('name') as HTMLInputElement).value = '';
          (document.getElementById('email') as HTMLInputElement).value = '';
          (document.getElementById('company') as HTMLInputElement).value = '';
          (document.getElementById('message') as HTMLTextAreaElement).value = '';
          console.log('✅ CTA Form - Message sent successfully, showing success state');
          
          // Log additional backend info
          if (response.data.email_sent === false && response.data.email_error) {
            console.log('⚠️ CTA Form - Email notification failed but contact saved:', response.data.email_error);
          }
        } else {
          // Backend returned error status
          console.warn('⚠️ CTA Form - Backend returned error:', response.data?.message || 'Unknown error');
          setError('We apologize, but your message could not be sent due to a technical issue. Please try again or contact us directly at contact-us@agilopedia.com.');
        }
      } else {
        console.warn('⚠️ CTA Form - Unexpected HTTP response status:', response.status);
        setError('We apologize, but your message could not be sent due to a technical issue. Please try again or contact us directly at contact-us@agilopedia.com.');
      }
    } catch (error) {
      console.error('❌ CTA Form - Contact form submission error:', error);
      if (axios.isAxiosError(error)) {
        console.error('❌ CTA Form - Axios error details:', {
          message: error.message,
          code: error.code,
          response: error.response ? {
            status: error.response.status,
            statusText: error.response.statusText,
            data: error.response.data,
            headers: error.response.headers
          } : null,
          request: error.request ? 'Request was made but no response received' : null
        });
      } else {
        console.error('❌ CTA Form - Non-axios error:', error);
      }
      
      // Show single, simple error message to user regardless of error type
      setError('We apologize, but your message could not be sent due to a technical issue. Please try again or contact us directly at contact-us@agilopedia.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setIsSuccess(false);
    setError(null);
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-r from-primary-700 to-primary-900">
      <div className="container">
        <div 
          ref={sectionRef} 
          className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden transition-all duration-700 opacity-0 scale-95"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 md:p-12 bg-primary-600 text-white">
              <h2 className="text-3xl font-bold mb-6 text-white">Ready to transform your projects?</h2>
              <p className="mb-8">
                Get in touch with our team of Agile and Gen AI experts to discuss how we can help 
                you optimize your software development processes and deliver exceptional results.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-white/20 flex items-center justify-center mt-0.5 mr-3">
                    <span className="text-white text-xs font-bold">1</span>
                  </div>
                  <p>Schedule a free consultation with our experts</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-white/20 flex items-center justify-center mt-0.5 mr-3">
                    <span className="text-white text-xs font-bold">2</span>
                  </div>
                  <p>Receive a customized action plan for your organization</p>
                </div>
                <div className="flex items-start">
                  <div className="flex-shrink-0 h-6 w-6 rounded-full bg-white/20 flex items-center justify-center mt-0.5 mr-3">
                    <span className="text-white text-xs font-bold">3</span>
                  </div>
                  <p>Transform your development process with our guidance</p>
                </div>
              </div>
            </div>
            
            <div className="p-8 md:p-12">
              {isSuccess ? (
                <div className="text-center py-8">
                  <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-2">Message Sent Successfully!</h3>
                  <p className="text-gray-600 mb-6">
                    Thank you for reaching out. We'll get back to you within 24 hours to discuss how we can help transform your projects.
                  </p>
                  <button
                    onClick={resetForm}
                    className="btn btn-primary bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-md"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-2xl font-semibold mb-6">Contact Us</h3>
                  {error && (
                    <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
                      <p className="text-red-600 text-sm">{error}</p>
                    </div>
                  )}
                  <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          required
                          disabled={isSubmitting}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                          placeholder="Your name"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          disabled={isSubmitting}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                          placeholder="your.email@example.com"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                          Company
                        </label>
                        <input
                          type="text"
                          id="company"
                          disabled={isSubmitting}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                          placeholder="Your company"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                          Message
                        </label>
                        <textarea
                          id="message"
                          rows={4}
                          required
                          disabled={isSubmitting}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                          placeholder="Tell us about your project and how we can help"
                        ></textarea>
                      </div>
                      
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn btn-primary bg-primary-600 hover:bg-primary-700 rounded-md flex items-center justify-center disabled:bg-gray-400 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message <Send className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;