import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Users, Target, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface RaciElement {
  element: string;
  description: string;
  category: 'Roles' | 'Responsibilities' | 'Framework';
}

const RaciMatrixTemplate: React.FC = () => {
  const [raciElements, setRaciElements] = useState<RaciElement[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize RACI matrix elements
    const elements: RaciElement[] = [
      // Roles Elements
      {
        element: "Responsible (R)",
        description: "The person who actually does the work or task. They are accountable for getting the job done.",
        category: "Roles"
      },
      {
        element: "Accountable (A)",
        description: "The person who is ultimately answerable for the activity or decision. Only one 'A' per task.",
        category: "Roles"
      },
      {
        element: "Consulted (C)",
        description: "People who provide input and expertise before work is done or decisions are made.",
        category: "Roles"
      },
      {
        element: "Informed (I)",
        description: "People who need to be kept up-to-date on progress or decisions but don't contribute.",
        category: "Roles"
      },
      // Responsibilities Elements
      {
        element: "Task Definition",
        description: "Clear identification and description of project activities and deliverables",
        category: "Responsibilities"
      },
      {
        element: "Stakeholder Mapping",
        description: "Identification of all team members and their roles in the project",
        category: "Responsibilities"
      },
      {
        element: "Authority Levels",
        description: "Defining decision-making authority and approval hierarchies",
        category: "Responsibilities"
      },
      {
        element: "Communication Flow",
        description: "Establishing who communicates with whom and when",
        category: "Responsibilities"
      },
      // Framework Elements
      {
        element: "Matrix Structure",
        description: "Visual grid showing tasks vs. team members with RACI assignments",
        category: "Framework"
      },
      {
        element: "Assignment Rules",
        description: "Guidelines for proper RACI assignment and avoiding conflicts",
        category: "Framework"
      },
      {
        element: "Review Process",
        description: "Regular review and updating of RACI assignments throughout the project",
        category: "Framework"
      },
      {
        element: "Conflict Resolution",
        description: "Process for resolving unclear or conflicting responsibilities",
        category: "Framework"
      }
    ];

    setRaciElements(elements);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const workbook = XLSX.utils.book_new();
    
    // RACI Matrix Sheet
    const raciMatrixData = [
      ['RACI RESPONSIBILITY ASSIGNMENT MATRIX', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      ['Project:', '[Enter Project Name]', '', 'Date:', '[Enter Date]', '', 'Version:', '[1.0]', ''],
      ['Project Manager:', '[Enter PM Name]', '', 'Prepared By:', '[Enter Name]', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      ['RACI LEGEND', '', '', '', '', '', '', '', ''],
      ['R = Responsible', 'Person who does the work', '', '', '', '', '', '', ''],
      ['A = Accountable', 'Person who is ultimately answerable (only one per task)', '', '', '', '', '', '', ''],
      ['C = Consulted', 'Person who provides input (two-way communication)', '', '', '', '', '', '', ''],
      ['I = Informed', 'Person who is kept informed (one-way communication)', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      ['STAKEHOLDER ROLES', '', '', '', '', '', '', '', ''],
      ['', 'Project Sponsor', 'Project Manager', 'Business Analyst', 'Tech Lead', 'Developer', 'Tester', 'End User', 'Additional Role'],
      ['TASK / DELIVERABLE', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      ['PROJECT INITIATION', '', '', '', '', '', '', '', ''],
      ['Define project charter', 'A', 'R', 'C', '', '', '', 'I', ''],
      ['Approve project funding', 'A', 'C', '', '', '', '', 'I', ''],
      ['Stakeholder identification', 'C', 'A', 'R', 'C', '', '', 'C', ''],
      ['Initial risk assessment', 'I', 'A', 'R', 'C', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      ['PROJECT PLANNING', '', '', '', '', '', '', '', ''],
      ['Create project plan', 'C', 'A', 'C', 'C', '', '', '', ''],
      ['Define requirements', 'C', 'C', 'A', 'R', 'C', '', 'C', ''],
      ['Technical architecture design', 'I', 'C', '', 'A', 'R', '', '', ''],
      ['Resource allocation', 'A', 'R', '', 'C', 'I', 'I', '', ''],
      ['Budget planning', 'A', 'R', 'C', '', '', '', '', ''],
      ['Timeline development', 'C', 'A', 'C', 'C', 'C', 'C', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      ['PROJECT EXECUTION', '', '', '', '', '', '', '', ''],
      ['Development work', 'I', 'C', '', 'C', 'A', '', '', ''],
      ['Code reviews', 'I', 'I', '', 'A', 'R', '', '', ''],
      ['Testing activities', 'I', 'C', 'C', 'C', 'C', 'A', 'C', ''],
      ['User acceptance testing', 'C', 'C', 'C', '', '', 'C', 'A', ''],
      ['Progress reporting', 'I', 'A', 'C', 'C', 'C', 'C', '', ''],
      ['Issue resolution', 'C', 'A', 'C', 'R', 'R', 'R', 'C', ''],
      ['', '', '', '', '', '', '', '', ''],
      ['PROJECT MONITORING', '', '', '', '', '', '', '', ''],
      ['Status meetings', 'C', 'A', 'R', 'R', 'R', 'R', 'I', ''],
      ['Quality assurance', 'I', 'C', 'C', 'C', 'C', 'A', 'C', ''],
      ['Risk monitoring', 'C', 'A', 'R', 'C', 'I', 'I', '', ''],
      ['Budget tracking', 'A', 'R', '', '', '', '', '', ''],
      ['Schedule monitoring', 'C', 'A', 'C', 'C', 'C', 'C', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      ['PROJECT CLOSURE', '', '', '', '', '', '', '', ''],
      ['Final deliverable approval', 'A', 'C', 'C', '', '', '', 'C', ''],
      ['Documentation handover', 'I', 'C', 'R', 'C', 'C', 'C', 'I', ''],
      ['Lessons learned session', 'C', 'A', 'R', 'C', 'C', 'C', 'C', ''],
      ['Project closure report', 'C', 'A', 'R', '', '', '', '', ''],
      ['Resource release', 'A', 'R', '', 'I', 'I', 'I', '', '']
    ];

    const raciWs = XLSX.utils.aoa_to_sheet(raciMatrixData);
    raciWs['!cols'] = [
      { wch: 30 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }
    ];
    XLSX.utils.book_append_sheet(workbook, raciWs, 'RACI Matrix');

    // Guidelines Sheet
    const guidelinesData = [
      ['RACI MATRIX GUIDELINES', ''],
      ['', ''],
      ['PURPOSE', ''],
      ['The RACI matrix is a responsibility assignment matrix that helps clarify roles', ''],
      ['and responsibilities for project tasks and deliverables. It eliminates confusion', ''],
      ['about who does what and ensures accountability across the team.', ''],
      ['', ''],
      ['HOW TO USE THIS TEMPLATE', ''],
      ['1. List all project tasks/deliverables in the leftmost column', ''],
      ['2. List all stakeholders/roles across the top row', ''],
      ['3. Assign RACI codes at each intersection:', ''],
      ['   • R = Responsible (does the work)', ''],
      ['   • A = Accountable (ultimately answerable)', ''],
      ['   • C = Consulted (provides input)', ''],
      ['   • I = Informed (kept up-to-date)', ''],
      ['', ''],
      ['BEST PRACTICES', ''],
      ['✓ Each task should have exactly ONE Accountable person', ''],
      ['✓ Each task should have at least one Responsible person', ''],
      ['✓ Avoid too many Consulted roles (can slow down decisions)', ''],
      ['✓ Keep Informed lists focused (information overload)', ''],
      ['✓ Review and update the matrix regularly', ''],
      ['✓ Get stakeholder agreement on assignments', ''],
      ['', ''],
      ['COMMON MISTAKES TO AVOID', ''],
      ['✗ Multiple Accountable people for one task', ''],
      ['✗ No Accountable person assigned', ''],
      ['✗ Too many people in Consulted role', ''],
      ['✗ Not updating the matrix when roles change', ''],
      ['✗ Making assignments without stakeholder input', ''],
      ['', ''],
      ['RACI vs OTHER MODELS', ''],
      ['RACI-VS (adds Verifies and Signs off)', ''],
      ['RASCI (adds Supports between R and A)', ''],
      ['DACI (Driver, Approver, Contributors, Informed)', ''],
      ['Choose the model that best fits your organization and project needs.', ''],
      ['', ''],
      ['ESCALATION PROCESS', ''],
      ['When conflicts arise:', ''],
      ['1. Try to resolve at team level first', ''],
      ['2. Escalate to project manager if needed', ''],
      ['3. Involve project sponsor for major conflicts', ''],
      ['4. Document resolution and update matrix', '']
    ];

    const guidelinesWs = XLSX.utils.aoa_to_sheet(guidelinesData);
    guidelinesWs['!cols'] = [{ wch: 60 }, { wch: 20 }];
    XLSX.utils.book_append_sheet(workbook, guidelinesWs, 'Guidelines');

    // Blank Template Sheet
    const blankTemplateData = [
      ['RACI MATRIX - BLANK TEMPLATE', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['Project:', '[Enter Project Name]', '', 'Date:', '[Enter Date]', '', 'Version:', '[1.0]'],
      ['Project Manager:', '[Enter PM Name]', '', 'Prepared By:', '[Enter Name]', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['RACI LEGEND', '', '', '', '', '', '', ''],
      ['R = Responsible | A = Accountable | C = Consulted | I = Informed', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['', '[Role 1]', '[Role 2]', '[Role 3]', '[Role 4]', '[Role 5]', '[Role 6]', '[Role 7]'],
      ['TASK / DELIVERABLE', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['[Phase 1: Project Initiation]', '', '', '', '', '', '', ''],
      ['[Task 1]', '', '', '', '', '', '', ''],
      ['[Task 2]', '', '', '', '', '', '', ''],
      ['[Task 3]', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['[Phase 2: Project Planning]', '', '', '', '', '', '', ''],
      ['[Task 1]', '', '', '', '', '', '', ''],
      ['[Task 2]', '', '', '', '', '', '', ''],
      ['[Task 3]', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['[Phase 3: Project Execution]', '', '', '', '', '', '', ''],
      ['[Task 1]', '', '', '', '', '', '', ''],
      ['[Task 2]', '', '', '', '', '', '', ''],
      ['[Task 3]', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['[Phase 4: Project Monitoring]', '', '', '', '', '', '', ''],
      ['[Task 1]', '', '', '', '', '', '', ''],
      ['[Task 2]', '', '', '', '', '', '', ''],
      ['[Task 3]', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['[Phase 5: Project Closure]', '', '', '', '', '', '', ''],
      ['[Task 1]', '', '', '', '', '', '', ''],
      ['[Task 2]', '', '', '', '', '', '', ''],
      ['[Task 3]', '', '', '', '', '', '', '']
    ];

    const blankWs = XLSX.utils.aoa_to_sheet(blankTemplateData);
    blankWs['!cols'] = [
      { wch: 30 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }
    ];
    XLSX.utils.book_append_sheet(workbook, blankWs, 'Blank Template');

    // Example Roles Sheet
    const rolesData = [
      ['COMMON PROJECT ROLES', 'TYPICAL RESPONSIBILITIES'],
      ['', ''],
      ['PROJECT SPONSOR', ''],
      ['• Provides project funding and resources', ''],
      ['• Makes high-level decisions', ''],
      ['• Removes organizational obstacles', ''],
      ['• Provides strategic direction', ''],
      ['', ''],
      ['PROJECT MANAGER', ''],
      ['• Overall project execution', ''],
      ['• Team coordination and communication', ''],
      ['• Schedule and budget management', ''],
      ['• Risk and issue management', ''],
      ['', ''],
      ['BUSINESS ANALYST', ''],
      ['• Requirements gathering and analysis', ''],
      ['• Stakeholder communication', ''],
      ['• Process design and documentation', ''],
      ['• User acceptance testing coordination', ''],
      ['', ''],
      ['TECHNICAL LEAD', ''],
      ['• Technical architecture and design', ''],
      ['• Code review and quality assurance', ''],
      ['• Technical mentoring', ''],
      ['• Technology decisions', ''],
      ['', ''],
      ['DEVELOPER', ''],
      ['• Code development and implementation', ''],
      ['• Unit testing', ''],
      ['• Technical documentation', ''],
      ['• Bug fixing and troubleshooting', ''],
      ['', ''],
      ['QUALITY ASSURANCE TESTER', ''],
      ['• Test planning and execution', ''],
      ['• Defect identification and reporting', ''],
      ['• Test automation', ''],
      ['• Quality metrics tracking', ''],
      ['', ''],
      ['END USER/BUSINESS USER', ''],
      ['• Requirements validation', ''],
      ['• User acceptance testing', ''],
      ['• Training and adoption', ''],
      ['• Feedback and suggestions', ''],
      ['', ''],
      ['SUBJECT MATTER EXPERT (SME)', ''],
      ['• Domain expertise and guidance', ''],
      ['• Requirements clarification', ''],
      ['• Solution validation', ''],
      ['• Training content development', '']
    ];

    const rolesWs = XLSX.utils.aoa_to_sheet(rolesData);
    rolesWs['!cols'] = [{ wch: 35 }, { wch: 50 }];
    XLSX.utils.book_append_sheet(workbook, rolesWs, 'Common Roles');

    // Generate and download file
    const fileName = 'RACI_Matrix_Template.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Roles': return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'Responsibilities': return 'bg-green-100 text-green-700 border border-green-200';
      case 'Framework': return 'bg-purple-100 text-purple-700 border border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Roles': return <Users className="h-5 w-5" />;
      case 'Responsibilities': return <Target className="h-5 w-5" />;
      case 'Framework': return <Shield className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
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
                  <Users className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Responsibility Matrix</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  RACI Matrix
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Professional RACI (Responsible, Accountable, Consulted, Informed) matrix template 
                  to clarify roles and responsibilities across your project team.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Framework</div>
                    <div className="text-white">RACI Methodology</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Format</div>
                    <div className="text-white">Excel (.xlsx)</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Worksheets</div>
                    <div className="text-white">4 Comprehensive</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Usage</div>
                    <div className="text-white">Team Coordination</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Users className="h-32 w-32 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Template Elements */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            
            {/* Controls */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-700">RACI Matrix Components</h2>
                  <div className="flex gap-2">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {raciElements.filter(e => e.category === 'Roles').length} Roles
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      {raciElements.filter(e => e.category === 'Responsibilities').length} Responsibilities
                    </span>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      {raciElements.filter(e => e.category === 'Framework').length} Framework
                    </span>
                  </div>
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

            {/* RACI Definitions */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">RACI Definitions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="bg-blue-600 text-white rounded-xl p-4 shadow-md mb-3">
                    <div className="text-3xl font-bold">R</div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Responsible</h4>
                  <p className="text-sm text-gray-600">The person who does the work and is responsible for getting the task done</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-600 text-white rounded-xl p-4 shadow-md mb-3">
                    <div className="text-3xl font-bold">A</div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Accountable</h4>
                  <p className="text-sm text-gray-600">The person who is ultimately answerable for the activity or decision</p>
                </div>
                <div className="text-center">
                  <div className="bg-orange-600 text-white rounded-xl p-4 shadow-md mb-3">
                    <div className="text-3xl font-bold">C</div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Consulted</h4>
                  <p className="text-sm text-gray-600">People who provide input and expertise before decisions are made</p>
                </div>
                <div className="text-center">
                  <div className="bg-purple-600 text-white rounded-xl p-4 shadow-md mb-3">
                    <div className="text-3xl font-bold">I</div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Informed</h4>
                  <p className="text-sm text-gray-600">People who need to be kept up-to-date on progress but don't contribute</p>
                </div>
              </div>
            </div>

            {/* Elements by Category */}
            {['Roles', 'Responsibilities', 'Framework'].map((category) => (
              <div key={category} className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  {getCategoryIcon(category)}
                  <h3 className="text-xl font-bold text-gray-900">{category}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {raciElements
                    .filter(element => element.category === category)
                    .map((element, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <h4 className="font-bold text-gray-900">{element.element}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(element.category)}`}>
                          {element.category}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {element.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Features Grid */}
            <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Template Worksheets</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Users className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">RACI Matrix</h4>
                  <p className="text-sm text-gray-600">Complete matrix with example assignments</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <FileText className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Guidelines</h4>
                  <p className="text-sm text-gray-600">Best practices and usage instructions</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Blank Template</h4>
                  <p className="text-sm text-gray-600">Empty matrix for your project customization</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Shield className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Common Roles</h4>
                  <p className="text-sm text-gray-600">Reference list of typical project roles</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Clarify Responsibilities?</h3>
                  <p className="text-gray-600">
                    Professional RACI matrix with <span className="font-semibold text-primary-600">{raciElements.length} key components</span> across 
                    <span className="font-semibold text-accent-600"> 4 comprehensive worksheets</span>.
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

export default RaciMatrixTemplate; 