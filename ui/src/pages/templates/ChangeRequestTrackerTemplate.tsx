import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, RefreshCw, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface ChangeRequest {
  id: string;
  title: string;
  requestor: string;
  category: string;
  priority: string;
  status: string;
  submissionDate: string;
  description: string;
  businessJustification: string;
  impactAnalysis: string;
  costEstimate: string;
  effortEstimate: string;
  approver: string;
  targetDate: string;
}

const ChangeRequestTrackerTemplate: React.FC = () => {
  const [changeRequests, setChangeRequests] = useState<ChangeRequest[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize change request data
    const changeRequestData: ChangeRequest[] = [
      {
        id: "CR-001",
        title: "Add Multi-Language Support",
        requestor: "Product Manager",
        category: "Feature Enhancement",
        priority: "Medium",
        status: "Approved",
        submissionDate: "2024-12-15",
        description: "Implement internationalization support for Spanish and French languages",
        businessJustification: "Expand market reach to Hispanic and French-speaking customers",
        impactAnalysis: "Requires UI changes, database updates, and testing across all modules",
        costEstimate: "$25,000",
        effortEstimate: "6 weeks",
        approver: "Project Sponsor",
        targetDate: "2025-02-15"
      },
      {
        id: "CR-002",
        title: "Integration with New Payment Gateway",
        requestor: "Finance Team",
        category: "Integration",
        priority: "High",
        status: "Under Review",
        submissionDate: "2024-12-18",
        description: "Replace current payment processor with new gateway for lower transaction fees",
        businessJustification: "Reduce transaction costs by 0.8% annually, saving $150K per year",
        impactAnalysis: "Affects payment processing, refunds, and reporting modules",
        costEstimate: "$40,000",
        effortEstimate: "8 weeks",
        approver: "CTO",
        targetDate: "2025-03-01"
      },
      {
        id: "CR-003",
        title: "Enhanced Security Audit Logs",
        requestor: "Security Team",
        category: "Security",
        priority: "High",
        status: "In Progress",
        submissionDate: "2024-12-10",
        description: "Implement comprehensive audit logging for all user activities and data access",
        businessJustification: "Compliance requirement for SOX and ISO 27001 certification",
        impactAnalysis: "Performance impact on database, additional storage requirements",
        costEstimate: "$15,000",
        effortEstimate: "4 weeks",
        approver: "CISO",
        targetDate: "2025-01-31"
      },
      {
        id: "CR-004",
        title: "Mobile App Dark Mode",
        requestor: "UX Team",
        category: "UI/UX",
        priority: "Low",
        status: "Rejected",
        submissionDate: "2024-12-20",
        description: "Add dark mode theme option to mobile application",
        businessJustification: "Improve user experience and reduce eye strain in low-light conditions",
        impactAnalysis: "Requires design updates for all screens and components",
        costEstimate: "$8,000",
        effortEstimate: "3 weeks",
        approver: "Product Owner",
        targetDate: "N/A"
      },
      {
        id: "CR-005",
        title: "Advanced Analytics Dashboard",
        requestor: "Business Analyst",
        category: "Feature Enhancement",
        priority: "Medium",
        status: "Pending Approval",
        submissionDate: "2024-12-22",
        description: "Create executive dashboard with advanced KPIs and predictive analytics",
        businessJustification: "Enable data-driven decision making for executives",
        impactAnalysis: "New module development, integration with existing data sources",
        costEstimate: "$60,000",
        effortEstimate: "12 weeks",
        approver: "Executive Sponsor",
        targetDate: "2025-04-15"
      },
      {
        id: "CR-006",
        title: "API Rate Limiting Enhancement",
        requestor: "DevOps Team",
        category: "Performance",
        priority: "Medium",
        status: "Under Review",
        submissionDate: "2024-12-19",
        description: "Implement dynamic rate limiting based on user subscription tiers",
        businessJustification: "Prevent system abuse and ensure fair usage across customer segments",
        impactAnalysis: "Changes to API gateway, monitoring, and customer management systems",
        costEstimate: "$12,000",
        effortEstimate: "3 weeks",
        approver: "Technical Lead",
        targetDate: "2025-02-01"
      }
    ];

    setChangeRequests(changeRequestData);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const wb = XLSX.utils.book_new();

    // Change Request Log Worksheet
    const logData = [
      ['CHANGE REQUEST TRACKER TEMPLATE'],
      [''],
      ['Project Information'],
      ['Project Name:', '[Enter Project Name]'],
      ['Change Control Manager:', '[Enter Manager Name]'],
      ['Review Date:', '[Enter Date]'],
      ['Last Updated:', '[Enter Date]'],
      ['Total Requests:', changeRequests.length.toString()],
      ['Pending Approval:', changeRequests.filter(cr => cr.status === 'Pending Approval').length.toString()],
      [''],
      ['Change Request Register'],
      ['CR ID', 'Title', 'Requestor', 'Category', 'Priority', 'Status', 'Submission Date', 'Description', 'Business Justification', 'Impact Analysis', 'Cost Estimate', 'Effort Estimate', 'Approver', 'Target Date', 'Actual Completion', 'Lessons Learned'],
      ...changeRequests.map(cr => [
        cr.id,
        cr.title,
        cr.requestor,
        cr.category,
        cr.priority,
        cr.status,
        cr.submissionDate,
        cr.description,
        cr.businessJustification,
        cr.impactAnalysis,
        cr.costEstimate,
        cr.effortEstimate,
        cr.approver,
        cr.targetDate,
        '[Actual Date]',
        '[Lessons Learned]'
      ]),
      [''],
      ['Status Summary'],
      ['Status', 'Count', 'Percentage', 'Average Processing Time'],
      ['Pending Approval', changeRequests.filter(cr => cr.status === 'Pending Approval').length.toString(), 
       `${Math.round((changeRequests.filter(cr => cr.status === 'Pending Approval').length / changeRequests.length) * 100)}%`, 
       '5 days'],
      ['Under Review', changeRequests.filter(cr => cr.status === 'Under Review').length.toString(), 
       `${Math.round((changeRequests.filter(cr => cr.status === 'Under Review').length / changeRequests.length) * 100)}%`, 
       '3 days'],
      ['Approved', changeRequests.filter(cr => cr.status === 'Approved').length.toString(), 
       `${Math.round((changeRequests.filter(cr => cr.status === 'Approved').length / changeRequests.length) * 100)}%`, 
       '7 days'],
      ['In Progress', changeRequests.filter(cr => cr.status === 'In Progress').length.toString(), 
       `${Math.round((changeRequests.filter(cr => cr.status === 'In Progress').length / changeRequests.length) * 100)}%`, 
       'Ongoing'],
      ['Rejected', changeRequests.filter(cr => cr.status === 'Rejected').length.toString(), 
       `${Math.round((changeRequests.filter(cr => cr.status === 'Rejected').length / changeRequests.length) * 100)}%`, 
       '4 days'],
      [''],
      ['Category Analysis'],
      ['Category', 'Count', 'Approved Rate', 'Avg Cost', 'Avg Effort'],
      ['Feature Enhancement', '2', '50%', '$42,500', '9 weeks'],
      ['Integration', '1', '0%', '$40,000', '8 weeks'],
      ['Security', '1', '100%', '$15,000', '4 weeks'],
      ['UI/UX', '1', '0%', '$8,000', '3 weeks'],
      ['Performance', '1', '0%', '$12,000', '3 weeks'],
      [''],
      ['Priority Breakdown'],
      ['Priority', 'Count', 'Percentage', 'Approval Rate', 'Avg Review Time'],
      ['High', changeRequests.filter(cr => cr.priority === 'High').length.toString(), 
       `${Math.round((changeRequests.filter(cr => cr.priority === 'High').length / changeRequests.length) * 100)}%`, 
       '50%', '2 days'],
      ['Medium', changeRequests.filter(cr => cr.priority === 'Medium').length.toString(), 
       `${Math.round((changeRequests.filter(cr => cr.priority === 'Medium').length / changeRequests.length) * 100)}%`, 
       '33%', '4 days'],
      ['Low', changeRequests.filter(cr => cr.priority === 'Low').length.toString(), 
       `${Math.round((changeRequests.filter(cr => cr.priority === 'Low').length / changeRequests.length) * 100)}%`, 
       '0%', '6 days'],
      [''],
      ['Financial Impact'],
      ['Metric', 'Value', 'Notes'],
      ['Total Requested Budget', '$160,000', 'Sum of all change requests'],
      ['Approved Budget', '$40,000', 'Approved and in-progress requests'],
      ['Pending Budget', '$72,000', 'Under review and pending approval'],
      ['Budget Impact %', '15%', 'Percentage of original project budget'],
      ['ROI Analysis', 'Positive', 'Payment gateway change provides significant savings'],
      [''],
      ['Timeline Impact'],
      ['Impact Type', 'Count', 'Avg Delay', 'Mitigation Strategy'],
      ['No Impact', '2', '0 days', 'Parallel development'],
      ['Minor Delay', '2', '1-2 weeks', 'Resource reallocation'],
      ['Moderate Delay', '1', '3-4 weeks', 'Scope prioritization'],
      ['Major Delay', '1', '>4 weeks', 'Phase postponement'],
      [''],
      ['Approval Workflow'],
      ['Step', 'Description', 'Responsible', 'SLA', 'Escalation'],
      ['1', 'Initial Submission', 'Requestor', 'N/A', 'N/A'],
      ['2', 'Impact Assessment', 'Business Analyst', '2 days', 'Team Lead'],
      ['3', 'Technical Review', 'Technical Lead', '3 days', 'Architecture Team'],
      ['4', 'Cost Estimation', 'Project Manager', '2 days', 'PMO'],
      ['5', 'Business Approval', 'Product Owner', '5 days', 'Product Director'],
      ['6', 'Final Approval', 'Project Sponsor', '3 days', 'Executive Sponsor'],
      ['7', 'Implementation Planning', 'Project Manager', '2 days', 'PMO']
    ];

    const logWS = XLSX.utils.aoa_to_sheet(logData);
    
    // Set column widths
    logWS['!cols'] = [
      { width: 10 }, // CR ID
      { width: 30 }, // Title
      { width: 15 }, // Requestor
      { width: 15 }, // Category
      { width: 10 }, // Priority
      { width: 15 }, // Status
      { width: 12 }, // Submission Date
      { width: 40 }, // Description
      { width: 35 }, // Business Justification
      { width: 35 }, // Impact Analysis
      { width: 12 }, // Cost Estimate
      { width: 12 }, // Effort Estimate
      { width: 15 }, // Approver
      { width: 12 }, // Target Date
      { width: 12 }, // Actual Completion
      { width: 25 }  // Lessons Learned
    ];

    XLSX.utils.book_append_sheet(wb, logWS, 'Change Request Log');

    // Impact Assessment Worksheet
    const impactData = [
      ['IMPACT ASSESSMENT FRAMEWORK'],
      [''],
      ['Impact Categories'],
      ['Category', 'Description', 'Assessment Criteria', 'Scoring (1-5)'],
      ['Scope Impact', 'Changes to project deliverables or requirements', 'New features, modified functionality, removed items', '1=Minor, 5=Major scope change'],
      ['Schedule Impact', 'Effect on project timeline and milestones', 'Additional time required, dependency changes', '1=<1 week, 5=>8 weeks delay'],
      ['Budget Impact', 'Financial implications of the change', 'Additional costs, resource requirements', '1=<$5K, 5=>$100K'],
      ['Resource Impact', 'Effect on team capacity and skills', 'New skills needed, team size changes', '1=Current team, 5=New team required'],
      ['Quality Impact', 'Effect on product quality and testing', 'Additional testing, quality risks', '1=No impact, 5=Significant quality risk'],
      ['Risk Impact', 'New risks introduced by the change', 'Technical, business, operational risks', '1=Low risk, 5=High risk introduction'],
      [''],
      ['Impact Assessment Matrix'],
      ['Change Request', 'Scope', 'Schedule', 'Budget', 'Resource', 'Quality', 'Risk', 'Total Score', 'Recommendation'],
      ['CR-001 Multi-Language', '4', '3', '3', '3', '2', '2', '17', 'Approve with conditions'],
      ['CR-002 Payment Gateway', '3', '4', '4', '3', '4', '3', '21', 'Detailed analysis required'],
      ['CR-003 Security Audit', '2', '2', '2', '2', '1', '1', '10', 'Approve immediately'],
      ['CR-004 Dark Mode', '2', '2', '1', '2', '1', '1', '9', 'Low priority'],
      ['CR-005 Analytics Dashboard', '5', '5', '5', '4', '3', '2', '24', 'Major change - careful review'],
      ['CR-006 API Rate Limiting', '2', '2', '2', '2', '2', '2', '12', 'Approve with monitoring'],
      [''],
      ['Risk Assessment'],
      ['Risk Factor', 'High Risk Indicators', 'Medium Risk Indicators', 'Low Risk Indicators'],
      ['Technical Complexity', 'New technology, complex integration', 'Familiar technology, some complexity', 'Known technology, simple changes'],
      ['Team Expertise', 'Skills gap, external resources needed', 'Some learning required', 'Team has expertise'],
      ['Customer Impact', 'Major user workflow changes', 'Minor user experience changes', 'Backend changes only'],
      ['Integration Impact', 'Multiple system changes', 'Single system, some integration', 'Isolated changes'],
      ['Testing Requirements', 'Full regression testing needed', 'Partial regression testing', 'Unit testing sufficient'],
      [''],
      ['Cost Estimation Guidelines'],
      ['Cost Component', 'Calculation Method', 'Typical Range', 'Notes'],
      ['Development Hours', 'Feature complexity × hourly rate', '$50-150/hour', 'Include design, coding, unit testing'],
      ['Testing Effort', '30-50% of development hours', '$25-75/hour', 'QA testing, automation updates'],
      ['Infrastructure', 'Additional servers, licenses, tools', '$1K-20K', 'One-time and recurring costs'],
      ['Training', 'Team training, documentation updates', '$2K-10K', 'Knowledge transfer, user training'],
      ['Project Management', '10-15% of total effort', '$75-125/hour', 'Change coordination, communication'],
      ['Contingency', '10-20% of total estimate', 'Varies', 'Risk buffer for unknowns'],
      [''],
      ['Business Value Assessment'],
      ['Value Factor', 'High Value', 'Medium Value', 'Low Value'],
      ['Revenue Impact', 'Direct revenue increase >10%', 'Indirect revenue impact 2-10%', 'No direct revenue impact'],
      ['Cost Savings', 'Annual savings >$100K', 'Annual savings $25K-100K', 'Annual savings <$25K'],
      ['Customer Satisfaction', 'Major customer request', 'Nice to have feature', 'Internal improvement only'],
      ['Competitive Advantage', 'Market differentiator', 'Industry standard feature', 'Internal efficiency'],
      ['Compliance/Risk', 'Regulatory requirement', 'Industry best practice', 'Optional enhancement'],
      ['Strategic Alignment', 'Core business strategy', 'Supporting business goal', 'Tactical improvement'],
      [''],
      ['Decision Matrix'],
      ['Criteria', 'Weight', 'CR-001', 'CR-002', 'CR-003', 'CR-004', 'CR-005', 'CR-006'],
      ['Business Value', '30%', '7', '9', '8', '4', '8', '6'],
      ['Implementation Risk', '25%', '6', '4', '8', '8', '3', '7'],
      ['Cost Effectiveness', '20%', '6', '8', '9', '7', '4', '8'],
      ['Strategic Alignment', '15%', '8', '7', '9', '3', '9', '6'],
      ['Technical Feasibility', '10%', '7', '6', '8', '9', '5', '8'],
      ['Weighted Score', '100%', '6.7', '7.1', '8.3', '5.8', '5.8', '6.8'],
      ['Recommendation', '', 'Approve', 'Approve', 'High Priority', 'Defer', 'Defer', 'Approve']
    ];

    const impactWS = XLSX.utils.aoa_to_sheet(impactData);
    impactWS['!cols'] = [
      { width: 20 }, // Category/Factor
      { width: 35 }, // Description/High
      { width: 30 }, // Criteria/Medium
      { width: 25 }, // Scoring/Low
      { width: 12 }, // Additional scores
      { width: 12 },
      { width: 12 },
      { width: 12 },
      { width: 12 }
    ];

    XLSX.utils.book_append_sheet(wb, impactWS, 'Impact Assessment');

    // Approval Workflow Worksheet
    const workflowData = [
      ['APPROVAL WORKFLOW & PROCEDURES'],
      [''],
      ['Change Request Lifecycle'],
      ['Stage', 'Description', 'Required Actions', 'Responsible Role', 'SLA', 'Exit Criteria'],
      ['Submission', 'Initial change request submitted', 'Complete CR form, attach supporting docs', 'Requestor', 'N/A', 'All required fields completed'],
      ['Initial Review', 'Preliminary assessment of request', 'Review completeness, assign reviewer', 'Change Control Admin', '1 day', 'CR assigned for assessment'],
      ['Impact Assessment', 'Detailed analysis of change impact', 'Technical review, cost estimation', 'Business Analyst', '3 days', 'Impact assessment completed'],
      ['Technical Review', 'Technical feasibility and approach', 'Architecture review, design approach', 'Technical Lead', '3 days', 'Technical approval/concerns'],
      ['Business Review', 'Business value and priority assessment', 'ROI analysis, priority ranking', 'Product Owner', '2 days', 'Business justification approved'],
      ['Change Board Review', 'Formal review by change board', 'Present to board, answer questions', 'Change Control Manager', '5 days', 'Board decision documented'],
      ['Approval/Rejection', 'Final decision on change request', 'Document decision and rationale', 'Project Sponsor', '2 days', 'Formal approval/rejection'],
      ['Implementation Planning', 'Plan implementation if approved', 'Create work breakdown, schedule', 'Project Manager', '3 days', 'Implementation plan ready'],
      [''],
      ['Change Control Board'],
      ['Role', 'Responsibilities', 'Decision Authority', 'Meeting Frequency'],
      ['Project Sponsor', 'Final approval, budget decisions', 'All changes >$50K or >4 weeks', 'Weekly'],
      ['Product Owner', 'Business value assessment', 'Feature/scope changes', 'Bi-weekly'],
      ['Technical Lead', 'Technical feasibility review', 'Architecture/design changes', 'As needed'],
      ['Project Manager', 'Impact assessment coordination', 'Schedule/resource changes', 'Daily'],
      ['Quality Manager', 'Quality impact assessment', 'Testing/quality changes', 'Weekly'],
      ['Change Control Manager', 'Process facilitation', 'Process compliance', 'Daily'],
      [''],
      ['Approval Criteria'],
      ['Priority', 'Cost Threshold', 'Effort Threshold', 'Approval Level', 'Review Time'],
      ['Critical', 'Any amount', 'Any effort', 'Executive Sponsor', '24 hours'],
      ['High', '<$100K', '<8 weeks', 'Project Sponsor', '3-5 days'],
      ['Medium', '<$50K', '<4 weeks', 'Change Control Board', '5-7 days'],
      ['Low', '<$25K', '<2 weeks', 'Product Owner', '2-3 days'],
      ['Trivial', '<$10K', '<1 week', 'Project Manager', '1-2 days'],
      [''],
      ['Communication Plan'],
      ['Event', 'Audience', 'Method', 'Timeline', 'Content'],
      ['CR Submission', 'Stakeholders', 'Email notification', 'Within 1 hour', 'CR summary and next steps'],
      ['Status Updates', 'Requestor + PM', 'Email/Dashboard', 'Every 2 days', 'Current status and actions'],
      ['Review Meetings', 'Change Board', 'Meeting', 'Weekly', 'All pending CRs, decisions needed'],
      ['Approval/Rejection', 'All stakeholders', 'Email + Meeting', 'Within 1 day', 'Decision rationale and next steps'],
      ['Implementation Updates', 'Project Team', 'Status meetings', 'Weekly', 'Progress against approved changes'],
      [''],
      ['Escalation Procedures'],
      ['Condition', 'Escalation Path', 'Timeline', 'Required Action'],
      ['SLA Breach', 'Next level manager', 'Immediate', 'Expedite review process'],
      ['Disagreement on Impact', 'Technical Committee', '2 days', 'Independent assessment'],
      ['Business Justification Unclear', 'Product Director', '1 day', 'Clarify business case'],
      ['Resource Conflicts', 'Resource Manager', '1 day', 'Resource reallocation plan'],
      ['Budget Approval Needed', 'Finance Director', '3 days', 'Budget modification request'],
      [''],
      ['Quality Gates'],
      ['Gate', 'Criteria', 'Verification Method', 'Go/No-Go Decision'],
      ['Completeness', 'All required fields completed', 'Checklist review', 'Proceed to assessment'],
      ['Impact Assessment', 'All impact areas evaluated', 'Impact matrix completed', 'Proceed to technical review'],
      ['Technical Feasibility', 'Solution approach defined', 'Technical review sign-off', 'Proceed to business review'],
      ['Business Justification', 'ROI case established', 'Business case approval', 'Proceed to change board'],
      ['Resource Availability', 'Resources identified and available', 'Resource commitment', 'Proceed to implementation'],
      [''],
      ['Templates & Forms'],
      ['Template Name', 'Purpose', 'Required Fields', 'Approval Required'],
      ['Change Request Form', 'Initial CR submission', 'Title, description, justification, impact', 'Requestor manager'],
      ['Impact Assessment Form', 'Detailed impact analysis', 'All impact categories, scoring', 'Business analyst'],
      ['Technical Review Form', 'Technical feasibility review', 'Approach, risks, dependencies', 'Technical lead'],
      ['Business Case Template', 'Financial justification', 'Costs, benefits, ROI calculation', 'Product owner'],
      ['Implementation Plan', 'Execution planning', 'Tasks, timeline, resources', 'Project manager'],
      ['Change Board Minutes', 'Meeting documentation', 'Decisions, rationale, actions', 'Change control manager']
    ];

    const workflowWS = XLSX.utils.aoa_to_sheet(workflowData);
    workflowWS['!cols'] = [
      { width: 20 }, // Stage/Role/Event
      { width: 35 }, // Description/Responsibilities/Audience
      { width: 30 }, // Actions/Authority/Method
      { width: 15 }, // Role/Frequency/Timeline
      { width: 12 }, // SLA/additional
      { width: 25 }  // Criteria/Content
    ];

    XLSX.utils.book_append_sheet(wb, workflowWS, 'Approval Workflow');

    // Download file
    XLSX.writeFile(wb, 'Change_Request_Tracker_Template.xlsx');
  };

  const getStatusCounts = () => {
    return {
      pending: changeRequests.filter(cr => cr.status === 'Pending Approval').length,
      underReview: changeRequests.filter(cr => cr.status === 'Under Review').length,
      approved: changeRequests.filter(cr => cr.status === 'Approved').length,
      inProgress: changeRequests.filter(cr => cr.status === 'In Progress').length,
      rejected: changeRequests.filter(cr => cr.status === 'Rejected').length
    };
  };

  const statusCounts = getStatusCounts();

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
                  <RefreshCw className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Change Request
                  <span className="text-accent-400"> Tracker</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Manage and track project scope changes with approval workflow, impact analysis, and cost implications. 
                  Comprehensive change control for successful project delivery.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Change Control</div>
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
                    <div className="text-white">Scope Management</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <RefreshCw className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Change Request Status</h2>
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                      Pending: {statusCounts.pending}
                    </span>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      Under Review: {statusCounts.underReview}
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      Approved: {statusCounts.approved}
                    </span>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      In Progress: {statusCounts.inProgress}
                    </span>
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      Rejected: {statusCounts.rejected}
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

            {/* Change Requests Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {changeRequests.map((cr, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {cr.id.split('-')[1]}
                      </div>
                      <div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          cr.status === 'Approved' ? 'bg-green-100 text-green-700' :
                          cr.status === 'In Progress' ? 'bg-purple-100 text-purple-700' :
                          cr.status === 'Under Review' ? 'bg-blue-100 text-blue-700' :
                          cr.status === 'Pending Approval' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {cr.status}
                        </span>
                      </div>
                    </div>
                    <div className={`text-xs px-2 py-1 rounded ${
                      cr.priority === 'High' ? 'bg-red-100 text-red-700' :
                      cr.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {cr.priority}
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-gray-900 mb-2">{cr.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{cr.description}</p>
                  
                  <div className="text-sm text-gray-600 space-y-1">
                    <div><strong>Requestor:</strong> {cr.requestor}</div>
                    <div><strong>Category:</strong> {cr.category}</div>
                    <div><strong>Cost:</strong> {cr.costEstimate}</div>
                    <div><strong>Effort:</strong> {cr.effortEstimate}</div>
                    <div><strong>Target Date:</strong> {cr.targetDate}</div>
                  </div>
                  
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                    <h4 className="text-xs font-semibold text-gray-700 mb-1">Business Justification:</h4>
                    <p className="text-xs text-gray-600">{cr.businessJustification}</p>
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
                  <h4 className="font-semibold text-gray-900 mb-2">Impact Analysis</h4>
                  <p className="text-sm text-gray-600">Comprehensive impact assessment across all project dimensions</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <CheckCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Approval Workflow</h4>
                  <p className="text-sm text-gray-600">Structured approval process with clear decision criteria</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <RefreshCw className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Change Tracking</h4>
                  <p className="text-sm text-gray-600">Complete lifecycle tracking from submission to completion</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Analytics & Reporting</h4>
                  <p className="text-sm text-gray-600">Decision matrix and performance metrics for change control</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Control Your Changes?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> approval workflows</span> and impact assessment tools.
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

export default ChangeRequestTrackerTemplate; 