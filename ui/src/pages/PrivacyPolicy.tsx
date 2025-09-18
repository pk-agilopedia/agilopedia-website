import React, { useEffect } from 'react';
import { Shield, Lock, Eye, Database, UserCheck, AlertCircle } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-full p-4">
                <Shield className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Your privacy is important to us. This policy outlines how Agilopedia collects, 
              uses, and protects your personal information.
            </p>
            <div className="mt-8 text-primary-200">
              <p>Last updated: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            
            {/* Information We Collect */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Database className="h-8 w-8 text-primary-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Information We Collect</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Personal Information</h3>
                <p className="text-gray-600 mb-4">
                  When you contact us through our website forms or services, we may collect:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-6">
                  <li>Name and contact information (email, phone number)</li>
                  <li>Company name and job title</li>
                  <li>Project requirements and service preferences</li>
                  <li>Communication preferences and preferred contact times</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-800 mb-4">Automatically Collected Information</h3>
                <ul className="list-disc pl-6 text-gray-600 mb-6">
                  <li>IP address and browser information</li>
                  <li>Website usage patterns and analytics data</li>
                  <li>Device information and operating system</li>
                  <li>Referral sources and page views</li>
                </ul>
              </div>
            </div>

            {/* How We Use Information */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <UserCheck className="h-8 w-8 text-secondary-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">How We Use Your Information</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-4">We use your information to:</p>
                <ul className="list-disc pl-6 text-gray-600 mb-6">
                  <li>Respond to your inquiries and provide requested services</li>
                  <li>Schedule consultations and follow-up communications</li>
                  <li>Send relevant information about our services</li>
                  <li>Improve our website and service offerings</li>
                  <li>Analyze website usage and optimize user experience</li>
                  <li>Comply with legal requirements and protect our rights</li>
                </ul>
              </div>
            </div>

            {/* Information Sharing */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Eye className="h-8 w-8 text-accent-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Information Sharing</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-4">
                  We do not sell, trade, or rent your personal information to third parties. 
                  We may share information only in the following circumstances:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-6">
                  <li>With your explicit consent</li>
                  <li>To comply with legal obligations or valid legal requests</li>
                  <li>To protect and defend our rights and property</li>
                  <li>With trusted service providers who assist in our operations (under strict confidentiality)</li>
                  <li>In connection with a business transfer or merger (with notice to you)</li>
                </ul>
              </div>
            </div>

            {/* Data Security */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Lock className="h-8 w-8 text-primary-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Data Security</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-4">
                  We implement appropriate technical and organizational measures to protect your 
                  personal information:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-6">
                  <li>Encryption of data in transit and at rest</li>
                  <li>Regular security assessments and updates</li>
                  <li>Access controls and authentication measures</li>
                  <li>Secure hosting and database management</li>
                  <li>Employee training on data protection practices</li>
                </ul>
              </div>
            </div>

            {/* Your Rights */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <UserCheck className="h-8 w-8 text-secondary-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Your Rights</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-4">You have the right to:</p>
                <ul className="list-disc pl-6 text-gray-600 mb-6">
                  <li>Access and review your personal information</li>
                  <li>Request corrections to inaccurate information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Object to or restrict processing of your information</li>
                  <li>Withdraw consent for data processing</li>
                  <li>Request data portability where applicable</li>
                </ul>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="flex items-center mb-6">
                <AlertCircle className="h-8 w-8 text-accent-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Contact Us</h2>
              </div>
              
              <p className="text-gray-600 mb-4">
                If you have questions about this Privacy Policy or wish to exercise your rights, 
                please contact us:
              </p>
              
              <div className="space-y-2 text-gray-600">
                <p><strong>Email:</strong> info@agilopedia.com</p>
                <p><strong>Subject Line:</strong> Privacy Policy Inquiry</p>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Note:</strong> This privacy policy may be updated periodically. 
                  We will notify you of significant changes by posting the updated policy on our website.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy; 