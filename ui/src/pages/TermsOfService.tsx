import React, { useEffect } from 'react';
import { FileText, Scale, AlertTriangle, CheckCircle, XCircle, Gavel } from 'lucide-react';

const TermsOfService: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary-600 to-secondary-800 text-white py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-full p-4">
                <Scale className="h-12 w-12 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms of Service</h1>
            <p className="text-xl text-secondary-100 max-w-3xl mx-auto">
              Please read these terms carefully before using Agilopedia's services. 
              By accessing our website or services, you agree to be bound by these terms.
            </p>
            <div className="mt-8 text-secondary-200">
              <p>Effective Date: {new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            
            {/* Acceptance of Terms */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <CheckCircle className="h-8 w-8 text-accent-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Acceptance of Terms</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-4">
                  By accessing and using Agilopedia's website and services, you accept and agree to be bound by 
                  the terms and provision of this agreement. If you do not agree to abide by the above, 
                  please do not use this service.
                </p>
                <p className="text-gray-600 mb-4">
                  These Terms of Service ("Terms") govern your use of Agilopedia's consulting services, 
                  website, and related platforms operated by Agilopedia ("us", "we", or "our").
                </p>
              </div>
            </div>

            {/* Services Description */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <FileText className="h-8 w-8 text-primary-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Services Description</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-4">
                  Agilopedia provides agile consulting services, including but not limited to:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-6">
                  <li>Delivery Excellence Program</li>
                  <li>Agile PM Enablement</li>
                  <li>Agile Transformation Blueprint</li>
                  <li>Agile Launch Setup</li>
                  <li>Related consulting and advisory services</li>
                </ul>
                <p className="text-gray-600 mb-4">
                  All services are provided on a contractual basis with specific terms agreed upon 
                  in individual service agreements.
                </p>
              </div>
            </div>

            {/* User Responsibilities */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <CheckCircle className="h-8 w-8 text-secondary-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">User Responsibilities</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-4">You agree to:</p>
                <ul className="list-disc pl-6 text-gray-600 mb-6">
                  <li>Provide accurate and complete information when requested</li>
                  <li>Use our services only for lawful purposes</li>
                  <li>Respect intellectual property rights</li>
                  <li>Not interfere with or disrupt our services</li>
                  <li>Maintain confidentiality of any proprietary information shared</li>
                  <li>Comply with all applicable laws and regulations</li>
                </ul>
              </div>
            </div>

            {/* Intellectual Property */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Gavel className="h-8 w-8 text-accent-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Intellectual Property</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Our Content</h3>
                <p className="text-gray-600 mb-4">
                  All content, materials, and intellectual property on our website and in our services 
                  remain the property of Agilopedia, including:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-6">
                  <li>Methodologies, frameworks, and best practices</li>
                  <li>Templates, tools, and documentation</li>
                  <li>Training materials and presentations</li>
                  <li>Website content, design, and branding</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-800 mb-4">Client Content</h3>
                <p className="text-gray-600 mb-4">
                  You retain ownership of your business information, data, and materials. 
                  We may use anonymized insights for service improvement purposes.
                </p>
              </div>
            </div>

            {/* Limitations and Disclaimers */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <AlertTriangle className="h-8 w-8 text-red-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Limitations and Disclaimers</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Service Limitations</h3>
                <p className="text-gray-600 mb-4">
                  Our services are provided on an "as is" basis. While we strive to deliver 
                  high-quality consulting services, we cannot guarantee specific outcomes or results.
                </p>

                <h3 className="text-xl font-semibold text-gray-800 mb-4">Liability Limitation</h3>
                <p className="text-gray-600 mb-4">
                  Agilopedia's total liability for any claims arising from our services shall not 
                  exceed the amount paid for the specific service giving rise to the claim.
                </p>

                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                  <p className="text-sm text-red-800">
                    <strong>Important:</strong> We are not liable for indirect, incidental, special, 
                    consequential, or punitive damages, including loss of profits or business opportunities.
                  </p>
                </div>
              </div>
            </div>

            {/* Termination */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <XCircle className="h-8 w-8 text-red-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Termination</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-4">
                  Either party may terminate services according to the terms specified in 
                  individual service agreements. We reserve the right to:
                </p>
                <ul className="list-disc pl-6 text-gray-600 mb-6">
                  <li>Terminate access to our website for violations of these terms</li>
                  <li>Discontinue services with appropriate notice</li>
                  <li>Modify or update these terms with advance notification</li>
                </ul>
              </div>
            </div>

            {/* Governing Law */}
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Scale className="h-8 w-8 text-primary-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Governing Law</h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-600 mb-4">
                  These Terms shall be interpreted and governed by the laws of the jurisdiction 
                  in which Agilopedia operates, without regard to conflict of law provisions.
                </p>
                <p className="text-gray-600 mb-4">
                  Any disputes arising from these Terms or our services shall be resolved through 
                  binding arbitration or in the courts of competent jurisdiction.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-lg p-8">
              <div className="flex items-center mb-6">
                <FileText className="h-8 w-8 text-accent-600 mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">Questions About These Terms</h2>
              </div>
              
              <p className="text-gray-600 mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              
              <div className="space-y-2 text-gray-600">
                <p><strong>Email:</strong> info@agilopedia.com</p>
                <p><strong>Subject Line:</strong> Terms of Service Inquiry</p>
              </div>
              
              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Updates:</strong> We may revise these Terms from time to time. 
                  The most current version will always be posted on our website. 
                  Continued use of our services constitutes acceptance of revised terms.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService; 