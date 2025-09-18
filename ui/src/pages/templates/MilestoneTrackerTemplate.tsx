import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, Flag, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface MilestoneSection {
  section: string;
  content: string;
  isRequired?: boolean;
}

const MilestoneTrackerTemplate: React.FC = () => {
  const [sections, setSections] = useState<MilestoneSection[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize milestone tracker sections
    const milestoneSections: MilestoneSection[] = [
      {
        section: "Project Information",
        content: "Basic project details and milestone tracking overview",
        isRequired: true
      },
      {
        section: "Milestone Definition",
        content: "Clear definition and criteria for each project milestone",
        isRequired: true
      },
      {
        section: "Timeline & Dependencies",
        content: "Milestone timeline, dependencies, and critical path analysis",
        isRequired: true
      },
      {
        section: "Deliverables Tracking",
        content: "Key deliverables and completion status for each milestone",
        isRequired: true
      },
      {
        section: "Progress Status",
        content: "Current progress, completion percentage, and status indicators",
        isRequired: true
      },
      {
        section: "Risk & Issues",
        content: "Risks, issues, and blockers affecting milestone completion",
        isRequired: false
      },
      {
        section: "Resource Allocation",
        content: "Team members and resources assigned to each milestone",
        isRequired: false
      },
      {
        section: "Budget Tracking",
        content: "Budget allocation and actual costs per milestone",
        isRequired: false
      },
      {
        section: "Stakeholder Sign-off",
        content: "Approval and sign-off tracking for milestone completion",
        isRequired: true
      }
    ];

    setSections(milestoneSections);
  }, []);

  const downloadExcel = () => {
    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    
    // Create Milestone Tracker worksheet
    const wsData = [
      // Header
      ['MILESTONE TRACKER', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      
      // Project Information Section
      ['PROJECT INFORMATION', '', '', '', '', '', '', ''],
      ['Project Name:', '[Enter project name]', '', '', '', '', '', ''],
      ['Project Manager:', '[Enter PM name]', '', '', '', '', '', ''],
      ['Start Date:', '[Enter start date]', '', '', '', '', '', ''],
      ['End Date:', '[Enter end date]', '', '', '', '', '', ''],
      ['Last Updated:', '[Enter last update date]', '', '', '', '', '', ''],
      ['Overall Progress:', '[X]% Complete', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      
      // Milestone Overview
      ['MILESTONE OVERVIEW', '', '', '', '', '', '', ''],
      ['Milestone #', 'Milestone Name', 'Planned Date', 'Actual Date', 'Status', 'Progress %', 'Owner', 'Notes'],
      ['1', '[Milestone 1 Name]', '[Date]', '[Date]', 'In Progress', '75%', '[Owner Name]', '[Notes]'],
      ['2', '[Milestone 2 Name]', '[Date]', '', 'Not Started', '0%', '[Owner Name]', '[Notes]'],
      ['3', '[Milestone 3 Name]', '[Date]', '', 'Planning', '25%', '[Owner Name]', '[Notes]'],
      ['4', '[Milestone 4 Name]', '[Date]', '', 'Not Started', '0%', '[Owner Name]', '[Notes]'],
      ['5', '[Milestone 5 Name]', '[Date]', '', 'Not Started', '0%', '[Owner Name]', '[Notes]'],
      ['', '', '', '', '', '', '', ''],
      
      // Status Legend
      ['STATUS LEGEND', '', '', '', '', '', '', ''],
      ['Status', 'Description', 'Action Required', '', '', '', '', ''],
      ['Complete', 'Milestone fully delivered and approved', 'None - move to next milestone', '', '', '', '', ''],
      ['In Progress', 'Work is actively underway', 'Monitor progress and remove blockers', '', '', '', '', ''],
      ['At Risk', 'Milestone may be delayed', 'Immediate attention required', '', '', '', '', ''],
      ['Delayed', 'Milestone is behind schedule', 'Recovery plan needed', '', '', '', '', ''],
      ['On Hold', 'Work is temporarily suspended', 'Address blockers to resume', '', '', '', '', ''],
      ['Not Started', 'Work has not begun', 'Wait for dependencies or start work', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      
      // Detailed Milestone Tracking
      ['MILESTONE 1: [MILESTONE NAME]', '', '', '', '', '', '', ''],
      ['Description:', '[Detailed description of what this milestone achieves]', '', '', '', '', '', ''],
      ['Planned Start:', '[Date]', 'Planned End:', '[Date]', '', '', '', ''],
      ['Actual Start:', '[Date]', 'Actual End:', '[Date]', '', '', '', ''],
      ['Progress:', '[X]%', 'Status:', '[Current Status]', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['Key Deliverables:', '', '', '', '', '', '', ''],
      ['Deliverable', 'Description', 'Owner', 'Due Date', 'Status', 'Completion %', '', ''],
      ['[Deliverable 1]', '[Description]', '[Owner]', '[Date]', 'In Progress', '60%', '', ''],
      ['[Deliverable 2]', '[Description]', '[Owner]', '[Date]', 'Complete', '100%', '', ''],
      ['[Deliverable 3]', '[Description]', '[Owner]', '[Date]', 'Not Started', '0%', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['Dependencies:', '', '', '', '', '', '', ''],
      ['Dependency', 'Type', 'Status', 'Impact if Delayed', '', '', '', ''],
      ['[Dependency 1]', 'Internal', 'Complete', 'Low', '', '', '', ''],
      ['[Dependency 2]', 'External', 'At Risk', 'High', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['Success Criteria:', '', '', '', '', '', '', ''],
      ['Criteria', 'Measurement', 'Target', 'Actual', 'Status', '', '', ''],
      ['[Criteria 1]', '[How measured]', '[Target value]', '[Actual value]', 'Met', '', '', ''],
      ['[Criteria 2]', '[How measured]', '[Target value]', '[Actual value]', 'Pending', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      
      // Risk and Issues Tracking
      ['RISKS & ISSUES', '', '', '', '', '', '', ''],
      ['ID', 'Type', 'Description', 'Impact', 'Probability', 'Mitigation', 'Owner', 'Status'],
      ['R001', 'Risk', '[Risk description]', 'High', 'Medium', '[Mitigation plan]', '[Owner]', 'Active'],
      ['I001', 'Issue', '[Issue description]', 'Medium', 'High', '[Resolution plan]', '[Owner]', 'Open'],
      ['R002', 'Risk', '[Risk description]', 'Low', 'Low', '[Mitigation plan]', '[Owner]', 'Closed'],
      ['', '', '', '', '', '', '', ''],
      
      // Resource Allocation
      ['RESOURCE ALLOCATION', '', '', '', '', '', '', ''],
      ['Milestone', 'Team Member', 'Role', 'Allocation %', 'Start Date', 'End Date', '', ''],
      ['Milestone 1', '[Name]', 'Project Manager', '100%', '[Date]', '[Date]', '', ''],
      ['Milestone 1', '[Name]', 'Developer', '75%', '[Date]', '[Date]', '', ''],
      ['Milestone 1', '[Name]', 'Designer', '50%', '[Date]', '[Date]', '', ''],
      ['Milestone 2', '[Name]', 'Developer', '100%', '[Date]', '[Date]', '', ''],
      ['', '', '', '', '', '', '', ''],
      
      // Budget Tracking
      ['BUDGET TRACKING', '', '', '', '', '', '', ''],
      ['Milestone', 'Planned Budget', 'Actual Spent', 'Remaining', 'Variance', 'Status', '', ''],
      ['Milestone 1', '$50,000', '$45,000', '$5,000', '-$5,000', 'Under Budget', '', ''],
      ['Milestone 2', '$75,000', '$0', '$75,000', '$0', 'Not Started', '', ''],
      ['Milestone 3', '$60,000', '$0', '$60,000', '$0', 'Not Started', '', ''],
      ['TOTAL', '$185,000', '$45,000', '$140,000', '-$5,000', 'On Track', '', ''],
      ['', '', '', '', '', '', '', ''],
      
      // Timeline View
      ['TIMELINE VIEW', '', '', '', '', '', '', ''],
      ['Milestone', 'Q1', 'Q2', 'Q3', 'Q4', 'Dependencies', '', ''],
      ['Milestone 1', 'X', '', '', '', 'None', '', ''],
      ['Milestone 2', '', 'X', '', '', 'Milestone 1', '', ''],
      ['Milestone 3', '', '', 'X', '', 'Milestone 2', '', ''],
      ['Milestone 4', '', '', '', 'X', 'Milestone 3', '', ''],
      ['', '', '', '', '', '', '', ''],
      
      // Approval and Sign-off
      ['MILESTONE APPROVAL TRACKING', '', '', '', '', '', '', ''],
      ['Milestone', 'Approver', 'Role', 'Approval Date', 'Status', 'Comments', '', ''],
      ['Milestone 1', '[Name]', 'Project Sponsor', '[Date]', 'Approved', 'Excellent work', '', ''],
      ['Milestone 1', '[Name]', 'Business Owner', '[Date]', 'Approved', 'Meets requirements', '', ''],
      ['Milestone 2', '[Name]', 'Project Sponsor', '', 'Pending', '', '', ''],
      ['Milestone 2', '[Name]', 'Business Owner', '', 'Pending', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      
      // Action Items
      ['ACTION ITEMS', '', '', '', '', '', '', ''],
      ['ID', 'Action', 'Owner', 'Due Date', 'Priority', 'Status', 'Notes', ''],
      ['A001', '[Action description]', '[Owner]', '[Date]', 'High', 'Open', '[Notes]', ''],
      ['A002', '[Action description]', '[Owner]', '[Date]', 'Medium', 'In Progress', '[Notes]', ''],
      ['A003', '[Action description]', '[Owner]', '[Date]', 'Low', 'Complete', '[Notes]', ''],
      ['', '', '', '', '', '', '', ''],
      
      // Next Milestones
      ['UPCOMING MILESTONES (Next 30 Days)', '', '', '', '', '', '', ''],
      ['Milestone', 'Due Date', 'Days Remaining', 'Risk Level', 'Preparation Status', '', '', ''],
      ['[Milestone Name]', '[Date]', '[X] days', 'Low', 'On Track', '', '', ''],
      ['[Milestone Name]', '[Date]', '[X] days', 'Medium', 'At Risk', '', '', ''],
      ['', '', '', '', '', '', '', '']
    ];

    const ws = XLSX.utils.aoa_to_sheet(wsData);

    // Set column widths
    ws['!cols'] = [
      { wch: 15 }, // A - ID/Number
      { wch: 25 }, // B - Name/Description
      { wch: 15 }, // C - Date/Type
      { wch: 15 }, // D - Status/Date
      { wch: 12 }, // E - Progress/Priority
      { wch: 20 }, // F - Owner/Notes
      { wch: 15 }, // G - Additional info
      { wch: 10 }  // H - Buffer
    ];

    // Add merged cells for headers
    if (!ws['!merges']) ws['!merges'] = [];
    ws['!merges'].push({ s: { r: 0, c: 0 }, e: { r: 0, c: 7 } }); // Merge header row

    // Add the worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, ws, 'Milestone Tracker');

    // Create a summary dashboard sheet
    const summaryData = [
      ['MILESTONE TRACKER DASHBOARD', ''],
      ['', ''],
      ['Project Overview', ''],
      ['Total Milestones:', '[X]'],
      ['Completed:', '[X]'],
      ['In Progress:', '[X]'],
      ['At Risk:', '[X]'],
      ['Not Started:', '[X]'],
      ['', ''],
      ['Progress Summary', ''],
      ['Overall Progress:', '[X]%'],
      ['Schedule Performance:', 'On Track / At Risk / Delayed'],
      ['Budget Performance:', 'Under / On / Over Budget'],
      ['', ''],
      ['Critical Path Analysis', ''],
      ['Critical Milestones:', '[List critical milestones]'],
      ['Potential Delays:', '[List at-risk items]'],
      ['Required Actions:', '[List immediate actions needed]'],
      ['', ''],
      ['Key Performance Indicators', ''],
      ['Milestone Completion Rate:', '[X]%'],
      ['Average Delay:', '[X] days'],
      ['Budget Variance:', '[X]%'],
      ['Stakeholder Satisfaction:', '[Rating]'],
      ['', ''],
      ['Next Review Date:', '[Date]'],
      ['Prepared By:', '[Name]'],
      ['Review Frequency:', 'Weekly / Bi-weekly / Monthly']
    ];

    const summaryWs = XLSX.utils.aoa_to_sheet(summaryData);
    summaryWs['!cols'] = [{ wch: 25 }, { wch: 30 }];
    
    XLSX.utils.book_append_sheet(workbook, summaryWs, 'Dashboard');

    // Create instructions sheet
    const instructionsData = [
      ['MILESTONE TRACKER TEMPLATE INSTRUCTIONS', ''],
      ['', ''],
      ['Purpose', 'Track project milestones, deliverables, and key achievements throughout the project lifecycle'],
      ['', ''],
      ['How to Use:', ''],
      ['1. Project Setup', 'Fill in project information and define all milestones'],
      ['2. Timeline Planning', 'Set planned dates and identify dependencies'],
      ['3. Progress Tracking', 'Update status and progress percentages regularly'],
      ['4. Risk Management', 'Monitor and mitigate risks that could impact milestones'],
      ['5. Stakeholder Communication', 'Share updates and obtain approvals'],
      ['', ''],
      ['Status Definitions:', ''],
      ['Complete', 'Milestone fully delivered and approved by stakeholders'],
      ['In Progress', 'Work is actively underway with no significant blockers'],
      ['At Risk', 'Milestone may be delayed due to issues or dependencies'],
      ['Delayed', 'Milestone is behind the planned schedule'],
      ['On Hold', 'Work is temporarily suspended due to blockers'],
      ['Not Started', 'Work has not yet begun'],
      ['', ''],
      ['Best Practices:', ''],
      ['• Update status weekly or bi-weekly', ''],
      ['• Identify and track dependencies early', ''],
      ['• Communicate risks and issues promptly', ''],
      ['• Obtain formal approvals for completed milestones', ''],
      ['• Keep stakeholders informed of progress', ''],
      ['• Review and adjust timelines as needed', ''],
      ['', ''],
      ['Tips for Success:', ''],
      ['• Define clear, measurable milestone criteria', ''],
      ['• Break large milestones into smaller deliverables', ''],
      ['• Assign clear ownership for each milestone', ''],
      ['• Track both planned vs actual dates', ''],
      ['• Document lessons learned at each milestone', ''],
      ['• Celebrate milestone achievements with the team', '']
    ];

    const instructionsWs = XLSX.utils.aoa_to_sheet(instructionsData);
    instructionsWs['!cols'] = [{ wch: 30 }, { wch: 60 }];
    
    XLSX.utils.book_append_sheet(workbook, instructionsWs, 'Instructions');

    // Generate and download file
    const fileName = 'Milestone_Tracker_Template.xlsx';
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
                  <Flag className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Milestone Tracker
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Comprehensive milestone tracking template to monitor project progress, deliverables, and key achievements. 
                  Track timelines, dependencies, and stakeholder approvals with ease.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Milestone Tracker</div>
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
                    <div className="text-white">Progress Tracking</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Flag className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Milestone Tracking Sections</h2>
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
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Progress Tracking</h4>
                  <p className="text-sm text-gray-600">Visual progress indicators and completion percentages</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Calendar className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Timeline Management</h4>
                  <p className="text-sm text-gray-600">Planned vs actual dates with dependency tracking</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Performance Analytics</h4>
                  <p className="text-sm text-gray-600">KPIs, budget tracking, and performance metrics</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Award className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Stakeholder Approval</h4>
                  <p className="text-sm text-gray-600">Approval tracking and milestone sign-off management</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Track Your Milestones?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">{sections.length} comprehensive sections</span> with 
                    <span className="font-semibold text-accent-600"> dashboard analytics</span> and approval tracking.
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

export default MilestoneTrackerTemplate; 