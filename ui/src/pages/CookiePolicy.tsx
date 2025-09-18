import React, { useEffect } from 'react';
import { Cookie, Settings, BarChart3, Shield, Globe, Trash2 } from 'lucide-react';

const CookiePolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-accent-600 to-accent-800 text-white py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-full p-4">
                <Cookie className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Cookie Policy</h1>
            <p className="text-xl text-accent-100 max-w-3xl mx-auto">
              This policy explains how Agilopedia uses cookies and similar technologies 
              to enhance your browsing experience and improve our services.
            </p>
            <div className="mt-8 text-accent-200">
              <p>Last updated: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            
            {/* What Are Cookies */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Cookie className="h-8 w-8 text-accent-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">What Are Cookies?</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-4">
                  Cookies are small text files that are stored on your computer or mobile device 
                  when you visit a website. They help websites remember information about your visit, 
                  making it easier to visit the site again and making the site more useful to you.
                </p>
                <p className="text-gray-600 mb-4">
                  Similar technologies include web beacons, pixels, and local storage, which serve 
                  similar purposes to cookies.
                </p>
              </div>
            </div>

            {/* Types of Cookies */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Settings className="h-8 w-8 text-primary-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Types of Cookies We Use</h2>
              </div>
              
              <div className="space-y-8">
                {/* Essential Cookies */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Shield className="h-6 w-6 text-green-600 mr-3" />
                    <h3 className="text-xl font-semibold text-gray-800">Essential Cookies</h3>
                    <span className="ml-auto bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      Required
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">
                    These cookies are necessary for the website to function properly. They cannot be disabled.
                  </p>
                  <ul className="list-disc pl-6 text-gray-600">
                    <li>Session management and security</li>
                    <li>Form submission and validation</li>
                    <li>Load balancing and performance</li>
                    <li>Basic website functionality</li>
                  </ul>
                </div>

                {/* Analytics Cookies */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <BarChart3 className="h-6 w-6 text-blue-600 mr-3" />
                    <h3 className="text-xl font-semibold text-gray-800">Analytics Cookies</h3>
                    <span className="ml-auto bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      Optional
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">
                    These cookies help us understand how visitors interact with our website.
                  </p>
                  <ul className="list-disc pl-6 text-gray-600">
                    <li>Google Analytics for website traffic analysis</li>
                    <li>Page views and user behavior tracking</li>
                    <li>Performance optimization insights</li>
                    <li>Popular content identification</li>
                  </ul>
                </div>

                {/* Functional Cookies */}
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                  <div className="flex items-center mb-4">
                    <Settings className="h-6 w-6 text-purple-600 mr-3" />
                    <h3 className="text-xl font-semibold text-gray-800">Functional Cookies</h3>
                    <span className="ml-auto bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                      Optional
                    </span>
                  </div>
                  <p className="text-gray-600 mb-3">
                    These cookies enhance your experience by remembering your preferences.
                  </p>
                  <ul className="list-disc pl-6 text-gray-600">
                    <li>Language and region preferences</li>
                    <li>Theme and display settings</li>
                    <li>Form data remembering</li>
                    <li>User interface customizations</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Third-Party Cookies */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Globe className="h-8 w-8 text-secondary-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Third-Party Services</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-4">
                  We use third-party services that may set their own cookies:
                </p>
                
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">External Services</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <strong className="text-gray-800">Google Analytics</strong>
                        <p className="text-sm text-gray-600">Website analytics and performance tracking</p>
                      </div>
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">Analytics</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <div>
                        <strong className="text-gray-800">Calendly</strong>
                        <p className="text-sm text-gray-600">Meeting scheduling widget</p>
                      </div>
                      <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">Functional</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Managing Cookies */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Trash2 className="h-8 w-8 text-red-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Managing Your Cookie Preferences</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Browser Settings</h3>
                <p className="text-gray-600 mb-4">
                  You can control and manage cookies through your browser settings:
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Chrome</h4>
                    <p className="text-sm text-gray-600">
                      Settings → Privacy and Security → Cookies and other site data
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Firefox</h4>
                    <p className="text-sm text-gray-600">
                      Options → Privacy & Security → Cookies and Site Data
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Safari</h4>
                    <p className="text-sm text-gray-600">
                      Preferences → Privacy → Manage Website Data
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Edge</h4>
                    <p className="text-sm text-gray-600">
                      Settings → Cookies and site permissions → Cookies and site data
                    </p>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-800 mb-4">Opt-Out Options</h3>
                <ul className="list-disc pl-6 text-gray-600 mb-6">
                  <li>
                    <strong>Google Analytics:</strong> Use the{' '}
                    <a href="https://tools.google.com/dlpage/gaoptout" className="text-primary-600 hover:underline" target="_blank" rel="noopener noreferrer">
                      Google Analytics Opt-out Browser Add-on
                    </a>
                  </li>
                  <li><strong>All Analytics:</strong> Enable "Do Not Track" in your browser</li>
                  <li><strong>Essential Cookies:</strong> Cannot be disabled (required for website function)</li>
                </ul>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> Disabling certain cookies may affect website functionality 
                    and your user experience. Essential cookies cannot be disabled as they are 
                    necessary for the website to work properly.
                  </p>
                </div>
              </div>
            </div>

            {/* Updates to This Policy */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Settings className="h-8 w-8 text-accent-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Updates to This Policy</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-4">
                  We may update this Cookie Policy from time to time to reflect changes in our 
                  practices or applicable laws. When we make changes, we will update the "Last updated" 
                  date at the top of this policy.
                </p>
                <p className="text-gray-600 mb-4">
                  We encourage you to review this policy periodically to stay informed about 
                  our use of cookies and related technologies.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="flex items-center mb-6">
                <Cookie className="h-8 w-8 text-accent-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Questions About Cookies</h2>
              </div>
              
              <p className="text-gray-600 mb-4">
                If you have questions about our use of cookies or this policy, please contact us:
              </p>
              
              <div className="space-y-2 text-gray-600">
                <p><strong>Email:</strong> info@agilopedia.com</p>
                <p><strong>Subject Line:</strong> Cookie Policy Inquiry</p>
              </div>
              
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">
                  <strong>Your Consent:</strong> By continuing to use our website, you consent to 
                  our use of cookies as described in this policy. You can withdraw your consent 
                  at any time by adjusting your browser settings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CookiePolicy; 