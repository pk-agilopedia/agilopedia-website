import React, { useState, useEffect } from 'react';
import { Download, FileText, BarChart, Target, ArrowLeft, Users, Clock, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface WBSElement {
  element: string;
  description: string;
  category: 'Structure' | 'Estimation' | 'Management';
}

const WorkBreakdownStructureTemplate: React.FC = () => {
  const [wbsElements, setWbsElements] = useState<WBSElement[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize WBS elements
    const elements: WBSElement[] = [
      // Structure Elements
      {
        element: "Hierarchical Decomposition",
        description: "Break down project into manageable work packages using progressive elaboration",
        category: "Structure"
      },
      {
        element: "Work Package Definition",
        description: "Define lowest level deliverable-oriented components of the project",
        category: "Structure"
      },
      {
        element: "Deliverable Identification",
        description: "Identify all major and minor deliverables required for project completion",
        category: "Structure"
      },
      {
        element: "Task Dependencies",
        description: "Map relationships and dependencies between work packages and tasks",
        category: "Structure"
      },
      {
        element: "Scope Validation",
        description: "Ensure 100% scope coverage with no overlapping work packages",
        category: "Structure"
      },
      // Estimation Elements
      {
        element: "Effort Estimation",
        description: "Estimate effort required for each work package in person-hours or days",
        category: "Estimation"
      },
      {
        element: "Duration Planning",
        description: "Determine calendar time needed considering resource availability",
        category: "Estimation"
      },
      {
        element: "Resource Requirements",
        description: "Identify skills, roles, and resource types needed for each work package",
        category: "Estimation"
      },
      {
        element: "Cost Estimation",
        description: "Calculate costs associated with each work package including labor and materials",
        category: "Estimation"
      },
      {
        element: "Complexity Assessment",
        description: "Evaluate technical complexity and risk factors for accurate estimation",
        category: "Estimation"
      },
      // Management Elements
      {
        element: "Work Package Ownership",
        description: "Assign responsible parties and accountability for each work package",
        category: "Management"
      },
      {
        element: "Progress Tracking",
        description: "Define measurement criteria and progress tracking mechanisms",
        category: "Management"
      },
      {
        element: "Quality Standards",
        description: "Establish quality criteria and acceptance standards for deliverables",
        category: "Management"
      },
      {
        element: "Communication Plan",
        description: "Define reporting structure and communication requirements",
        category: "Management"
      },
      {
        element: "Change Control",
        description: "Establish process for managing changes to work breakdown structure",
        category: "Management"
      }
    ];

    setWbsElements(elements);
  }, []);

  const downloadExcel = () => {
    const wb = XLSX.utils.book_new();
    
    // WBS Structure Worksheet
    const wbsData = [
      ['Work Breakdown Structure', '', '', '', '', '', '', ''],
      ['Project Name:', '[Enter Project Name]', '', '', '', '', '', ''],
      ['Prepared By:', '[Project Manager Name]', '', '', 'Date:', new Date().toLocaleDateString(), '', ''],
      ['', '', '', '', '', '', '', ''],
      ['WBS Code', 'Work Package', 'Description', 'Deliverables', 'Effort (Hours)', 'Duration (Days)', 'Resources', 'Owner'],
      ['1.0', 'Project Initiation', 'Project startup and planning activities', 'Project Charter, Stakeholder Register', '120', '10', 'PM, BA', 'Project Manager'],
      ['1.1', 'Project Charter', 'Develop and approve project charter', 'Signed Project Charter', '40', '3', 'PM, Sponsor', 'Project Manager'],
      ['1.2', 'Stakeholder Analysis', 'Identify and analyze stakeholders', 'Stakeholder Register', '24', '2', 'PM, BA', 'Business Analyst'],
      ['1.3', 'Initial Planning', 'High-level project planning', 'Project Plan v1.0', '56', '5', 'PM, Team Leads', 'Project Manager'],
      ['2.0', 'Requirements Phase', 'Gather and document requirements', 'Requirements Documentation', '200', '15', 'BA, SME, Users', 'Business Analyst'],
      ['2.1', 'Requirements Gathering', 'Conduct stakeholder interviews', 'Interview Notes', '80', '6', 'BA, SME', 'Business Analyst'],
      ['2.2', 'Requirements Analysis', 'Analyze and prioritize requirements', 'Requirements Matrix', '60', '5', 'BA, Architect', 'Business Analyst'],
      ['2.3', 'Requirements Documentation', 'Document formal requirements', 'BRD, Functional Specs', '60', '4', 'BA, Tech Writer', 'Business Analyst'],
      ['3.0', 'Design Phase', 'System and solution design', 'Design Documents', '160', '12', 'Architect, Developers', 'Solution Architect'],
      ['3.1', 'System Architecture', 'Design system architecture', 'Architecture Document', '80', '6', 'Architect, Tech Lead', 'Solution Architect'],
      ['3.2', 'UI/UX Design', 'Design user interface', 'UI Mockups, Wireframes', '80', '6', 'UX Designer, BA', 'UX Designer'],
      ['4.0', 'Development Phase', 'Build and implement solution', 'Working Software', '400', '30', 'Developers, QA', 'Development Lead'],
      ['4.1', 'Frontend Development', 'Develop user interface', 'Frontend Components', '160', '12', 'Frontend Devs', 'Frontend Lead'],
      ['4.2', 'Backend Development', 'Develop backend services', 'APIs, Services', '160', '12', 'Backend Devs', 'Backend Lead'],
      ['4.3', 'Integration', 'Integrate system components', 'Integrated System', '80', '6', 'Full Stack Devs', 'Development Lead'],
      ['5.0', 'Testing Phase', 'Test and validate solution', 'Test Results', '120', '10', 'QA Team, Users', 'QA Lead'],
      ['5.1', 'Unit Testing', 'Developer unit testing', 'Unit Test Results', '40', '3', 'Developers', 'Development Lead'],
      ['5.2', 'Integration Testing', 'System integration testing', 'Integration Test Results', '40', '4', 'QA Team', 'QA Lead'],
      ['5.3', 'User Acceptance Testing', 'End user testing', 'UAT Results', '40', '3', 'End Users, QA', 'Business Analyst'],
      ['6.0', 'Deployment Phase', 'Deploy to production', 'Live System', '80', '5', 'DevOps, Support', 'DevOps Lead'],
      ['6.1', 'Production Deployment', 'Deploy to production environment', 'Production System', '40', '2', 'DevOps Team', 'DevOps Lead'],
      ['6.2', 'Go-Live Support', 'Support during go-live', 'Stable System', '40', '3', 'Support Team', 'Support Lead']
    ];

    const ws1 = XLSX.utils.aoa_to_sheet(wbsData);
    
    // Set column widths
    ws1['!cols'] = [
      { wch: 10 }, { wch: 25 }, { wch: 35 }, { wch: 30 }, 
      { wch: 12 }, { wch: 12 }, { wch: 20 }, { wch: 20 }
    ];

    // WBS Summary Worksheet
    const summaryData = [
      ['Work Breakdown Structure Summary', '', '', '', ''],
      ['', '', '', '', ''],
      ['Phase', 'Work Packages', 'Total Effort (Hours)', 'Total Duration (Days)', 'Key Resources'],
      ['Project Initiation', '3', '120', '10', 'PM, BA, Sponsor'],
      ['Requirements Phase', '3', '200', '15', 'BA, SME, Users'],
      ['Design Phase', '2', '160', '12', 'Architect, Designers'],
      ['Development Phase', '3', '400', '30', 'Developers, QA'],
      ['Testing Phase', '3', '120', '10', 'QA Team, Users'],
      ['Deployment Phase', '2', '80', '5', 'DevOps, Support'],
      ['', '', '', '', ''],
      ['TOTAL PROJECT', '16', '1,080', '82', 'Cross-functional Team'],
      ['', '', '', '', ''],
      ['Key Metrics:', '', '', '', ''],
      ['Average Work Package Size:', '67.5 hours', '', '', ''],
      ['Project Duration (Sequential):', '82 days', '', '', ''],
      ['Estimated Team Size:', '8-12 people', '', '', ''],
      ['Critical Path:', 'Requirements → Design → Development', '', '', '']
    ];

    const ws2 = XLSX.utils.aoa_to_sheet(summaryData);
    ws2['!cols'] = [{ wch: 25 }, { wch: 15 }, { wch: 20 }, { wch: 18 }, { wch: 25 }];

    // Effort Breakdown Worksheet
    const effortData = [
      ['Effort Breakdown Analysis', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['Work Package', 'Effort (Hours)', 'Percentage', 'Risk Factor', 'Confidence Level', 'Notes'],
      ['Project Charter', '40', '3.7%', 'Low', 'High', 'Standard process'],
      ['Stakeholder Analysis', '24', '2.2%', 'Medium', 'Medium', 'Stakeholder availability'],
      ['Requirements Gathering', '80', '7.4%', 'High', 'Medium', 'Scope clarity needed'],
      ['Requirements Analysis', '60', '5.6%', 'Medium', 'High', 'Standard analysis'],
      ['System Architecture', '80', '7.4%', 'High', 'Medium', 'Technical complexity'],
      ['UI/UX Design', '80', '7.4%', 'Medium', 'High', 'Design standards exist'],
      ['Frontend Development', '160', '14.8%', 'Medium', 'High', 'Standard technology'],
      ['Backend Development', '160', '14.8%', 'High', 'Medium', 'API complexity'],
      ['Integration', '80', '7.4%', 'High', 'Medium', 'System dependencies'],
      ['Unit Testing', '40', '3.7%', 'Low', 'High', 'Automated testing'],
      ['Integration Testing', '40', '3.7%', 'Medium', 'High', 'Standard process'],
      ['User Acceptance Testing', '40', '3.7%', 'Medium', 'Medium', 'User availability'],
      ['Production Deployment', '40', '3.7%', 'High', 'Medium', 'Infrastructure ready'],
      ['Go-Live Support', '40', '3.7%', 'Medium', 'High', 'Support team ready'],
      ['', '', '', '', '', ''],
      ['TOTALS', '1,080', '100%', '', '', '']
    ];

    const ws3 = XLSX.utils.aoa_to_sheet(effortData);
    ws3['!cols'] = [{ wch: 25 }, { wch: 15 }, { wch: 12 }, { wch: 15 }, { wch: 18 }, { wch: 30 }];

    XLSX.utils.book_append_sheet(wb, ws1, 'WBS Structure');
    XLSX.utils.book_append_sheet(wb, ws2, 'WBS Summary');
    XLSX.utils.book_append_sheet(wb, ws3, 'Effort Breakdown');

    XLSX.writeFile(wb, 'Work_Breakdown_Structure_Template.xlsx');
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Structure': return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'Estimation': return 'bg-green-100 text-green-700 border border-green-200';
      case 'Management': return 'bg-purple-100 text-purple-700 border border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Structure': return <BarChart className="h-5 w-5" />;
      case 'Estimation': return <Clock className="h-5 w-5" />;
      case 'Management': return <Users className="h-5 w-5" />;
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
                  <BarChart className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Project Planning</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Work Breakdown
                  <span className="text-accent-400"> Structure</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Hierarchical decomposition template for breaking down project work into manageable 
                  components with effort estimation and resource planning.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Format</div>
                    <div className="text-white">Excel Workbook</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Worksheets</div>
                    <div className="text-white">3 Comprehensive</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Elements</div>
                    <div className="text-white">15 Key Components</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Usage</div>
                    <div className="text-white">Project Planning</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <BarChart className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">WBS Template Download</h2>
                  <div className="flex gap-2">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {wbsElements.filter(e => e.category === 'Structure').length} Structure
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      {wbsElements.filter(e => e.category === 'Estimation').length} Estimation
                    </span>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      {wbsElements.filter(e => e.category === 'Management').length} Management
                    </span>
                  </div>
                </div>
                <button 
                  onClick={downloadExcel}
                  className="btn btn-accent rounded-xl px-6 py-3 font-semibold flex items-center gap-2 hover:shadow-lg transition-all"
                >
                  <Download className="h-4 w-4" />
                  Download Excel Template
                </button>
              </div>
            </div>

            {/* Elements by Category */}
            {['Structure', 'Estimation', 'Management'].map((category) => (
              <div key={category} className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  {getCategoryIcon(category)}
                  <h3 className="text-xl font-bold text-gray-900">{category}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {wbsElements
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
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Template Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <BarChart className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Hierarchical Structure</h4>
                  <p className="text-sm text-gray-600">Progressive decomposition with clear hierarchy levels</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Clock className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Effort Estimation</h4>
                  <p className="text-sm text-gray-600">Comprehensive effort and duration planning</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Users className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Resource Planning</h4>
                  <p className="text-sm text-gray-600">Resource requirements and ownership assignment</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Deliverable Focus</h4>
                  <p className="text-sm text-gray-600">Deliverable-oriented work package definition</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <CheckCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Quality Framework</h4>
                  <p className="text-sm text-gray-600">Built-in quality and acceptance criteria</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <FileText className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Excel Format</h4>
                  <p className="text-sm text-gray-600">Professional Excel workbook with multiple worksheets</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Structure Your Project?</h3>
                  <p className="text-gray-600">
                    Comprehensive WBS template with <span className="font-semibold text-primary-600">{wbsElements.length} key elements</span> across 
                    <span className="font-semibold text-accent-600"> 3 detailed worksheets</span>.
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

export default WorkBreakdownStructureTemplate; 