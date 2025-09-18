import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, BarChart3, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface StatusReport {
  id: string;
  reportDate: string;
  reportingPeriod: string;
  projectName: string;
  projectManager: string;
  overallStatus: string;
  scheduleStatus: string;
  budgetStatus: string;
  qualityStatus: string;
  scopeStatus: string;
  accomplishments: string[];
  upcomingMilestones: string[];
  issues: string[];
  risks: string[];
  nextSteps: string[];
  keyMetrics: KeyMetric[];
}

interface KeyMetric {
  metric: string;
  target: string;
  current: string;
  variance: string;
  trend: string;
}

const ProjectStatusReportTemplate: React.FC = () => {
  const [statusReports, setStatusReports] = useState<StatusReport[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize status report data
    const reportData: StatusReport[] = [
      {
        id: "PSR-001",
        reportDate: "2024-12-22",
        reportingPeriod: "December 16-22, 2024",
        projectName: "Customer Portal Enhancement",
        projectManager: "Sarah Johnson",
        overallStatus: "On Track",
        scheduleStatus: "On Track",
        budgetStatus: "On Track",
        qualityStatus: "On Track",
        scopeStatus: "At Risk",
        accomplishments: [
          "Completed user authentication module with SSO integration",
          "Finished 85% of UI/UX redesign for customer dashboard",
          "Successfully integrated payment gateway with sandbox testing",
          "Conducted user acceptance testing with 15 beta customers",
          "Deployed Phase 1 features to staging environment"
        ],
        upcomingMilestones: [
          "Phase 2 feature development completion - Dec 30",
          "Security penetration testing - Jan 5",
          "Production deployment - Jan 15",
          "Go-live and user training - Jan 20"
        ],
        issues: [
          "Third-party API rate limiting causing delays in data synchronization",
          "Two senior developers on unplanned leave affecting velocity",
          "Database performance issues during peak load testing"
        ],
        risks: [
          "Potential delay in regulatory approval for new payment features",
          "Holiday season may impact stakeholder availability for approvals",
          "New security requirements may require additional development time"
        ],
        nextSteps: [
          "Implement API caching and optimization strategies",
          "Engage backup developers and redistribute workload",
          "Schedule architecture review for database optimization",
          "Initiate regulatory submission process for payment features"
        ],
        keyMetrics: [
          { metric: "Schedule Performance", target: "100%", current: "95%", variance: "-5%", trend: "Stable" },
          { metric: "Budget Utilization", target: "75%", current: "72%", variance: "-3%", trend: "Good" },
          { metric: "Quality Score", target: ">4.5/5", current: "4.6/5", variance: "+0.1", trend: "Improving" },
          { metric: "Team Velocity", target: "40 pts", current: "38 pts", variance: "-2", trend: "Declining" },
          { metric: "Defect Rate", target: "<5%", current: "3%", variance: "-2%", trend: "Good" }
        ]
      },
      {
        id: "PSR-002",
        reportDate: "2024-12-15",
        reportingPeriod: "December 9-15, 2024",
        projectName: "Mobile App Redesign",
        projectManager: "Mike Chen",
        overallStatus: "At Risk",
        scheduleStatus: "At Risk",
        budgetStatus: "On Track",
        qualityStatus: "On Track",
        scopeStatus: "On Track",
        accomplishments: [
          "Completed wireframes for all major user flows",
          "Finalized design system and component library",
          "Set up CI/CD pipeline for mobile app builds",
          "Conducted competitive analysis and user research",
          "Established development environment and tools"
        ],
        upcomingMilestones: [
          "Alpha version release - Dec 28",
          "Internal testing completion - Jan 10",
          "Beta version with limited users - Jan 25",
          "App store submission - Feb 15"
        ],
        issues: [
          "iOS development team understaffed due to recent resignations",
          "Apple's new privacy requirements need additional implementation",
          "Cross-platform synchronization more complex than anticipated"
        ],
        risks: [
          "App store approval process may take longer than expected",
          "iOS 18 compatibility issues discovered during testing",
          "Third-party SDK licensing costs higher than budgeted"
        ],
        nextSteps: [
          "Hire additional iOS developers or engage contractors",
          "Research and implement Apple's privacy requirements",
          "Simplify cross-platform sync in Phase 1, defer advanced features",
          "Begin app store pre-submission review process"
        ],
        keyMetrics: [
          { metric: "Schedule Performance", target: "100%", current: "85%", variance: "-15%", trend: "Declining" },
          { metric: "Budget Utilization", target: "60%", current: "58%", variance: "-2%", trend: "Good" },
          { metric: "Quality Score", target: ">4.0/5", current: "4.2/5", variance: "+0.2", trend: "Stable" },
          { metric: "Team Velocity", target: "25 pts", current: "20 pts", variance: "-5", trend: "Declining" },
          { metric: "User Story Completion", target: "80%", current: "65%", variance: "-15%", trend: "Behind" }
        ]
      },
      {
        id: "PSR-003",
        reportDate: "2024-12-08",
        reportingPeriod: "December 2-8, 2024",
        projectName: "Data Migration Project",
        projectManager: "Lisa Rodriguez",
        overallStatus: "On Track",
        scheduleStatus: "Ahead",
        budgetStatus: "Under Budget",
        qualityStatus: "Excellent",
        scopeStatus: "On Track",
        accomplishments: [
          "Successfully migrated 60% of legacy customer data",
          "Zero data loss reported during migration cycles",
          "Performance testing shows 40% improvement in query speed",
          "Automated validation scripts catching 99.5% of data issues",
          "Training completed for 12 team members on new system"
        ],
        upcomingMilestones: [
          "Complete remaining data migration - Dec 20",
          "System integration testing - Dec 23",
          "User acceptance testing - Jan 3",
          "Production cutover - Jan 12"
        ],
        issues: [
          "Legacy system exports occasionally timeout for large datasets",
          "Some historical data requires manual cleanup before migration"
        ],
        risks: [
          "Holiday freeze period may limit support availability",
          "Legacy system stability concerns during final migration phases"
        ],
        nextSteps: [
          "Implement chunked data export strategy for large datasets",
          "Complete manual data cleanup for remaining historical records",
          "Finalize rollback procedures for production cutover",
          "Schedule extended support coverage for holiday period"
        ],
        keyMetrics: [
          { metric: "Schedule Performance", target: "100%", current: "110%", variance: "+10%", trend: "Ahead" },
          { metric: "Budget Utilization", target: "70%", current: "65%", variance: "-5%", trend: "Under Budget" },
          { metric: "Data Quality", target: ">99%", current: "99.8%", variance: "+0.8%", trend: "Excellent" },
          { metric: "Migration Speed", target: "10GB/hr", current: "14GB/hr", variance: "+4GB", trend: "Exceeding" },
          { metric: "Error Rate", target: "<0.1%", current: "0.02%", variance: "-0.08%", trend: "Excellent" }
        ]
      }
    ];

    setStatusReports(reportData);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const wb = XLSX.utils.book_new();

    // Status Report Dashboard Worksheet
    const dashboardData = [
      ['PROJECT STATUS REPORT TEMPLATE'],
      [''],
      ['Report Summary'],
      ['Total Reports:', statusReports.length.toString()],
      ['On Track Projects:', statusReports.filter(r => r.overallStatus === 'On Track').length.toString()],
      ['At Risk Projects:', statusReports.filter(r => r.overallStatus === 'At Risk').length.toString()],
      ['Behind Projects:', statusReports.filter(r => r.overallStatus === 'Behind').length.toString()],
      [''],
      ['Project Status Register'],
      ['Report ID', 'Report Date', 'Reporting Period', 'Project Name', 'Project Manager', 'Overall Status', 'Schedule Status', 'Budget Status', 'Quality Status', 'Scope Status'],
      ...statusReports.map(report => [
        report.id,
        report.reportDate,
        report.reportingPeriod,
        report.projectName,
        report.projectManager,
        report.overallStatus,
        report.scheduleStatus,
        report.budgetStatus,
        report.qualityStatus,
        report.scopeStatus
      ]),
      [''],
      ['Status Distribution'],
      ['Status Category', 'On Track', 'At Risk', 'Behind', 'Ahead', 'Total'],
      ['Overall Status', '2', '1', '0', '0', '3'],
      ['Schedule Status', '2', '1', '0', '0', '3'],
      ['Budget Status', '2', '0', '0', '1', '3'],
      ['Quality Status', '3', '0', '0', '0', '3'],
      ['Scope Status', '2', '1', '0', '0', '3'],
      [''],
      ['Key Accomplishments Summary'],
      ['Project', 'Major Accomplishments This Period', 'Impact', 'Next Focus'],
      ['Customer Portal Enhancement', 'SSO integration, 85% UI redesign complete', 'High - User experience improved', 'Phase 2 features'],
      ['Mobile App Redesign', 'Design system finalized, CI/CD setup', 'Medium - Foundation established', 'Development acceleration'],
      ['Data Migration Project', '60% migration complete, zero data loss', 'High - Risk mitigation successful', 'Final migration phases'],
      [''],
      ['Issues & Risks Dashboard'],
      ['Category', 'Count', 'High Priority', 'Medium Priority', 'Low Priority', 'Mitigation Required'],
      ['Active Issues', statusReports.reduce((sum, r) => sum + r.issues.length, 0).toString(), '2', '4', '3', '6'],
      ['Active Risks', statusReports.reduce((sum, r) => sum + r.risks.length, 0).toString(), '1', '3', '4', '4'],
      ['Action Items', statusReports.reduce((sum, r) => sum + r.nextSteps.length, 0).toString(), '5', '8', '3', '10'],
      [''],
      ['Performance Metrics Summary'],
      ['Metric', 'Projects Tracked', 'Above Target', 'On Target', 'Below Target', 'Avg Performance'],
      ['Schedule Performance', '3', '1', '1', '1', '96.7%'],
      ['Budget Utilization', '3', '0', '3', '0', '65.0%'],
      ['Quality Score', '3', '2', '1', '0', '4.33/5'],
      ['Team Velocity', '2', '0', '0', '2', '29 pts'],
      ['Defect/Error Rate', '2', '2', '0', '0', '1.51%'],
      [''],
      ['Milestone Tracking'],
      ['Upcoming Milestone', 'Project', 'Target Date', 'Status', 'Dependencies', 'Risk Level'],
      ['Phase 2 completion', 'Customer Portal', 'Dec 30', 'On Track', 'Resource availability', 'Low'],
      ['Alpha version release', 'Mobile App', 'Dec 28', 'At Risk', 'iOS development capacity', 'High'],
      ['Data migration complete', 'Data Migration', 'Dec 20', 'Ahead', 'Legacy system stability', 'Medium'],
      ['Security testing', 'Customer Portal', 'Jan 5', 'Planned', 'Phase 2 completion', 'Low'],
      ['System integration', 'Data Migration', 'Dec 23', 'On Track', 'Migration completion', 'Low'],
      ['Beta release', 'Mobile App', 'Jan 25', 'At Risk', 'Alpha success', 'Medium'],
      [''],
      ['Executive Summary'],
      ['Area', 'Status', 'Key Highlights', 'Concerns', 'Actions Required'],
      ['Overall Portfolio', 'Green', '2 of 3 projects on track', 'Mobile app schedule risk', 'Additional iOS resources'],
      ['Budget Performance', 'Green', 'All projects under/on budget', 'SDK licensing costs', 'Budget reallocation'],
      ['Quality Delivery', 'Green', 'High quality scores across projects', 'None significant', 'Continue practices'],
      ['Resource Management', 'Yellow', 'Teams performing well', 'iOS skill shortage', 'Hire/contract developers'],
      ['Risk Management', 'Yellow', 'Proactive risk identification', 'Holiday period impacts', 'Contingency planning']
    ];

    const dashboardWS = XLSX.utils.aoa_to_sheet(dashboardData);
    
    // Set column widths
    dashboardWS['!cols'] = [
      { width: 15 }, // Report ID/Category
      { width: 12 }, // Date/Count
      { width: 20 }, // Period/Details
      { width: 25 }, // Project Name
      { width: 15 }, // Project Manager/Status
      { width: 12 }, // Overall Status
      { width: 12 }, // Schedule Status
      { width: 12 }, // Budget Status
      { width: 12 }, // Quality Status
      { width: 12 }  // Scope Status
    ];

    XLSX.utils.book_append_sheet(wb, dashboardWS, 'Status Dashboard');

    // Detailed Reports Worksheet
    const detailsData = [
      ['DETAILED STATUS REPORTS'],
      [''],
      ...statusReports.flatMap((report, index) => [
        [`PROJECT STATUS REPORT #${index + 1}`],
        [''],
        ['Project Information'],
        ['Report ID:', report.id],
        ['Report Date:', report.reportDate],
        ['Reporting Period:', report.reportingPeriod],
        ['Project Name:', report.projectName],
        ['Project Manager:', report.projectManager],
        [''],
        ['Status Overview'],
        ['Overall Status:', report.overallStatus],
        ['Schedule Status:', report.scheduleStatus],
        ['Budget Status:', report.budgetStatus],
        ['Quality Status:', report.qualityStatus],
        ['Scope Status:', report.scopeStatus],
        [''],
        ['Key Accomplishments'],
        ...report.accomplishments.map(acc => ['•', acc]),
        [''],
        ['Upcoming Milestones'],
        ...report.upcomingMilestones.map(milestone => ['•', milestone]),
        [''],
        ['Current Issues'],
        ...report.issues.map(issue => ['•', issue]),
        [''],
        ['Identified Risks'],
        ...report.risks.map(risk => ['•', risk]),
        [''],
        ['Next Steps'],
        ...report.nextSteps.map(step => ['•', step]),
        [''],
        ['Key Performance Metrics'],
        ['Metric', 'Target', 'Current', 'Variance', 'Trend'],
        ...report.keyMetrics.map(metric => [
          metric.metric,
          metric.target,
          metric.current,
          metric.variance,
          metric.trend
        ]),
        [''],
        ['─'.repeat(50)],
        ['']
      ])
    ];

    const detailsWS = XLSX.utils.aoa_to_sheet(detailsData);
    detailsWS['!cols'] = [
      { width: 25 }, // Metric/Field
      { width: 50 }, // Value/Description
      { width: 15 }, // Current
      { width: 12 }, // Variance
      { width: 12 }  // Trend
    ];

    XLSX.utils.book_append_sheet(wb, detailsWS, 'Detailed Reports');

    // Templates & Guidelines Worksheet
    const templatesData = [
      ['STATUS REPORTING TEMPLATES & GUIDELINES'],
      [''],
      ['Report Types & Frequency'],
      ['Report Type', 'Frequency', 'Audience', 'Key Content', 'Typical Length'],
      ['Weekly Status', 'Weekly', 'Project team, immediate stakeholders', 'Progress, issues, next week plans', '1-2 pages'],
      ['Bi-weekly Status', 'Bi-weekly', 'Management, extended stakeholders', 'Detailed progress, risks, metrics', '2-3 pages'],
      ['Monthly Executive', 'Monthly', 'Executives, sponsors', 'High-level status, financials, decisions needed', '1 page summary'],
      ['Milestone Report', 'Per milestone', 'All stakeholders', 'Milestone achievement, lessons learned', '2-4 pages'],
      ['Exception Report', 'As needed', 'Management, sponsors', 'Critical issues, recovery plans', '1-2 pages'],
      ['Phase Gate Review', 'Per phase', 'Governance board', 'Phase completion, go/no-go decision', '3-5 pages'],
      [''],
      ['Status Indicators & Definitions'],
      ['Status', 'Definition', 'Criteria', 'Actions Required', 'Escalation Level'],
      ['On Track (Green)', 'Project proceeding as planned', 'Within 5% of schedule/budget targets', 'Continue current approach', 'None'],
      ['At Risk (Yellow)', 'Potential issues identified', '5-10% variance or minor issues', 'Mitigation plans needed', 'Manager awareness'],
      ['Behind (Red)', 'Significant problems exist', '>10% variance or major issues', 'Recovery plan required', 'Executive escalation'],
      ['Ahead (Blue)', 'Exceeding expectations', 'Ahead of schedule/under budget', 'Optimize resource allocation', 'Share best practices'],
      ['On Hold (Gray)', 'Project temporarily suspended', 'Awaiting decisions/resources', 'Address blocking issues', 'Sponsor engagement'],
      [''],
      ['Content Guidelines'],
      ['Section', 'Purpose', 'Best Practices', 'Common Mistakes', 'Word Limit'],
      ['Executive Summary', 'Quick overview for busy executives', 'Use bullet points, highlight key decisions needed', 'Too much detail, technical jargon', '100-150 words'],
      ['Accomplishments', 'Show progress and value delivered', 'Focus on business impact, use metrics', 'Only technical achievements', '200-300 words'],
      ['Issues', 'Transparent problem identification', 'Include impact and proposed solutions', 'Hiding problems, blame language', '150-250 words'],
      ['Risks', 'Proactive risk management', 'Probability, impact, mitigation plans', 'Generic risks, no mitigation', '150-250 words'],
      ['Metrics', 'Objective performance measurement', 'Use consistent metrics, show trends', 'Too many metrics, no context', 'Visual preferred'],
      ['Next Steps', 'Clear forward-looking actions', 'Specific, time-bound, owned actions', 'Vague statements, no ownership', '100-200 words'],
      [''],
      ['Metrics Framework'],
      ['Category', 'Key Metrics', 'Calculation Method', 'Target Range', 'Red Flags'],
      ['Schedule', 'Schedule Performance Index (SPI)', 'Earned Value / Planned Value', '0.95 - 1.05', '<0.90 or >1.20'],
      ['Budget', 'Cost Performance Index (CPI)', 'Earned Value / Actual Cost', '0.95 - 1.05', '<0.90'],
      ['Quality', 'Defect Density', 'Defects / Size (Story Points/KLOC)', '<5 defects/unit', '>10 defects/unit'],
      ['Scope', 'Scope Creep %', 'Added Scope / Original Scope', '<10%', '>20%'],
      ['Team', 'Team Velocity', 'Story Points / Sprint', 'Stable trend', '>20% variance'],
      ['Customer', 'Satisfaction Score', 'Survey results (1-5 scale)', '>4.0', '<3.5'],
      [''],
      ['Communication Plan'],
      ['Stakeholder Group', 'Report Type', 'Frequency', 'Delivery Method', 'Key Interests'],
      ['Project Team', 'Weekly Status', 'Weekly', 'Email + Team meeting', 'Tasks, blockers, coordination'],
      ['Project Manager', 'Detailed Status', 'Weekly', 'Dashboard + Meeting', 'All aspects, decision support'],
      ['Department Manager', 'Summary Status', 'Bi-weekly', 'Email summary', 'Progress, issues, resource needs'],
      ['Executive Sponsor', 'Executive Report', 'Monthly', 'Presentation + Summary', 'ROI, major decisions, escalations'],
      ['Stakeholders', 'Milestone Report', 'Per milestone', 'Presentation', 'Deliverables, timeline, impact'],
      ['Governance Board', 'Phase Gate Review', 'Per phase', 'Formal presentation', 'Go/no-go, investment decisions'],
      [''],
      ['Visual Reporting Guidelines'],
      ['Element', 'Purpose', 'Best Practices', 'Tools/Methods'],
      ['Status Dashboard', 'At-a-glance project health', 'Use traffic light colors, key metrics only', 'Excel charts, PowerBI, Tableau'],
      ['Trend Charts', 'Show progress over time', 'Consistent time periods, clear labels', 'Line charts, trend analysis'],
      ['Milestone Timeline', 'Show key dates and dependencies', 'Visual timeline, critical path highlighted', 'Gantt charts, timeline tools'],
      ['Risk Heat Map', 'Prioritize risks by impact/probability', 'Color coding, quadrant layout', 'Risk matrices, heat maps'],
      ['Budget Burn Chart', 'Track spending vs. plan', 'Planned vs actual lines, forecast', 'Burndown charts, S-curves'],
      [''],
      ['Quality Checklist'],
      ['Quality Aspect', 'Check Items', 'Success Criteria'],
      ['Accuracy', 'Data verified, calculations correct', '100% accurate information'],
      ['Completeness', 'All required sections included', 'No missing mandatory content'],
      ['Clarity', 'Clear language, well-structured', 'Understandable by target audience'],
      ['Timeliness', 'Delivered on schedule', 'Published within agreed timeframe'],
      ['Actionability', 'Clear next steps, owners identified', 'Readers know what to do next'],
      ['Consistency', 'Format matches previous reports', 'Consistent terminology and structure'],
      [''],
      ['Troubleshooting Guide'],
      ['Common Issue', 'Possible Causes', 'Solutions', 'Prevention'],
      ['Data not available', 'System issues, process gaps', 'Alternative sources, estimates with caveats', 'Automated data collection'],
      ['Conflicting information', 'Multiple data sources', 'Reconcile sources, document assumptions', 'Single source of truth'],
      ['Report too long', 'Too much detail', 'Executive summary, appendices', 'Audience-specific versions'],
      ['Low engagement', 'Wrong audience/format', 'Survey stakeholders, adjust format', 'Regular feedback collection'],
      ['Delayed reports', 'Resource constraints', 'Templates, automation, delegation', 'Streamlined processes']
    ];

    const templatesWS = XLSX.utils.aoa_to_sheet(templatesData);
    templatesWS['!cols'] = [
      { width: 20 }, // Type/Category
      { width: 35 }, // Details/Purpose
      { width: 30 }, // Practices/Criteria
      { width: 25 }, // Mistakes/Methods
      { width: 15 }  // Limits/Additional
    ];

    XLSX.utils.book_append_sheet(wb, templatesWS, 'Templates & Guidelines');

    // Download file
    XLSX.writeFile(wb, 'Project_Status_Report_Template.xlsx');
  };

  const getStatusCounts = () => {
    return {
      onTrack: statusReports.filter(r => r.overallStatus === 'On Track').length,
      atRisk: statusReports.filter(r => r.overallStatus === 'At Risk').length,
      behind: statusReports.filter(r => r.overallStatus === 'Behind').length,
      ahead: statusReports.filter(r => r.overallStatus === 'Ahead').length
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
                  <BarChart3 className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Project Status
                  <span className="text-accent-400"> Report</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Weekly/bi-weekly status reporting template with progress indicators, issues, risks, and next steps summary. 
                  Professional reporting for stakeholder communication and project transparency.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Status Reporting</div>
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
                    <div className="text-white">Executive Reporting</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <BarChart3 className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Project Portfolio Status</h2>
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      On Track: {statusCounts.onTrack}
                    </span>
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                      At Risk: {statusCounts.atRisk}
                    </span>
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      Behind: {statusCounts.behind}
                    </span>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      Ahead: {statusCounts.ahead}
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

            {/* Status Reports Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              {statusReports.map((report, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {report.id.split('-')[1]}
                      </div>
                      <div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          report.overallStatus === 'On Track' ? 'bg-green-100 text-green-700' :
                          report.overallStatus === 'At Risk' ? 'bg-yellow-100 text-yellow-700' :
                          report.overallStatus === 'Behind' ? 'bg-red-100 text-red-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {report.overallStatus}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">
                      {report.reportDate}
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-gray-900 mb-2">{report.projectName}</h3>
                  <p className="text-sm text-gray-600 mb-3">{report.reportingPeriod}</p>
                  <p className="text-sm text-gray-600 mb-4"><strong>PM:</strong> {report.projectManager}</p>
                  
                  {/* Status Grid */}
                  <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Schedule:</span>
                      <span className={`font-medium ${
                        report.scheduleStatus === 'On Track' ? 'text-green-600' :
                        report.scheduleStatus === 'At Risk' ? 'text-yellow-600' :
                        report.scheduleStatus === 'Behind' ? 'text-red-600' :
                        'text-blue-600'
                      }`}>
                        {report.scheduleStatus}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Budget:</span>
                      <span className={`font-medium ${
                        report.budgetStatus === 'On Track' ? 'text-green-600' :
                        report.budgetStatus === 'At Risk' ? 'text-yellow-600' :
                        report.budgetStatus === 'Behind' ? 'text-red-600' :
                        'text-blue-600'
                      }`}>
                        {report.budgetStatus}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Quality:</span>
                      <span className={`font-medium ${
                        report.qualityStatus === 'On Track' || report.qualityStatus === 'Excellent' ? 'text-green-600' :
                        report.qualityStatus === 'At Risk' ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {report.qualityStatus}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Scope:</span>
                      <span className={`font-medium ${
                        report.scopeStatus === 'On Track' ? 'text-green-600' :
                        report.scopeStatus === 'At Risk' ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {report.scopeStatus}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-xs font-semibold text-gray-700 mb-1">Key Accomplishments ({report.accomplishments.length}):</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {report.accomplishments.slice(0, 2).map((acc, idx) => (
                          <li key={idx}>• {acc.substring(0, 60)}...</li>
                        ))}
                        {report.accomplishments.length > 2 && (
                          <li className="text-gray-500">+ {report.accomplishments.length - 2} more accomplishments</li>
                        )}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-xs font-semibold text-gray-700 mb-1">Issues & Risks ({report.issues.length + report.risks.length}):</h4>
                      <div className="flex gap-2">
                        <span className="text-xs px-2 py-1 bg-red-50 text-red-700 rounded">
                          Issues: {report.issues.length}
                        </span>
                        <span className="text-xs px-2 py-1 bg-orange-50 text-orange-700 rounded">
                          Risks: {report.risks.length}
                        </span>
                      </div>
                    </div>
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
                  <h4 className="font-semibold text-gray-900 mb-2">Progress Tracking</h4>
                  <p className="text-sm text-gray-600">Multi-dimensional status tracking with traffic light indicators</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <BarChart3 className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Executive Dashboard</h4>
                  <p className="text-sm text-gray-600">High-level portfolio view with key metrics and summaries</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <FileText className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Report Templates</h4>
                  <p className="text-sm text-gray-600">Multiple report formats for different audiences and frequencies</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Performance Metrics</h4>
                  <p className="text-sm text-gray-600">KPI tracking with variance analysis and trend identification</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready for Professional Status Reporting?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> executive dashboards</span> and reporting guidelines.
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

export default ProjectStatusReportTemplate; 