import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, Map, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface RoadmapPhase {
  phase: string;
  objectives: string;
  timeline: string;
  deliverables: string;
  dependencies: string;
  milestones: string;
  status: string;
}

const ProjectRoadmapTemplate: React.FC = () => {
  const [phases, setPhases] = useState<RoadmapPhase[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize roadmap phases
    const roadmapPhases: RoadmapPhase[] = [
      {
        phase: "Phase 1: Discovery & Planning",
        objectives: "Gather requirements, define scope, establish team structure, and create detailed project plan",
        timeline: "Weeks 1-4",
        deliverables: "Requirements Document, Project Charter, Resource Plan, Communication Plan",
        dependencies: "Stakeholder availability, Budget approval",
        milestones: "Requirements Sign-off, Team Onboarding Complete",
        status: "Planning"
      },
      {
        phase: "Phase 2: Design & Architecture",
        objectives: "Create system architecture, design user interfaces, define technical specifications",
        timeline: "Weeks 5-10",
        deliverables: "System Architecture, UI/UX Designs, Technical Specifications, Data Models",
        dependencies: "Requirements approval, Technical team availability",
        milestones: "Architecture Review, Design Approval",
        status: "Planning"
      },
      {
        phase: "Phase 3: Development & Build",
        objectives: "Implement core functionality, integrate systems, conduct unit testing",
        timeline: "Weeks 11-22",
        deliverables: "Core System Build, API Integration, Unit Test Results, Code Documentation",
        dependencies: "Design approval, Development environment setup",
        milestones: "Alpha Release, Integration Complete",
        status: "Future"
      },
      {
        phase: "Phase 4: Testing & Quality Assurance",
        objectives: "Conduct comprehensive testing, user acceptance testing, performance optimization",
        timeline: "Weeks 23-28",
        deliverables: "Test Plans, Test Results, Performance Reports, Bug Fix Documentation",
        dependencies: "Development completion, Test environment setup",
        milestones: "Beta Release, UAT Sign-off",
        status: "Future"
      },
      {
        phase: "Phase 5: Deployment & Launch",
        objectives: "Deploy to production, conduct launch activities, monitor system performance",
        timeline: "Weeks 29-32",
        deliverables: "Production Deployment, Launch Documentation, Performance Monitoring Setup",
        dependencies: "Testing completion, Production environment ready",
        milestones: "Go-Live, Launch Complete",
        status: "Future"
      },
      {
        phase: "Phase 6: Post-Launch Support",
        objectives: "Provide ongoing support, monitor performance, gather user feedback, plan enhancements",
        timeline: "Weeks 33-40",
        deliverables: "Support Documentation, Performance Reports, Enhancement Recommendations",
        dependencies: "Successful launch, Support team training",
        milestones: "30-day Review, Enhancement Planning",
        status: "Future"
      }
    ];

    setPhases(roadmapPhases);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const wb = XLSX.utils.book_new();

    // Roadmap Overview Worksheet
    const roadmapData = [
      ['PROJECT ROADMAP TEMPLATE'],
      [''],
      ['Project Information'],
      ['Project Name:', '[Enter Project Name]'],
      ['Project Manager:', '[Enter PM Name]'],
      ['Start Date:', '[Enter Start Date]'],
      ['End Date:', '[Enter End Date]'],
      ['Total Duration:', '[Enter Duration]'],
      ['Project Sponsor:', '[Enter Sponsor Name]'],
      [''],
      ['Phase Overview'],
      ['Phase', 'Objectives', 'Timeline', 'Key Deliverables', 'Dependencies', 'Major Milestones', 'Status'],
      ...phases.map(phase => [
        phase.phase,
        phase.objectives,
        phase.timeline,
        phase.deliverables,
        phase.dependencies,
        phase.milestones,
        phase.status
      ]),
      [''],
      ['Strategic Objectives'],
      ['Objective', 'Target Date', 'Owner', 'Status', 'Success Criteria'],
      ['[Strategic Objective 1]', '[Date]', '[Owner]', 'Planning', '[Success criteria]'],
      ['[Strategic Objective 2]', '[Date]', '[Owner]', 'Planning', '[Success criteria]'],
      ['[Strategic Objective 3]', '[Date]', '[Owner]', 'Planning', '[Success criteria]'],
      [''],
      ['Key Deliverables by Quarter'],
      ['Quarter', 'Major Deliverables', 'Milestone', 'Dependencies'],
      ['Q1', '[Q1 Deliverables]', '[Q1 Milestone]', '[Q1 Dependencies]'],
      ['Q2', '[Q2 Deliverables]', '[Q2 Milestone]', '[Q2 Dependencies]'],
      ['Q3', '[Q3 Deliverables]', '[Q3 Milestone]', '[Q3 Dependencies]'],
      ['Q4', '[Q4 Deliverables]', '[Q4 Milestone]', '[Q4 Dependencies]'],
      [''],
      ['Risk & Issues Tracking'],
      ['Risk/Issue', 'Impact', 'Probability', 'Mitigation Plan', 'Owner', 'Status'],
      ['[Risk 1]', 'High', 'Medium', '[Mitigation strategy]', '[Owner]', 'Open'],
      ['[Risk 2]', 'Medium', 'Low', '[Mitigation strategy]', '[Owner]', 'Monitoring'],
      ['[Risk 3]', 'Low', 'High', '[Mitigation strategy]', '[Owner]', 'Closed'],
      [''],
      ['Resource Allocation'],
      ['Phase', 'Team Size', 'Key Roles', 'Estimated Effort (Hours)', 'Budget Allocation'],
      ['Phase 1', '5', 'PM, BA, Architect', '400', '$50,000'],
      ['Phase 2', '8', 'PM, Architect, Designer, Developer', '640', '$80,000'],
      ['Phase 3', '12', 'PM, Developers, QA, DevOps', '1920', '$240,000'],
      ['Phase 4', '10', 'PM, QA, Developers, BA', '800', '$100,000'],
      ['Phase 5', '6', 'PM, DevOps, Support', '240', '$30,000'],
      ['Phase 6', '4', 'PM, Support, BA', '320', '$40,000']
    ];

    const roadmapWS = XLSX.utils.aoa_to_sheet(roadmapData);
    
    // Set column widths
    roadmapWS['!cols'] = [
      { width: 25 }, // Phase
      { width: 40 }, // Objectives/Details
      { width: 15 }, // Timeline/Date
      { width: 35 }, // Deliverables/Owner
      { width: 25 }, // Dependencies/Status
      { width: 30 }, // Milestones/Criteria
      { width: 15 }  // Status
    ];

    XLSX.utils.book_append_sheet(wb, roadmapWS, 'Project Roadmap');

    // Timeline Gantt Worksheet
    const timelineData = [
      ['GANTT CHART VIEW'],
      [''],
      ['Instructions: Use this worksheet to create a visual timeline of your project phases and milestones'],
      [''],
      ['Timeline Overview'],
      ['Activity/Phase', 'Start Date', 'End Date', 'Duration (Days)', 'Predecessor', 'Progress (%)', 'Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
      ['Discovery & Planning', '[Start Date]', '[End Date]', '28', 'None', '0%', '████', '████', '████', '████', '', '', '', ''],
      ['Design & Architecture', '[Start Date]', '[End Date]', '42', 'Phase 1', '0%', '', '', '', '████', '████', '████', '████', ''],
      ['Development & Build', '[Start Date]', '[End Date]', '84', 'Phase 2', '0%', '', '', '', '', '', '', '████', '████'],
      ['Testing & QA', '[Start Date]', '[End Date]', '42', 'Phase 3', '0%', '', '', '', '', '', '', '', '████'],
      ['Deployment & Launch', '[Start Date]', '[End Date]', '28', 'Phase 4', '0%', '', '', '', '', '', '', '', '████'],
      ['Post-Launch Support', '[Start Date]', '[End Date]', '56', 'Phase 5', '0%', '', '', '', '', '', '', '', '████'],
      [''],
      ['Milestone Tracking'],
      ['Milestone', 'Target Date', 'Actual Date', 'Status', 'Dependencies', 'Comments'],
      ['Requirements Sign-off', '[Date]', '', 'Pending', 'Stakeholder approval', ''],
      ['Design Approval', '[Date]', '', 'Pending', 'Requirements complete', ''],
      ['Alpha Release', '[Date]', '', 'Pending', 'Development milestone', ''],
      ['Beta Release', '[Date]', '', 'Pending', 'Testing complete', ''],
      ['Go-Live', '[Date]', '', 'Pending', 'All testing passed', ''],
      ['30-day Review', '[Date]', '', 'Pending', 'Post-launch monitoring', ''],
      [''],
      ['Critical Path Analysis'],
      ['Activity', 'Early Start', 'Early Finish', 'Late Start', 'Late Finish', 'Slack', 'Critical?'],
      ['Requirements Gathering', 'Day 1', 'Day 14', 'Day 1', 'Day 14', '0', 'Yes'],
      ['Architecture Design', 'Day 15', 'Day 35', 'Day 15', 'Day 35', '0', 'Yes'],
      ['Core Development', 'Day 36', 'Day 100', 'Day 36', 'Day 100', '0', 'Yes'],
      ['Integration Testing', 'Day 101', 'Day 120', 'Day 101', 'Day 120', '0', 'Yes'],
      ['Deployment', 'Day 121', 'Day 140', 'Day 121', 'Day 140', '0', 'Yes']
    ];

    const timelineWS = XLSX.utils.aoa_to_sheet(timelineData);
    timelineWS['!cols'] = [
      { width: 20 }, // Activity
      { width: 12 }, // Start Date
      { width: 12 }, // End Date
      { width: 15 }, // Duration
      { width: 15 }, // Predecessor
      { width: 12 }, // Progress
      { width: 8 },  // Week columns
      { width: 8 },
      { width: 8 },
      { width: 8 },
      { width: 8 },
      { width: 8 },
      { width: 8 },
      { width: 8 }
    ];

    XLSX.utils.book_append_sheet(wb, timelineWS, 'Timeline & Gantt');

    // Strategic Dashboard Worksheet
    const dashboardData = [
      ['STRATEGIC DASHBOARD'],
      [''],
      ['Project Health Indicators'],
      ['Metric', 'Current Value', 'Target Value', 'Status', 'Trend', 'Last Updated'],
      ['Overall Progress', '25%', '100%', 'On Track', '↗', 'Today'],
      ['Budget Utilization', '20%', '<=100%', 'On Track', '→', 'Today'],
      ['Schedule Performance', '95%', '>=90%', 'Good', '↗', 'Today'],
      ['Quality Score', '85%', '>=80%', 'Good', '→', 'Today'],
      ['Risk Level', 'Medium', 'Low', 'Attention', '↘', 'Today'],
      ['Stakeholder Satisfaction', '4.2/5', '>=4.0', 'Good', '↗', 'Today'],
      [''],
      ['Key Performance Indicators (KPIs)'],
      ['KPI', 'Current', 'Target', 'Variance', 'Action Required'],
      ['Milestone Completion Rate', '80%', '90%', '-10%', 'Accelerate delivery'],
      ['Team Productivity', '7.5/10', '8.0/10', '-0.5', 'Process optimization'],
      ['Defect Density', '2.1/KLOC', '<2.0/KLOC', '+0.1', 'Improve testing'],
      ['Customer Satisfaction', '4.3/5', '4.5/5', '-0.2', 'Enhance communication'],
      [''],
      ['Resource Utilization Summary'],
      ['Role', 'Allocated', 'Utilized', 'Utilization %', 'Availability'],
      ['Project Manager', '1.0 FTE', '0.9 FTE', '90%', 'Good'],
      ['Business Analyst', '2.0 FTE', '1.8 FTE', '90%', 'Good'],
      ['Architect', '1.0 FTE', '1.1 FTE', '110%', 'Over-allocated'],
      ['Developer', '6.0 FTE', '5.5 FTE', '92%', 'Good'],
      ['QA Engineer', '3.0 FTE', '2.7 FTE', '90%', 'Good'],
      ['DevOps Engineer', '1.0 FTE', '0.8 FTE', '80%', 'Under-utilized'],
      [''],
      ['Budget Tracking'],
      ['Category', 'Budgeted', 'Spent', 'Remaining', 'Variance', 'Projected Total'],
      ['Personnel', '$400,000', '$80,000', '$320,000', '0%', '$400,000'],
      ['Technology', '$100,000', '$25,000', '$75,000', '0%', '$100,000'],
      ['External Services', '$50,000', '$10,000', '$40,000', '0%', '$50,000'],
      ['Training', '$20,000', '$3,000', '$17,000', '0%', '$20,000'],
      ['Contingency', '$30,000', '$0', '$30,000', '0%', '$30,000'],
      ['TOTAL', '$600,000', '$118,000', '$482,000', '0%', '$600,000']
    ];

    const dashboardWS = XLSX.utils.aoa_to_sheet(dashboardData);
    dashboardWS['!cols'] = [
      { width: 25 }, // Metric/Category
      { width: 15 }, // Current/Budgeted
      { width: 15 }, // Target/Spent
      { width: 15 }, // Status/Remaining
      { width: 15 }, // Trend/Variance
      { width: 15 }  // Last Updated/Projected
    ];

    XLSX.utils.book_append_sheet(wb, dashboardWS, 'Strategic Dashboard');

    // Download file
    XLSX.writeFile(wb, 'Project_Roadmap_Template.xlsx');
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
                  <Map className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Project Roadmap
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  High-level visual roadmap template showing major phases, strategic objectives, and key deliverables over time. 
                  Plan your project journey with clear milestones and timeline visualization.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Project Roadmap</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Format</div>
                    <div className="text-white">Excel (.xlsx)</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Worksheets</div>
                    <div className="text-white">3 Comprehensive</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Usage</div>
                    <div className="text-white">Strategic Planning</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Map className="h-32 w-32 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Controls Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            
            {/* Controls */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-700">Project Roadmap Phases</h2>
                  <span className="bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-medium">
                    {phases.length} Phases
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

            {/* Phases Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {phases.map((phase, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                        phase.status === 'Planning' ? 'bg-blue-600' : 
                        phase.status === 'In Progress' ? 'bg-accent-600' : 'bg-gray-400'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          phase.status === 'Planning' ? 'bg-blue-100 text-blue-700' :
                          phase.status === 'In Progress' ? 'bg-accent-100 text-accent-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {phase.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{phase.phase}</h3>
                  <p className="text-gray-600 text-sm mb-3">{phase.objectives}</p>
                  <div className="text-xs text-gray-500 space-y-1">
                    <div><strong>Timeline:</strong> {phase.timeline}</div>
                    <div><strong>Key Milestones:</strong> {phase.milestones}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Features Grid */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Template Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Strategic Planning</h4>
                  <p className="text-sm text-gray-600">Visual roadmap with phases, objectives, and strategic alignment</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Calendar className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Timeline View</h4>
                  <p className="text-sm text-gray-600">Gantt chart style timeline with dependencies and milestones</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Progress Tracking</h4>
                  <p className="text-sm text-gray-600">KPI dashboard with health indicators and performance metrics</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Award className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Resource Planning</h4>
                  <p className="text-sm text-gray-600">Resource allocation and budget tracking across phases</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Plan Your Project Journey?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> strategic planning</span> and timeline visualization.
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

export default ProjectRoadmapTemplate; 