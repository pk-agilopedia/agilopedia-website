import React, { useState, useEffect } from 'react';
import { X, Bot, ArrowRight, ArrowLeft, CheckCircle, Mail, Building, User, MessageSquare, Calendar, Zap } from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL } from '../../api/config';

interface EarlyAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  toolName?: string;
}

interface FormData {
  fullName: string;
  email: string;
  company: string;
  role: string;
  selectedTool: string;
  teamSize: string;
  currentTools: string[];
  primaryChallenge: string;
  timeframe: string;
  notificationPreference: string;
  betaTesting: boolean;
  feedback: boolean;
}

const EarlyAccessModal: React.FC<EarlyAccessModalProps> = ({ isOpen, onClose, toolName = '' }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    // Step 1: Basic Info
    fullName: '',
    email: '',
    company: '',
    role: '',
    
    // Step 2: Qualification
    selectedTool: toolName || '',
    teamSize: '',
    currentTools: [] as string[],
    primaryChallenge: '',
    timeframe: '',
    
    // Step 3: Preferences
    notificationPreference: 'email',
    betaTesting: false,
    feedback: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [responseData, setResponseData] = useState<any>(null);

  useEffect(() => {
    if (toolName) {
      setFormData(prev => ({ ...prev, selectedTool: toolName }));
    }
  }, [toolName]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      console.log(`Checkbox ${name} changed to:`, checked);
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleToolSelection = (toolName: string) => {
    setFormData(prev => ({ ...prev, selectedTool: toolName }));
  };

  const handleCurrentToolsChange = (tool: string) => {
    setFormData(prev => ({
      ...prev,
      currentTools: prev.currentTools.includes(tool)
        ? prev.currentTools.filter(t => t !== tool)
        : [...prev.currentTools, tool]
    }));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Only allow submission if we're on step 3 (final step)
    if (currentStep !== 3) {
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    
    try {
      console.log('Submitting early access form:', formData);
      console.log('Beta Testing selected:', formData.betaTesting);
      console.log('Feedback Sessions selected:', formData.feedback);
      console.log('Full form data being sent:', JSON.stringify(formData, null, 2));
      
      const response = await axios.post(`${API_BASE_URL}/early-access`, formData);
      console.log('Early access response:', response.status, response.data);
      
      if (response.status === 201 && response.data.status === 'success') {
        setIsSuccess(true);
        setResponseData(response.data);
        console.log('Early access signup successful');
        
        // Reset form after success
        setTimeout(() => {
          setIsSuccess(false);
          setCurrentStep(1);
          setResponseData(null);
          setFormData({
            fullName: '',
            email: '',
            company: '',
            role: '',
            selectedTool: toolName || '',
            teamSize: '',
            currentTools: [],
            primaryChallenge: '',
            timeframe: '',
            notificationPreference: 'email',
            betaTesting: false,
            feedback: false
          });
          onClose();
        }, 5000);
      } else {
        console.error('❌ EarlyAccessModal - Backend returned error:', response.data.message || 'Unknown error');
        setError('We apologize, but your request could not be submitted due to a technical issue. Please try again or contact us directly at contact-us@agilopedia.com.');
      }
    } catch (error) {
      console.error('❌ EarlyAccessModal - Early access submission error:', error);
      if (axios.isAxiosError(error)) {
        console.error('❌ EarlyAccessModal - Axios error details:', {
          message: error.message,
          response: error.response ? {
            status: error.response.status,
            statusText: error.response.statusText,
            data: error.response.data
          } : null,
          request: error.request ? 'Request was made but no response received' : null
        });
      } else {
        console.error('❌ EarlyAccessModal - Non-axios error:', error);
      }
      
      // Show single, simple error message to user regardless of error type
      setError('We apologize, but your request could not be submitted due to a technical issue. Please try again or contact us directly at contact-us@agilopedia.com.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleJoinWaitlist = async () => {
    // This function will be called only when the Join Waitlist button is clicked
    setIsSubmitting(true);
    setError(null);
    
    try {
      console.log('Submitting early access form:', formData);
      console.log('Beta Testing selected:', formData.betaTesting);
      console.log('Feedback Sessions selected:', formData.feedback);
      console.log('Full form data being sent:', JSON.stringify(formData, null, 2));
      
      const response = await axios.post(`${API_BASE_URL}/early-access`, formData);
      console.log('Early access response:', response.status, response.data);
      
      if (response.status === 201 && response.data.status === 'success') {
        setIsSuccess(true);
        setResponseData(response.data);
        console.log('Early access signup successful');
        
        // Reset form after success
        setTimeout(() => {
          setIsSuccess(false);
          setCurrentStep(1);
          setResponseData(null);
          setFormData({
            fullName: '',
            email: '',
            company: '',
            role: '',
            selectedTool: toolName || '',
            teamSize: '',
            currentTools: [],
            primaryChallenge: '',
            timeframe: '',
            notificationPreference: 'email',
            betaTesting: false,
            feedback: false
          });
          onClose();
        }, 5000);
      } else {
        // Handle backend error responses (status !== 'success')
        const backendMessage = response.data?.message || 'Unknown error occurred';
        console.error('❌ EarlyAccessModal - Backend returned error:', backendMessage);
        setError(backendMessage);
      }
    } catch (error) {
      console.error('❌ EarlyAccessModal - Early access submission error:', error);
      
      let errorMessage = 'We apologize, but your request could not be submitted due to a technical issue. Please try again or contact us directly at contact-us@agilopedia.com.';
      
      if (axios.isAxiosError(error)) {
        console.error('❌ EarlyAccessModal - Axios error details:', {
          message: error.message,
          response: error.response ? {
            status: error.response.status,
            statusText: error.response.statusText,
            data: error.response.data
          } : null,
          request: error.request ? 'Request was made but no response received' : null
        });
        
        // Check if backend returned a structured error response
        if (error.response?.data?.message) {
          // Use the backend's error message directly
          errorMessage = error.response.data.message;
        }
        // Fallback for other HTTP errors
        else if (error.response?.status === 400) {
          errorMessage = 'Invalid request. Please check your information and try again.';
        }
        else if (error.response?.status === 500) {
          errorMessage = 'Server error occurred. Please try again later.';
        }
      } else {
        console.error('❌ EarlyAccessModal - Non-axios error:', error);
      }
      
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const tools = [
    { name: 'AI Project Tracking Agent', icon: '📊' },
    { name: 'AI Project Planner', icon: '🚀' },
    { name: 'Both Tools', icon: '⚡' }
  ];

  const teamSizes = ['1-5', '6-15', '16-50', '51-100', '100+'];
  const timeframes = ['Immediately', '1-3 months', '3-6 months', '6+ months'];
  const currentToolsList = ['JIRA', 'Azure DevOps', 'Trello', 'Asana', 'Monday.com', 'Linear', 'GitHub', 'GitLab', 'Other'];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-accent-600 to-primary-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="bg-white/20 rounded-full p-2 mr-3">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Get Early Access</h2>
                <p className="text-white/90">Join the AI automation revolution</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span>Step {currentStep} of 3</span>
              <span>{Math.round((currentStep / 3) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="bg-white rounded-full h-2 transition-all duration-300"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Success State */}
        {isSuccess && (
          <div className="p-8 text-center">
            <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">You're In!</h3>
            
            {/* Show backend success message */}
            {responseData?.message && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-green-700 font-medium">{responseData.message}</p>
              </div>
            )}
            
            <p className="text-gray-600 mb-6 leading-relaxed">
              Welcome to the future of project management! You'll be among the first to experience our AI automation tools.
            </p>
            
            {responseData?.data && (
              <div className="bg-accent-50 rounded-xl p-4 mb-6 text-left">
                <h4 className="font-semibold text-accent-900 mb-2">Your Waitlist Status:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Selected Tool:</span>
                    <span className="font-medium text-gray-900">{responseData.data.selected_tool}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Priority Level:</span>
                    <span className={`font-medium capitalize ${
                      responseData.data.estimated_position === 'high' ? 'text-green-600' :
                      responseData.data.estimated_position === 'medium' ? 'text-orange-600' : 'text-blue-600'
                    }`}>
                      {responseData.data.estimated_position} Priority
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Priority Score:</span>
                    <span className="font-medium text-gray-900">{responseData.data.priority_score}/30</span>
                  </div>
                  {responseData.data.email_sent && (
                    <div className="text-green-600 text-xs mt-2">
                      ✅ Confirmation email sent successfully
                    </div>
                  )}
                  {responseData.email_error && (
                    <div className="text-orange-600 text-xs mt-2">
                      ⚠️ {responseData.email_error}
                    </div>
                  )}
                </div>
              </div>
            )}
            
            <div className="bg-gray-50 rounded-xl p-4 text-left">
              <h4 className="font-semibold text-gray-900 mb-2">What's Next:</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-2" /> You'll receive early access updates</li>
                <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-2" /> Beta invitation when available</li>
                <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-2" /> Exclusive demos and tutorials</li>
                {formData.betaTesting && (
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-2" /> Beta testing program participation</li>
                )}
                {formData.feedback && (
                  <li className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-2" /> Product feedback session invitations</li>
                )}
              </ul>
            </div>
          </div>
        )}

        {/* Form Content */}
        {!isSuccess && (
          <form onSubmit={handleSubmit} className="p-6">
            {/* Error Display */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-red-600 text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Tell Us About Yourself</h3>
                  <p className="text-gray-600">Basic information to get started</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                        placeholder="john@company.com"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Company *
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                        placeholder="Your Company"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Role *
                    </label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                      required
                    >
                      <option value="">Select your role</option>
                      <option value="Project Manager">Project Manager</option>
                      <option value="Delivery Manager">Delivery Manager</option>
                      <option value="Scrum Master">Scrum Master</option>
                      <option value="Product Manager">Product Manager</option>
                      <option value="Engineering Manager">Engineering Manager</option>
                      <option value="CTO/VP Engineering">CTO/VP Engineering</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Qualification */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Tell Us About Your Needs</h3>
                  <p className="text-gray-600">Help us understand your requirements</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Which tool interests you most? *
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {tools.map((tool) => (
                      <button
                        key={tool.name}
                        type="button"
                        onClick={() => handleToolSelection(tool.name)}
                        className={`p-4 border-2 rounded-xl text-center transition-all ${
                          formData.selectedTool === tool.name
                            ? 'border-accent-500 bg-accent-50 text-accent-700'
                            : 'border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        <div className="text-2xl mb-2">{tool.icon}</div>
                        <div className="text-sm font-medium">{tool.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Team Size *
                    </label>
                    <select
                      name="teamSize"
                      value={formData.teamSize}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                      required
                    >
                      <option value="">Select team size</option>
                      {teamSizes.map(size => (
                        <option key={size} value={size}>{size} people</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      When do you need this? *
                    </label>
                    <select
                      name="timeframe"
                      value={formData.timeframe}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                      required
                    >
                      <option value="">Select timeframe</option>
                      {timeframes.map(time => (
                        <option key={time} value={time}>{time}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Current Tools (Select all that apply)
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {currentToolsList.map(tool => (
                      <label key={tool} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={formData.currentTools.includes(tool)}
                          onChange={() => handleCurrentToolsChange(tool)}
                          className="h-4 w-4 text-accent-600 focus:ring-accent-500 border-gray-300 rounded mr-2"
                        />
                        <span className="text-sm text-gray-700">{tool}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Primary Challenge
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <textarea
                      name="primaryChallenge"
                      value={formData.primaryChallenge}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500"
                      placeholder="What's your biggest project management challenge?"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Preferences */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Almost Done!</h3>
                  <p className="text-gray-600">Set your preferences and join the waitlist</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    How would you like to receive updates?
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="notificationPreference"
                        value="email"
                        checked={formData.notificationPreference === 'email'}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-accent-600 focus:ring-accent-500"
                      />
                      <span className="ml-2 text-gray-700">Email updates</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="notificationPreference"
                        value="minimal"
                        checked={formData.notificationPreference === 'minimal'}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-accent-600 focus:ring-accent-500"
                      />
                      <span className="ml-2 text-gray-700">Minimal updates (launch only)</span>
                    </label>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Optional: Help Shape the Product</h4>
                  <div className="space-y-3">
                    <label className="flex items-start">
                      <input
                        type="checkbox"
                        name="betaTesting"
                        checked={formData.betaTesting}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-accent-600 focus:ring-accent-500 mt-0.5 mr-3"
                      />
                      <div>
                        <span className="text-gray-700 font-medium">Join Beta Testing Program</span>
                        <p className="text-sm text-gray-600">Get early access to test features and provide feedback</p>
                      </div>
                    </label>
                    <label className="flex items-start">
                      <input
                        type="checkbox"
                        name="feedback"
                        checked={formData.feedback}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-accent-600 focus:ring-accent-500 mt-0.5 mr-3"
                      />
                      <div>
                        <span className="text-gray-700 font-medium">Product Feedback Sessions</span>
                        <p className="text-sm text-gray-600">Participate in user interviews and feature discussions</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={handleBack}
                className={`flex items-center px-6 py-3 rounded-xl font-medium transition-colors ${
                  currentStep === 1
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-gray-100'
                }`}
                disabled={currentStep === 1}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </button>

              {currentStep < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn btn-accent rounded-xl px-6 py-3 flex items-center"
                  disabled={
                    (currentStep === 1 && (!formData.fullName || !formData.email || !formData.company || !formData.role)) ||
                    (currentStep === 2 && (!formData.selectedTool || !formData.teamSize || !formData.timeframe))
                  }
                >
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleJoinWaitlist}
                  disabled={isSubmitting}
                  className="btn btn-accent rounded-xl px-8 py-3 flex items-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Joining...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-2 h-4 w-4" />
                      Join Waitlist
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default EarlyAccessModal; 