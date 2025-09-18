import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, Shield, Brain, Database } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface ChecklistSection {
  section: string;
  content: string;
  isRequired?: boolean;
}

const GoNoGoChecklistTemplate: React.FC = () => {
  const [sections, setSections] = useState<ChecklistSection[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize Go/No-Go checklist sections for LLM/Gen AI projects
    const checklistSections: ChecklistSection[] = [
      {
        section: "Project Information",
        content: "Basic project identification and release details",
        isRequired: true
      },
      {
        section: "Technical Readiness",
        content: "LLM model performance, API stability, and infrastructure readiness",
        isRequired: true
      },
      {
        section: "Data & Model Quality",
        content: "Training data quality, model accuracy, and bias assessment",
        isRequired: true
      },
      {
        section: "Security & Compliance",
        content: "Data privacy, security measures, and regulatory compliance",
        isRequired: true
      },
      {
        section: "Performance & Scalability",
        content: "Response times, throughput, and system capacity",
        isRequired: true
      },
      {
        section: "User Experience & Testing",
        content: "User acceptance testing, edge case handling, and feedback incorporation",
        isRequired: true
      },
      {
        section: "Business Readiness",
        content: "Stakeholder approval, documentation, and support processes",
        isRequired: true
      },
      {
        section: "Risk Assessment",
        content: "Identified risks, mitigation strategies, and rollback plans",
        isRequired: true
      },
      {
        section: "Final Decision",
        content: "Go/No-Go decision and next steps",
        isRequired: true
      }
    ];

    setSections(checklistSections);
  }, []);

  const downloadExcel = () => {
    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    
    // Create Go/No-Go Checklist worksheet
    const wsData = [
      // Header
      ['GO/NO-GO RELEASE CHECKLIST - LLM/Gen AI PROJECT', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Project Information Section
      ['PROJECT INFORMATION', '', '', '', '', ''],
      ['Project Name:', '[Enter project name]', '', '', '', ''],
      ['Release Version:', '[Enter version number]', '', '', '', ''],
      ['Release Date:', '[Enter planned release date]', '', '', '', ''],
      ['Project Manager:', '[Enter PM name]', '', '', '', ''],
      ['Technical Lead:', '[Enter tech lead name]', '', '', '', ''],
      ['Product Owner:', '[Enter PO name]', '', '', '', ''],
      ['Review Date:', '[Enter review date]', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Instructions
      ['INSTRUCTIONS', '', '', '', '', ''],
      ['Mark each item as: ✓ (Complete), ⚠ (Partially Complete), ✗ (Not Complete)', '', '', '', '', ''],
      ['All "Critical" items must be ✓ for GO decision', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Technical Readiness
      ['TECHNICAL READINESS', '', '', '', '', ''],
      ['Item', 'Status', 'Priority', 'Notes', 'Owner', ''],
      ['LLM model deployed to production environment', '[ ]', 'Critical', '', '', ''],
      ['API endpoints tested and responding correctly', '[ ]', 'Critical', '', '', ''],
      ['Model versioning and rollback capability verified', '[ ]', 'Critical', '', '', ''],
      ['Infrastructure scaling configured and tested', '[ ]', 'High', '', '', ''],
      ['Monitoring and alerting systems active', '[ ]', 'Critical', '', '', ''],
      ['Load balancing and failover mechanisms tested', '[ ]', 'High', '', '', ''],
      ['Database connections and queries optimized', '[ ]', 'High', '', '', ''],
      ['Third-party integrations tested end-to-end', '[ ]', 'High', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Data & Model Quality
      ['DATA & MODEL QUALITY', '', '', '', '', ''],
      ['Item', 'Status', 'Priority', 'Notes', 'Owner', ''],
      ['Model accuracy meets acceptance criteria (specify %)', '[ ]', 'Critical', '', '', ''],
      ['Bias testing completed and results documented', '[ ]', 'Critical', '', '', ''],
      ['Edge case scenarios tested and handled', '[ ]', 'Critical', '', '', ''],
      ['Training data quality validated', '[ ]', 'Critical', '', '', ''],
      ['Model hallucination testing completed', '[ ]', 'Critical', '', '', ''],
      ['Response consistency verified across test cases', '[ ]', 'High', '', '', ''],
      ['Content filtering and safety measures active', '[ ]', 'Critical', '', '', ''],
      ['Model output validation rules implemented', '[ ]', 'High', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Security & Compliance
      ['SECURITY & COMPLIANCE', '', '', '', '', ''],
      ['Item', 'Status', 'Priority', 'Notes', 'Owner', ''],
      ['Data privacy compliance verified (GDPR, CCPA, etc.)', '[ ]', 'Critical', '', '', ''],
      ['PII data handling procedures implemented', '[ ]', 'Critical', '', '', ''],
      ['API security measures (authentication, authorization)', '[ ]', 'Critical', '', '', ''],
      ['Data encryption in transit and at rest verified', '[ ]', 'Critical', '', '', ''],
      ['Audit logging implemented and tested', '[ ]', 'High', '', '', ''],
      ['Penetration testing completed', '[ ]', 'High', '', '', ''],
      ['Regulatory compliance requirements met', '[ ]', 'Critical', '', '', ''],
      ['Data retention and deletion policies active', '[ ]', 'High', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Performance & Scalability
      ['PERFORMANCE & SCALABILITY', '', '', '', '', ''],
      ['Item', 'Status', 'Priority', 'Notes', 'Owner', ''],
      ['Response time SLA met (specify target)', '[ ]', 'Critical', '', '', ''],
      ['Throughput requirements satisfied', '[ ]', 'Critical', '', '', ''],
      ['Auto-scaling policies configured and tested', '[ ]', 'High', '', '', ''],
      ['Peak load testing completed successfully', '[ ]', 'Critical', '', '', ''],
      ['Memory and CPU utilization within limits', '[ ]', 'High', '', '', ''],
      ['Concurrent user capacity verified', '[ ]', 'High', '', '', ''],
      ['Rate limiting and throttling mechanisms active', '[ ]', 'High', '', '', ''],
      ['Caching strategies implemented and optimized', '[ ]', 'Medium', '', '', ''],
      ['', '', '', '', '', ''],
      
      // User Experience & Testing
      ['USER EXPERIENCE & TESTING', '', '', '', '', ''],
      ['Item', 'Status', 'Priority', 'Notes', 'Owner', ''],
      ['User Acceptance Testing (UAT) completed', '[ ]', 'Critical', '', '', ''],
      ['End-to-end user journeys tested', '[ ]', 'Critical', '', '', ''],
      ['Error handling and user messaging verified', '[ ]', 'Critical', '', '', ''],
      ['Accessibility requirements met', '[ ]', 'High', '', '', ''],
      ['Mobile responsiveness tested', '[ ]', 'High', '', '', ''],
      ['User feedback incorporated into final version', '[ ]', 'High', '', '', ''],
      ['Graceful degradation when model unavailable', '[ ]', 'Critical', '', '', ''],
      ['User training materials prepared', '[ ]', 'Medium', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Business Readiness
      ['BUSINESS READINESS', '', '', '', '', ''],
      ['Item', 'Status', 'Priority', 'Notes', 'Owner', ''],
      ['Business stakeholder sign-off obtained', '[ ]', 'Critical', '', '', ''],
      ['User documentation completed and reviewed', '[ ]', 'Critical', '', '', ''],
      ['Support team trained and ready', '[ ]', 'Critical', '', '', ''],
      ['Communication plan executed', '[ ]', 'High', '', '', ''],
      ['Training sessions scheduled and conducted', '[ ]', 'High', '', '', ''],
      ['Help desk procedures and FAQs prepared', '[ ]', 'High', '', '', ''],
      ['Success metrics and KPIs defined', '[ ]', 'High', '', '', ''],
      ['Post-launch monitoring plan established', '[ ]', 'High', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Risk Assessment
      ['RISK ASSESSMENT', '', '', '', '', ''],
      ['Risk Item', 'Impact', 'Probability', 'Mitigation Plan', 'Status', ''],
      ['Model performance degradation in production', 'High', 'Low', 'Rollback plan + monitoring', '[ ]', ''],
      ['Unexpected high usage volume', 'Medium', 'Medium', 'Auto-scaling + rate limiting', '[ ]', ''],
      ['Data quality issues discovered post-launch', 'High', 'Low', 'Data validation + monitoring', '[ ]', ''],
      ['Security vulnerability exploitation', 'High', 'Low', 'Security measures + incident response', '[ ]', ''],
      ['User adoption lower than expected', 'Medium', 'Medium', 'Training + support enhancement', '[ ]', ''],
      ['Third-party service dependencies fail', 'High', 'Medium', 'Fallback mechanisms + SLA monitoring', '[ ]', ''],
      ['', '', '', '', '', ''],
      
      // Known Issues
      ['KNOWN ISSUES', '', '', '', '', ''],
      ['Issue Description', 'Severity', 'Workaround', 'Fix Timeline', 'Accept?', ''],
      ['[Describe any known issues]', '[Low/Med/High]', '[Workaround if available]', '[When will be fixed]', '[ ]', ''],
      ['', '', '', '', '', ''],
      
      // Final Decision
      ['FINAL DECISION', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['OVERALL ASSESSMENT:', '', '', '', '', ''],
      ['Total Critical Items:', '[X] Complete / [Y] Total', '', '', '', ''],
      ['Total High Priority Items:', '[X] Complete / [Y] Total', '', '', '', ''],
      ['Overall Readiness Score:', '[X]%', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      ['DECISION CRITERIA:', '', '', '', '', ''],
      ['✓ All Critical items must be complete', '', '', '', '', ''],
      ['✓ 90%+ of High priority items must be complete', '', '', '', '', ''],
      ['✓ No unacceptable risks with High impact and High probability', '', '', '', '', ''],
      ['✓ Business stakeholder approval obtained', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      ['FINAL DECISION: [ ] GO  [ ] NO-GO', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['Decision Rationale:', '', '', '', '', ''],
      ['[Explain the reasoning behind the Go/No-Go decision]', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      ['Next Steps:', '', '', '', '', ''],
      ['If GO: [List immediate post-launch actions]', '', '', '', '', ''],
      ['If NO-GO: [List actions needed before next review]', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Approval Section
      ['DECISION APPROVAL', '', '', '', '', ''],
      ['Role', 'Name', 'Decision', 'Date', 'Signature', ''],
      ['Project Manager', '[PM Name]', '[ ] GO [ ] NO-GO', '', '', ''],
      ['Technical Lead', '[Tech Lead Name]', '[ ] GO [ ] NO-GO', '', '', ''],
      ['Product Owner', '[PO Name]', '[ ] GO [ ] NO-GO', '', '', ''],
      ['Security Lead', '[Security Lead Name]', '[ ] GO [ ] NO-GO', '', '', ''],
      ['Business Sponsor', '[Sponsor Name]', '[ ] GO [ ] NO-GO', '', '', ''],
      ['', '', '', '', '', '']
    ];

    // Create worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(wsData);
    
    // Set column widths
    worksheet['!cols'] = [
      { width: 35 }, // Item/Description
      { width: 15 }, // Status/Impact
      { width: 15 }, // Priority/Probability
      { width: 30 }, // Notes/Mitigation
      { width: 15 }, // Owner/Status
      { width: 10 }  // Extra column
    ];
    
    // Add merged cells for headers
    if (!worksheet['!merges']) worksheet['!merges'] = [];
    worksheet['!merges'].push({ s: { r: 0, c: 0 }, e: { r: 0, c: 5 } }); // Merge header row
    
    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Go-No-Go Checklist');

    // Create a summary sheet
    const summaryData = [
      ['GO/NO-GO CHECKLIST TEMPLATE', ''],
      ['', ''],
      ['Purpose', 'This template provides a comprehensive framework for assessing LLM/Gen AI project readiness before release'],
      ['Usage', 'Fill in the status for each checklist item and make an informed Go/No-Go decision'],
      ['', ''],
      ['Required Sections:', ''],
      ['• Project Information', 'Basic details about the project and release'],
      ['• Technical Readiness', 'Model deployment and infrastructure verification'],
      ['• Data & Model Quality', 'AI model performance and accuracy assessment'],
      ['• Security & Compliance', 'Data privacy and regulatory compliance checks'],
      ['• Performance & Scalability', 'System performance and capacity validation'],
      ['• User Experience & Testing', 'User testing and acceptance verification'],
      ['• Business Readiness', 'Stakeholder approval and support preparation'],
      ['• Risk Assessment', 'Risk identification and mitigation planning'],
      ['• Final Decision', 'Go/No-Go decision with rationale'],
      ['', ''],
      ['Decision Criteria:', ''],
      ['• All Critical items must be Complete (✓)', ''],
      ['• 90%+ of High priority items must be Complete', ''],
      ['• No High impact + High probability risks', ''],
      ['• Business stakeholder approval obtained', ''],
      ['', ''],
      ['Status Indicators:', ''],
      ['• ✓ Complete - Item fully satisfied', ''],
      ['• ⚠ Partially Complete - Item mostly done with minor gaps', ''],
      ['• ✗ Not Complete - Item not ready or significant issues', ''],
      ['', ''],
      ['Tips for Success:', ''],
      ['• Involve all key stakeholders in the assessment', ''],
      ['• Be honest about readiness - rushing can cause bigger issues', ''],
      ['• Have clear rollback plans for production deployments', ''],
      ['• Monitor all critical metrics closely post-launch', ''],
      ['• Document all decisions and rationale for future reference', '']
    ];

    const summaryWs = XLSX.utils.aoa_to_sheet(summaryData);
    summaryWs['!cols'] = [{ wch: 30 }, { wch: 60 }];
    
    XLSX.utils.book_append_sheet(workbook, summaryWs, 'Instructions');

    // Generate and download file
    const fileName = 'LLM_Go_NoGo_Checklist_Template.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-600 to-accent-600 text-white py-20 pt-32">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            {/* Back Navigation */}
            <button 
              onClick={() => navigate('/templates')}
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Templates
            </button>

            <div className="flex items-center justify-between mb-8">
              <div className="flex-1">
                <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                  <Shield className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Go/No-Go Checklist
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Comprehensive readiness assessment checklist specifically designed for LLM and Gen AI project releases. 
                  Ensure your AI system is technically sound, secure, and ready for production.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Go/No-Go Checklist</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Format</div>
                    <div className="text-white">Excel (.xlsx)</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Sections</div>
                    <div className="text-white">{sections.length} Comprehensive</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Usage</div>
                    <div className="text-white">Release Readiness</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Shield className="h-32 w-32 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Template Sections */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            
            {/* Controls */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-700">Go/No-Go Assessment Sections</h2>
                  <span className="bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-medium">
                    {sections.filter(s => s.isRequired).length} Critical
                  </span>
                </div>
                <button 
                  onClick={downloadExcel}
                  className="btn btn-accent rounded-xl px-6 py-3 font-semibold flex items-center gap-2 hover:shadow-lg transition-all"
                >
                  <Download className="h-4 w-4" />
                  Download Template
                </button>
              </div>
            </div>

            {/* Sections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {sections.map((section, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                        section.isRequired ? 'bg-accent-600' : 'bg-gray-400'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{section.section}</h3>
                        {section.isRequired && (
                          <span className="text-xs text-accent-600 font-medium">Critical</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {section.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Features Grid */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Template Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Brain className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">AI-Specific Criteria</h4>
                  <p className="text-sm text-gray-600">Model accuracy, bias testing, hallucination detection</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Shield className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Security Assessment</h4>
                  <p className="text-sm text-gray-600">Data privacy, API security, compliance verification</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Performance Validation</h4>
                  <p className="text-sm text-gray-600">Response times, scalability, load testing results</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <CheckCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Decision Framework</h4>
                  <p className="text-sm text-gray-600">Clear Go/No-Go criteria with stakeholder approval</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Assess Your LLM Project?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">{sections.length} comprehensive sections</span> with 
                    <span className="font-semibold text-accent-600"> AI-specific criteria</span> and decision framework.
                  </p>
                </div>
                <button
                  onClick={() => navigate('/templates')}
                  className="btn border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white rounded-xl px-6 py-3 font-semibold transition-colors"
                >
                  Browse More Templates
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GoNoGoChecklistTemplate; 