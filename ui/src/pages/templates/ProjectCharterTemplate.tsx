import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, Users, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface ProjectCharterSection {
  section: string;
  content: string;
  isRequired?: boolean;
}

const ProjectCharterTemplate: React.FC = () => {
  const [sections, setSections] = useState<ProjectCharterSection[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize project charter sections
    const charterSections: ProjectCharterSection[] = [
      {
        section: "Project Information",
        content: "Basic project identification and key personnel information",
        isRequired: true
      },
      {
        section: "Project Description",
        content: "Detailed description of what the project will accomplish and its context",
        isRequired: true
      },
      {
        section: "Project Objectives",
        content: "Specific, measurable goals that the project will achieve",
        isRequired: true
      },
      {
        section: "Project Scope",
        content: "What is included and excluded from the project boundaries",
        isRequired: true
      },
      {
        section: "Key Stakeholders",
        content: "Primary individuals and groups affected by or influencing the project",
        isRequired: true
      },
      {
        section: "Success Criteria",
        content: "Measurable criteria that define project success",
        isRequired: true
      },
      {
        section: "High-Level Timeline",
        content: "Major phases and key milestone dates",
        isRequired: false
      },
      {
        section: "Budget & Resources",
        content: "Financial estimates and resource requirements",
        isRequired: false
      },
      {
        section: "Assumptions",
        content: "Key assumptions that the project planning is based upon",
        isRequired: false
      },
      {
        section: "Constraints",
        content: "Limitations that will impact project execution",
        isRequired: false
      },
      {
        section: "High-Level Risks",
        content: "Major risks that could impact project success",
        isRequired: false
      },
      {
        section: "Approval",
        content: "Sign-off section for project authorization",
        isRequired: true
      }
    ];

    setSections(charterSections);
  }, []);

  const downloadExcel = () => {
    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    
    // Create Project Charter worksheet
    const wsData = [
      // Header
      ['PROJECT CHARTER', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Project Information Section
      ['PROJECT INFORMATION', '', '', '', '', ''],
      ['Project Name:', '[Enter project name]', '', '', '', ''],
      ['Project Manager:', '[Enter PM name]', '', '', '', ''],
      ['Project Sponsor:', '[Enter sponsor name]', '', '', '', ''],
      ['Start Date:', '[Enter start date]', '', '', '', ''],
      ['End Date:', '[Enter end date]', '', '', '', ''],
      ['Budget:', '[Enter budget estimate]', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Project Description
      ['PROJECT DESCRIPTION', '', '', '', '', ''],
      ['[Provide a clear, concise description of what the project will accomplish', '', '', '', '', ''],
      ['and why it is being undertaken. Include the business problem or', '', '', '', '', ''],
      ['opportunity that the project addresses.]', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Project Objectives
      ['PROJECT OBJECTIVES', '', '', '', '', ''],
      ['1. [Specific, measurable objective #1]', '', '', '', '', ''],
      ['2. [Specific, measurable objective #2]', '', '', '', '', ''],
      ['3. [Specific, measurable objective #3]', '', '', '', '', ''],
      ['4. [Add additional objectives as needed]', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Project Scope
      ['PROJECT SCOPE', '', '', '', '', ''],
      ['In Scope:', '', '', '', '', ''],
      ['• [What will be included in the project]', '', '', '', '', ''],
      ['• [Key deliverables and features]', '', '', '', '', ''],
      ['• [Boundaries of work to be performed]', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['Out of Scope:', '', '', '', '', ''],
      ['• [What will NOT be included]', '', '', '', '', ''],
      ['• [Explicitly excluded items]', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Key Stakeholders
      ['KEY STAKEHOLDERS', '', '', '', '', ''],
      ['Name', 'Role', 'Responsibility', 'Contact Info', '', ''],
      ['[Sponsor Name]', 'Project Sponsor', 'Provide funding and strategic direction', '[Email/Phone]', '', ''],
      ['[PM Name]', 'Project Manager', 'Overall project execution and delivery', '[Email/Phone]', '', ''],
      ['[Business Owner]', 'Business Owner', 'Define requirements and acceptance', '[Email/Phone]', '', ''],
      ['[Tech Lead]', 'Technical Lead', 'Technical architecture and implementation', '[Email/Phone]', '', ''],
      ['', '', '', '', '', ''],
      
      // Success Criteria
      ['SUCCESS CRITERIA', '', '', '', '', ''],
      ['Criteria', 'Measurement', 'Target', '', '', ''],
      ['Budget Performance', 'Actual vs Planned Budget', 'Within ±5% of approved budget', '', '', ''],
      ['Schedule Performance', 'Actual vs Planned Timeline', 'Delivered on or before target date', '', '', ''],
      ['Quality Standards', 'Defect Rate', 'Less than 2% critical defects', '', '', ''],
      ['Stakeholder Satisfaction', 'Post-project survey', 'Average rating > 4.0/5.0', '', '', ''],
      ['', '', '', '', '', ''],
      
      // High-Level Timeline
      ['HIGH-LEVEL TIMELINE', '', '', '', '', ''],
      ['Phase', 'Start Date', 'End Date', 'Key Deliverables', '', ''],
      ['Initiation', '[Date]', '[Date]', 'Project Charter, Stakeholder Analysis', '', ''],
      ['Planning', '[Date]', '[Date]', 'Project Plan, Requirements Document', '', ''],
      ['Execution', '[Date]', '[Date]', 'Development, Testing, Implementation', '', ''],
      ['Closure', '[Date]', '[Date]', 'Final Deliverables, Lessons Learned', '', ''],
      ['', '', '', '', '', ''],
      
      // Budget & Resources
      ['BUDGET & RESOURCES', '', '', '', '', ''],
      ['Category', 'Estimated Cost', 'Notes', '', '', ''],
      ['Personnel', '[Amount]', '[Number of resources and roles]', '', '', ''],
      ['Technology/Software', '[Amount]', '[Licenses, hardware, etc.]', '', '', ''],
      ['External Services', '[Amount]', '[Consultants, vendors, etc.]', '', '', ''],
      ['Training', '[Amount]', '[Training and development costs]', '', '', ''],
      ['Other', '[Amount]', '[Miscellaneous expenses]', '', '', ''],
      ['TOTAL', '[Total Amount]', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Assumptions
      ['ASSUMPTIONS', '', '', '', '', ''],
      ['• [Key assumption about resources, timeline, or scope]', '', '', '', '', ''],
      ['• [Technology or infrastructure assumptions]', '', '', '', '', ''],
      ['• [Business process or organizational assumptions]', '', '', '', '', ''],
      ['• [External dependencies or market conditions]', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      // Constraints
      ['CONSTRAINTS', '', '', '', '', ''],
      ['• [Budget limitations]', '', '', '', '', ''],
      ['• [Timeline restrictions]', '', '', '', '', ''],
      ['• [Resource availability constraints]', '', '', '', '', ''],
      ['• [Technology or regulatory constraints]', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      
      // High-Level Risks
      ['HIGH-LEVEL RISKS', '', '', '', '', ''],
      ['Risk', 'Impact', 'Probability', 'Mitigation Strategy', '', ''],
      ['[Resource availability]', 'High', 'Medium', '[Cross-training, backup resources]', '', ''],
      ['[Technology challenges]', 'Medium', 'Low', '[Proof of concept, expert consultation]', '', ''],
      ['[Scope creep]', 'High', 'Medium', '[Change control process, stakeholder management]', '', ''],
      ['[External dependencies]', 'Medium', 'Medium', '[Regular communication, contingency planning]', '', ''],
      ['', '', '', '', '', ''],
      
      // Approval Section
      ['PROJECT APPROVAL', '', '', '', '', ''],
      ['Role', 'Name', 'Signature', 'Date', '', ''],
      ['Project Sponsor', '[Sponsor Name]', '', '', '', ''],
      ['Project Manager', '[PM Name]', '', '', '', ''],
      ['Business Owner', '[Business Owner Name]', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['By signing above, all parties agree to the project as defined in this charter.', '', '', '', '', '']
    ];

    const ws = XLSX.utils.aoa_to_sheet(wsData);

    // Set column widths
    ws['!cols'] = [
      { wch: 25 }, // A - Labels
      { wch: 30 }, // B - Content
      { wch: 20 }, // C - Additional info
      { wch: 25 }, // D - More content
      { wch: 15 }, // E - Extra
      { wch: 10 }  // F - Buffer
    ];

    // Add merged cells for headers
    if (!ws['!merges']) ws['!merges'] = [];
    ws['!merges'].push({ s: { r: 0, c: 0 }, e: { r: 0, c: 5 } }); // Merge header row

    // Add the worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, ws, 'Project Charter');

    // Create a summary sheet
    const summaryData = [
      ['PROJECT CHARTER TEMPLATE', ''],
      ['', ''],
      ['Purpose', 'This template provides a structured format for creating a comprehensive project charter'],
      ['Usage', 'Fill in the bracketed placeholders with your project-specific information'],
      ['', ''],
      ['Required Sections:', ''],
      ['• Project Information', 'Basic details about the project and key personnel'],
      ['• Project Description', 'Clear statement of what the project will accomplish'],
      ['• Project Objectives', 'Specific, measurable goals'],
      ['• Project Scope', 'What is included and excluded'],
      ['• Key Stakeholders', 'Primary individuals and groups involved'],
      ['• Success Criteria', 'How success will be measured'],
      ['• Approval', 'Authorization and sign-off'],
      ['', ''],
      ['Optional Sections:', ''],
      ['• High-Level Timeline', 'Major phases and milestones'],
      ['• Budget & Resources', 'Financial and resource estimates'],
      ['• Assumptions', 'Key assumptions underlying the project'],
      ['• Constraints', 'Limitations that will impact the project'],
      ['• High-Level Risks', 'Major risks and mitigation strategies'],
      ['', ''],
      ['Tips for Success:', ''],
      ['• Keep objectives specific and measurable', ''],
      ['• Clearly define scope boundaries', ''],
      ['• Identify all key stakeholders early', ''],
      ['• Get formal approval before proceeding', ''],
      ['• Review and update as needed throughout the project', '']
    ];

    const summaryWs = XLSX.utils.aoa_to_sheet(summaryData);
    summaryWs['!cols'] = [{ wch: 30 }, { wch: 60 }];
    
    XLSX.utils.book_append_sheet(workbook, summaryWs, 'Instructions');

    // Generate and download file
    const fileName = 'Project_Charter_Template.xlsx';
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
                  <FileText className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Project Charter
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Comprehensive project charter template to formally authorize your project. Define scope, 
                  objectives, stakeholders, and success criteria with this professional framework.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Project Charter</div>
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
                    <div className="text-white">Project Initiation</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Target className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Project Charter Sections</h2>
                  <span className="bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-medium">
                    {sections.filter(s => s.isRequired).length} Required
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
                          <span className="text-xs text-accent-600 font-medium">Required</span>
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
                    <FileText className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Structured Format</h4>
                  <p className="text-sm text-gray-600">Professional layout with all essential sections</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Users className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Stakeholder Matrix</h4>
                  <p className="text-sm text-gray-600">Comprehensive stakeholder identification and roles</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Success Criteria</h4>
                  <p className="text-sm text-gray-600">Clear metrics for measuring project success</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <CheckCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Approval Section</h4>
                  <p className="text-sm text-gray-600">Formal sign-off and authorization framework</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Start Your Project?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">{sections.length} comprehensive sections</span> with 
                    <span className="font-semibold text-accent-600"> professional formatting</span> and guidance.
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

export default ProjectCharterTemplate; 