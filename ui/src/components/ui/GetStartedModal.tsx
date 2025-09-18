import React, { useState } from 'react';
import { X, Phone, Mail, Calendar, Send, ArrowRight } from 'lucide-react';
import { API_BASE_URL } from '../../api/config';
import { trackContactForm, trackButtonClick } from '../../utils/analytics';

// Add TypeScript interface for Calendly widget
declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceName?: string;
}

const GetStartedModal: React.FC<GetStartedModalProps> = ({ isOpen, onClose, serviceName = "our services" }) => {
  const [selectedOption, setSelectedOption] = useState<'callback' | 'email' | 'calendly' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    countryCode: '+91', // Default to India
    company: '',
    message: '',
    preferredTime: ''
  });

  // Country codes for phone numbers
  const countryCodes = [
    { code: '+1', country: 'US/CA', flag: '🇺🇸' },
    { code: '+91', country: 'India', flag: '🇮🇳' },
    { code: '+44', country: 'UK', flag: '🇬🇧' },
    { code: '+49', country: 'Germany', flag: '🇩🇪' },
    { code: '+33', country: 'France', flag: '🇫🇷' },
    { code: '+61', country: 'Australia', flag: '🇦🇺' },
    { code: '+81', country: 'Japan', flag: '🇯🇵' },
    { code: '+86', country: 'China', flag: '🇨🇳' },
    { code: '+7', country: 'Russia', flag: '🇷🇺' },
    { code: '+55', country: 'Brazil', flag: '🇧🇷' },
    { code: '+27', country: 'South Africa', flag: '🇿🇦' },
    { code: '+971', country: 'UAE', flag: '🇦🇪' },
    { code: '+65', country: 'Singapore', flag: '🇸🇬' },
    { code: '+852', country: 'Hong Kong', flag: '🇭🇰' },
    { code: '+31', country: 'Netherlands', flag: '🇳🇱' }
  ];

  const sendConfirmationEmail = async (formData: any, contactMode: string = 'email') => {
    try {
      const emailData = {
        name: formData.name || '',
        email: formData.email || '',
        phone: formData.phone ? `${formData.countryCode} ${formData.phone}` : '',
        company: formData.company || '',
        message: formData.message || '',
        preferred_contact_time: formData.preferredTime || 'No preference',
        contact_mode: contactMode
      };

      console.log('🚀 Attempting to send email via backend...');
      console.log('📧 Email Data:', emailData);
      console.log('📝 Message field details:');
      console.log('  - Original formData.message:', formData.message);
      console.log('  - Message length:', formData.message ? formData.message.length : 0);
      console.log('  - Message preview (first 100 chars):', formData.message ? formData.message.substring(0, 100) : 'N/A');
      console.log('  - Final emailData.message:', emailData.message);
      console.log('  - Final message length:', emailData.message ? emailData.message.length : 0);

      const emailUrl = `${API_BASE_URL}/contact`;
      console.log('📧 Email API URL being called:', emailUrl);
      console.log('📧 API_BASE_URL:', API_BASE_URL);

      const response = await fetch(emailUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData)
      });

      // Check if response is ok before trying to parse JSON
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ HTTP Error:', response.status, response.statusText);
        console.error('❌ Error Response:', errorText);
        return { success: false, error: `HTTP ${response.status}: ${response.statusText}`, contactSaved: false };
      }

      const result = await response.json();
      console.log('✅ Email API Response:', result);
      
      if (result.status === 'success') {
        console.log('✅ Email sent successfully via backend:', result);
        
        // Return detailed status including email and contact save status
        return {
          success: true,
          contactSaved: result.contact_saved || true,
          emailSent: result.email_sent || false,
          emailError: result.email_error || null,
          message: result.message
        };
      } else {
        console.error('❌ Backend returned error:', result);
        return { 
          success: false, 
          error: result.message || 'Unknown error occurred',
          contactSaved: result.contact_saved || false,
          emailSent: false
        };
      }
    } catch (error: any) {
      console.error('❌ Failed to send confirmation email:', error);
      console.error('❌ Error details:', {
        message: error?.message,
        stack: error?.stack
      });
      return { 
        success: false, 
        error: error?.message || 'Network error occurred',
        contactSaved: false,
        emailSent: false
      };
    }
  };

  const sendSMS = async (phone: string, name: string) => {
    try {
      const smsData = {
        phone_number: phone || '',
        name: name || '',
        company: formData.company || '',
        message: `Callback request for ${serviceName}`,
        preferred_contact_time: formData.preferredTime || 'No preference',
        contact_mode: 'phone call'
      };

      console.log('📱 Attempting to send SMS via backend...');
      console.log('📱 SMS Data:', smsData);
      console.log('📝 SMS message details:');
      console.log('  - Service name:', serviceName);
      console.log('  - Generated SMS message:', smsData.message);
      console.log('  - SMS message length:', smsData.message.length);
      console.log('  - User form message (not sent in SMS):', formData.message);
      console.log('  - User form message length:', formData.message ? formData.message.length : 0);

      const smsUrl = `${API_BASE_URL}/contact/sms`;
      console.log('📞 SMS API URL being called:', smsUrl);
      console.log('📞 API_BASE_URL:', API_BASE_URL);

      const response = await fetch(smsUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(smsData)
      });

      // Check if response is ok before trying to parse JSON
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ SMS HTTP Error:', response.status, response.statusText);
        console.error('❌ SMS Error Response:', errorText);
        return { success: false, error: `HTTP ${response.status}: ${response.statusText}`, contactSaved: false };
      }

      const result = await response.json();
      console.log('✅ SMS API Response:', result);

      if (result.status === 'success') {
        console.log('✅ SMS sent successfully via backend:', result);
        
        // Return detailed status including SMS and contact save status
        return {
          success: true,
          contactSaved: result.contact_saved || true,
          smsSent: result.sms_sent || true,
          smsError: result.sms_error || null,
          message: result.message,
          data: result.data || null
        };
      } else {
        console.error('❌ Backend returned SMS error:', result);
        return { 
          success: false, 
          error: result.message || 'Unknown SMS error occurred',
          contactSaved: result.contact_saved || false,
          smsSent: false
        };
      }
    } catch (error: any) {
      console.error('❌ SMS sending error:', error);
      return { 
        success: false, 
        error: error?.message || 'Network error occurred',
        contactSaved: false,
        smsSent: false
      };
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setShowSuccess(false);
    
    console.log('🔄 Form submission started');
    console.log('📋 Complete form data:', formData);
    console.log('📝 Message field analysis:');
    console.log('  - Message exists:', !!formData.message);
    console.log('  - Message length:', formData.message ? formData.message.length : 0);
    console.log('  - Message content preview:', formData.message ? formData.message.substring(0, 200) + (formData.message.length > 200 ? '...' : '') : 'No message');
    console.log('⚙️ Selected option:', selectedOption);
    console.log('🎯 Service name:', serviceName);
    
    try {
      if (selectedOption === 'callback') {
        // Track callback form submission
        trackContactForm('callback', serviceName);
        
        // Send confirmation email with 'phone call' mode
        const emailResult = await sendConfirmationEmail(formData, 'phone call');
        
        // Send SMS confirmation
        const smsResult = await sendSMS(`${formData.countryCode} ${formData.phone}`, formData.name);
        
        // Show success message based on what was sent
        let message = '';
        if (emailResult.success && smsResult.success) {
          message = `Thank you ${formData.name}! We've sent a confirmation email to ${formData.email} and an SMS to ${formData.countryCode} ${formData.phone}. We'll call you back within 24 hours.`;
        } else if (emailResult.success) {
          message = `Thank you ${formData.name}! We've sent a confirmation email to ${formData.email}. We'll call you back within 24 hours.`;
        } else if (smsResult.success) {
          message = `Thank you ${formData.name}! We've sent an SMS confirmation to ${formData.countryCode} ${formData.phone}. We'll call you back within 24 hours.`;
        } else if (emailResult.contactSaved || smsResult.contactSaved) {
          // Contact was saved but notifications failed
          message = `Thank you ${formData.name}! Your callback request has been submitted successfully. We'll call you back within 24 hours.`;
          if (emailResult.emailError || smsResult.smsError) {
            message += ` (Note: There was an issue sending notifications, but your request is confirmed.)`;
          }
        } else {
          // Both failed - show error
          const errors = [emailResult.error, smsResult.error].filter(Boolean);
          console.error('❌ GetStartedModal - Both email and SMS failed:', errors);
          message = `We apologize, but your request could not be submitted due to a technical issue. Please try again or contact us directly at contact-us@agilopedia.com.`;
        }
        
        setSuccessMessage(message);
        setShowSuccess(true);
        
        // Log the request for internal tracking
        console.log('Callback request:', {
          ...formData,
          serviceName,
          timestamp: new Date().toISOString(),
          emailResult,
          smsResult
        });
        
      } else if (selectedOption === 'email') {
        // Track email form submission
        trackContactForm('email', serviceName);
        
        // Send email request via backend with 'email' mode
        const emailResult = await sendConfirmationEmail(formData, 'email');
        
        if (emailResult.success) {
          setSuccessMessage(`Thank you ${formData.name}! We've received your email and will respond within 24 hours.`);
        } else if (emailResult.contactSaved) {
          // Contact was saved but email notification failed
          setSuccessMessage(`Thank you ${formData.name}! Your message has been received and saved. We'll respond within 24 hours. (Note: There was an issue sending the confirmation email, but your message is confirmed.)`);
        } else {
          // Complete failure
          console.error('❌ GetStartedModal - Email form submission failed:', emailResult.error);
          setSuccessMessage(`We apologize, but your message could not be sent due to a technical issue. Please try again or contact us directly at contact-us@agilopedia.com.`);
        }
        setShowSuccess(true);
      }
    } catch (error) {
      console.error('❌ GetStartedModal - Form submission error:', error);
      setSuccessMessage('We apologize, but your request could not be submitted due to a technical issue. Please try again or contact us directly at contact-us@agilopedia.com.');
      setShowSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    // Reset form and close modal
    setFormData({
      name: '',
      email: '',
      phone: '',
      countryCode: '+1',
      company: '',
      message: '',
      preferredTime: ''
    });
    setSelectedOption(null);
    setShowSuccess(false);
    setSuccessMessage('');
    onClose();
  };

  const handleCalendlyClick = () => {
    // Track Calendly button click
    trackContactForm('calendly', serviceName);
    trackButtonClick('schedule_meeting', 'modal');
    
    // Option 1: Open Calendly in a new window (current approach)
    window.open('https://calendly.com/priyanka-agilopedia', '_blank');
    onClose();
  };

  const handleCalendlyPopup = () => {
    // Track Calendly popup click
    trackContactForm('calendly', serviceName);
    trackButtonClick('schedule_meeting_popup', 'modal');
    
    // Option 2: Open Calendly as a popup widget (requires Calendly widget script)
    if (window.Calendly) {
      window.Calendly.initPopupWidget({
        url: 'https://calendly.com/priyanka-agilopedia'
      });
      onClose();
    } else {
      // Fallback to opening in new window if widget script isn't loaded
      handleCalendlyClick();
    }
  };

  const renderOptionSelection = () => (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-center mb-6">How would you like to get started?</h3>
      
      <div className="grid grid-cols-1 gap-4">
        {/* Request Callback Option */}
        <button
          onClick={() => setSelectedOption('callback')}
          className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all group"
        >
          <div className="bg-primary-100 rounded-full p-3 mr-4 group-hover:bg-primary-200">
            <Phone className="h-6 w-6 text-primary-600" />
          </div>
          <div className="text-left flex-1">
            <h4 className="font-semibold text-gray-900">Request a Callback</h4>
            <p className="text-gray-600">We'll call you back within 24 hours</p>
          </div>
          <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-primary-600" />
        </button>

        {/* Send Email Option */}
        <button
          onClick={() => setSelectedOption('email')}
          className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-secondary-500 hover:bg-secondary-50 transition-all group"
        >
          <div className="bg-secondary-100 rounded-full p-3 mr-4 group-hover:bg-secondary-200">
            <Mail className="h-6 w-6 text-secondary-600" />
          </div>
          <div className="text-left flex-1">
            <h4 className="font-semibold text-gray-900">Send us an Email</h4>
            <p className="text-gray-600">Get a detailed response via email</p>
          </div>
          <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-secondary-600" />
        </button>

        {/* Schedule Meeting Option */}
        <button
          onClick={handleCalendlyPopup}
          className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-accent-500 hover:bg-accent-50 transition-all group"
        >
          <div className="bg-accent-100 rounded-full p-3 mr-4 group-hover:bg-accent-200">
            <Calendar className="h-6 w-6 text-accent-600" />
          </div>
          <div className="text-left flex-1">
            <h4 className="font-semibold text-gray-900">Schedule a Meeting</h4>
            <p className="text-gray-600">Book a 30-minute consultation call</p>
          </div>
          <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-accent-600" />
        </button>
      </div>
    </div>
  );

  const renderCallbackForm = () => (
    <div>
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setSelectedOption(null)}
          className="mr-3 p-1 hover:bg-gray-100 rounded"
        >
          <ArrowRight className="h-5 w-5 rotate-180 text-gray-500" />
        </button>
        <div className="bg-primary-100 rounded-full p-2 mr-3">
          <Phone className="h-5 w-5 text-primary-600" />
        </div>
        <h3 className="text-xl font-semibold">Request a Callback</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number *
            </label>
            <div className="flex">
              <select
                name="countryCode"
                value={formData.countryCode}
                onChange={handleInputChange}
                className="w-32 px-3 py-2 border border-gray-300 rounded-l-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-gray-50"
              >
                {countryCodes.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.flag} {country.code}
                  </option>
                ))}
              </select>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleInputChange}
                className="flex-1 px-3 py-2 border border-l-0 border-gray-300 rounded-r-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="Your phone number"
              />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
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
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder="Your company"
            />
          </div>
        </div>

        <div>
          <label htmlFor="preferredTime" className="block text-sm font-medium text-gray-700 mb-1">
            Preferred Time to Call
          </label>
          <select
            id="preferredTime"
            name="preferredTime"
            value={formData.preferredTime}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">Select preferred time</option>
            <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
            <option value="Afternoon (12 PM - 5 PM)">Afternoon (12 PM - 5 PM)</option>
            <option value="Evening (5 PM - 8 PM)">Evening (5 PM - 8 PM)</option>
          </select>
        </div>
        
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            value={formData.message}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            placeholder={`Please tell us about your interest in ${serviceName}, your project requirements, or any specific questions you have. This helps us prepare for our call.`}
          ></textarea>
        </div>
        
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
          <p className="text-sm text-green-800">
            <strong>📞 Callback Process:</strong><br />
            • Confirmation sent to info@agilopedia.com<br />
            • We'll call you within 24 hours<br />
            • Optional SMS confirmation to your phone
          </p>
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full btn btn-primary rounded-md flex items-center justify-center ${
            isSubmitting 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-primary-600 hover:bg-primary-700'
          }`}
        >
          {isSubmitting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Submitting...
            </>
          ) : (
            <>
              Request Callback <Phone className="ml-2 h-4 w-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );

  const renderEmailForm = () => (
    <div>
      <div className="flex items-center mb-6">
        <button 
          onClick={() => setSelectedOption(null)}
          className="mr-3 p-1 hover:bg-gray-100 rounded"
        >
          <ArrowRight className="h-5 w-5 rotate-180 text-gray-500" />
        </button>
        <div className="bg-secondary-100 rounded-full p-2 mr-3">
          <Mail className="h-5 w-5 text-secondary-600" />
        </div>
        <h3 className="text-xl font-semibold">Send us an Email</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500"
              placeholder="your.email@example.com"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500"
              placeholder="Your phone number"
            />
          </div>
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
              Company
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500"
              placeholder="Your company"
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-secondary-500 focus:border-secondary-500"
            placeholder={`Please describe your query, project requirements, or questions about ${serviceName}. We'll respond to your email and may also send additional information to help with your needs.`}
          ></textarea>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
          <p className="text-sm text-blue-800">
            <strong>📧 Your message will be sent to info@agilopedia.com</strong><br />
            We typically respond within 24 hours and may follow up with additional resources.
          </p>
        </div>
        
        <button
          type="submit"
          className="w-full btn btn-primary bg-secondary-600 hover:bg-secondary-700 rounded-md flex items-center justify-center"
        >
          Send Email <Send className="ml-2 h-4 w-4" />
        </button>
      </form>
    </div>
  );

  const renderSuccessMessage = () => (
    <div className="text-center py-8">
      <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
        <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 className="text-2xl font-bold text-gray-900 mb-4">Request Submitted Successfully!</h3>
      <p className="text-gray-600 mb-8 leading-relaxed max-w-md mx-auto">
        {successMessage}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button 
          onClick={handleCloseModal}
          className="btn btn-primary bg-primary-600 hover:bg-primary-700 rounded-full px-6 py-3"
        >
          Close
        </button>
        <button 
          onClick={() => {
            setShowSuccess(false);
            setSelectedOption(null);
          }}
          className="btn btn-secondary rounded-full px-6 py-3"
        >
          Submit Another Request
        </button>
      </div>
    </div>
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Get Started with {serviceName}</h2>
          <button
            onClick={handleCloseModal}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>
        
        <div className="p-6">
          {showSuccess ? (
            renderSuccessMessage()
          ) : (
            <>
              {!selectedOption && renderOptionSelection()}
              {selectedOption === 'callback' && renderCallbackForm()}
              {selectedOption === 'email' && renderEmailForm()}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default GetStartedModal; 