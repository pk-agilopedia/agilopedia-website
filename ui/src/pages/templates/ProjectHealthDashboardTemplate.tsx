import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, Activity, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface ProjectHealth {
  id: string;
  projectName: string;
  projectManager: string;
  startDate: string;
  endDate: string;
  overallHealth: string;
  budget: ProjectMetric;
  schedule: ProjectMetric;
  quality: ProjectMetric;
  scope: ProjectMetric;
  team: ProjectMetric;
  stakeholders: ProjectMetric;
  risks: ProjectMetric;
  kpis: KPI[];
  recentUpdates: string[];
  criticalIssues: string[];
}

interface ProjectMetric {
  status: string;
  score: number;
  target: number;
  trend: string;
  details: string;
}

interface KPI {
  name: string;
  current: string;
  target: string;
  status: string;
  trend: string;
}

const ProjectHealthDashboardTemplate: React.FC = () => {
  const [projectsHealth, setProjectsHealth] = useState<ProjectHealth[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize project health data
    const healthData: ProjectHealth[] = [
      {
        id: "PHD-001",
        projectName: "Customer Portal Enhancement",
        projectManager: "Sarah Johnson",
        startDate: "2024-09-01",
        endDate: "2025-01-31",
        overallHealth: "Green",
        budget: {
          status: "Green",
          score: 92,
          target: 90,
          trend: "Stable",
          details: "Budget utilization at 72%, well within planned range"
        },
        schedule: {
          status: "Yellow",
          score: 85,
          target: 95,
          trend: "Declining",
          details: "5% behind schedule due to resource constraints"
        },
        quality: {
          status: "Green",
          score: 96,
          target: 90,
          trend: "Improving",
          details: "Quality metrics exceeding targets, low defect rate"
        },
        scope: {
          status: "Yellow",
          score: 82,
          target: 95,
          trend: "Stable",
          details: "Minor scope creep identified, under control"
        },
        team: {
          status: "Green",
          score: 94,
          target: 85,
          trend: "Improving",
          details: "High team satisfaction and productivity"
        },
        stakeholders: {
          status: "Green",
          score: 91,
          target: 80,
          trend: "Stable",
          details: "Strong stakeholder engagement and satisfaction"
        },
        risks: {
          status: "Yellow",
          score: 75,
          target: 80,
          trend: "Stable",
          details: "3 medium risks identified, mitigation plans active"
        },
        kpis: [
          { name: "Velocity", current: "38 pts", target: "40 pts", status: "Yellow", trend: "Stable" },
          { name: "Burn Rate", current: "$45K/mo", target: "$50K/mo", status: "Green", trend: "Good" },
          { name: "User Satisfaction", current: "4.6/5", target: "4.5/5", status: "Green", trend: "Improving" },
          { name: "Defect Rate", current: "2.1%", target: "<3%", status: "Green", trend: "Good" },
          { name: "Code Coverage", current: "94%", target: ">90%", status: "Green", trend: "Stable" }
        ],
        recentUpdates: [
          "Completed Phase 1 UAT with 98% pass rate",
          "Integrated SSO authentication successfully",
          "Dashboard redesign approved by stakeholders",
          "Performance testing shows 40% improvement"
        ],
        criticalIssues: [
          "Database migration scheduled for holiday period",
          "Two senior developers on unplanned leave"
        ]
      },
      {
        id: "PHD-002",
        projectName: "Mobile App Redesign",
        projectManager: "Mike Chen",
        startDate: "2024-10-15",
        endDate: "2025-03-15",
        overallHealth: "Red",
        budget: {
          status: "Green",
          score: 88,
          target: 85,
          trend: "Good",
          details: "Budget on track, 58% utilized to date"
        },
        schedule: {
          status: "Red",
          score: 65,
          target: 90,
          trend: "Declining",
          details: "15% behind due to iOS development challenges"
        },
        quality: {
          status: "Yellow",
          score: 78,
          target: 85,
          trend: "Stable",
          details: "Quality metrics below target, improvement plan active"
        },
        scope: {
          status: "Green",
          score: 95,
          target: 90,
          trend: "Stable",
          details: "Scope well-defined and controlled"
        },
        team: {
          status: "Red",
          score: 62,
          target: 80,
          trend: "Declining",
          details: "Team morale affected by technical challenges"
        },
        stakeholders: {
          status: "Yellow",
          score: 73,
          target: 80,
          trend: "Declining",
          details: "Stakeholders concerned about delays"
        },
        risks: {
          status: "Red",
          score: 45,
          target: 70,
          trend: "Worsening",
          details: "5 high risks, 2 critical risks require immediate attention"
        },
        kpis: [
          { name: "Sprint Velocity", current: "18 pts", target: "25 pts", status: "Red", trend: "Declining" },
          { name: "Burn Rate", current: "$38K/mo", target: "$42K/mo", status: "Green", trend: "Good" },
          { name: "Feature Completion", current: "45%", target: "65%", status: "Red", trend: "Behind" },
          { name: "Bug Count", current: "47", target: "<30", status: "Red", trend: "Increasing" },
          { name: "Team Utilization", current: "68%", target: "85%", status: "Yellow", trend: "Low" }
        ],
        recentUpdates: [
          "Design system finalized and approved",
          "iOS development team augmented with contractors",
          "Technical architecture review completed",
          "Performance benchmarks established"
        ],
        criticalIssues: [
          "iOS 18 compatibility issues discovered",
          "Lead developer resigned, replacement needed",
          "App store approval timeline uncertainty"
        ]
      },
      {
        id: "PHD-003",
        projectName: "Data Migration Project",
        projectManager: "Lisa Rodriguez",
        startDate: "2024-11-01",
        endDate: "2025-01-15",
        overallHealth: "Green",
        budget: {
          status: "Green",
          score: 97,
          target: 90,
          trend: "Excellent",
          details: "5% under budget, efficient resource utilization"
        },
        schedule: {
          status: "Green",
          score: 105,
          target: 95,
          trend: "Ahead",
          details: "10% ahead of schedule due to automation"
        },
        quality: {
          status: "Green",
          score: 99,
          target: 95,
          trend: "Excellent",
          details: "99.8% data quality, zero data loss incidents"
        },
        scope: {
          status: "Green",
          score: 98,
          target: 95,
          trend: "Stable",
          details: "All scope items on track, no scope creep"
        },
        team: {
          status: "Green",
          score: 96,
          target: 85,
          trend: "Excellent",
          details: "High-performing team, excellent collaboration"
        },
        stakeholders: {
          status: "Green",
          score: 93,
          target: 80,
          trend: "Improving",
          details: "Strong stakeholder confidence and support"
        },
        risks: {
          status: "Green",
          score: 88,
          target: 80,
          trend: "Good",
          details: "Low risk profile, all risks mitigated"
        },
        kpis: [
          { name: "Migration Speed", current: "14 GB/hr", target: "10 GB/hr", status: "Green", trend: "Exceeding" },
          { name: "Data Quality", current: "99.8%", target: ">99%", status: "Green", trend: "Excellent" },
          { name: "Error Rate", current: "0.02%", target: "<0.1%", status: "Green", trend: "Excellent" },
          { name: "Downtime", current: "2 min", target: "<5 min", status: "Green", trend: "Good" },
          { name: "Validation Rate", current: "100%", target: "100%", status: "Green", trend: "Perfect" }
        ],
        recentUpdates: [
          "60% of data migration completed successfully",
          "Automated validation processes implemented",
          "Performance optimization reduced processing time by 40%",
          "Zero data loss across all migration cycles"
        ],
        criticalIssues: []
      }
    ];

    setProjectsHealth(healthData);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const wb = XLSX.utils.book_new();

    // Dashboard Overview Worksheet
    const overviewData = [
      ['PROJECT HEALTH DASHBOARD TEMPLATE'],
      [''],
      ['Portfolio Overview'],
      ['Total Projects:', projectsHealth.length.toString()],
      ['Healthy Projects (Green):', projectsHealth.filter(p => p.overallHealth === 'Green').length.toString()],
      ['At Risk Projects (Yellow):', projectsHealth.filter(p => p.overallHealth === 'Yellow').length.toString()],
      ['Critical Projects (Red):', projectsHealth.filter(p => p.overallHealth === 'Red').length.toString()],
      [''],
      ['Project Health Summary'],
      ['Project ID', 'Project Name', 'Project Manager', 'Overall Health', 'Budget Health', 'Schedule Health', 'Quality Health', 'Scope Health', 'Team Health', 'Stakeholder Health', 'Risk Health'],
      ...projectsHealth.map(project => [
        project.id,
        project.projectName,
        project.projectManager,
        project.overallHealth,
        project.budget.status,
        project.schedule.status,
        project.quality.status,
        project.scope.status,
        project.team.status,
        project.stakeholders.status,
        project.risks.status
      ]),
      [''],
      ['Health Score Analysis'],
      ['Metric', 'Avg Score', 'Target', 'Performance', 'Trend'],
      ['Budget Health', Math.round(projectsHealth.reduce((sum, p) => sum + p.budget.score, 0) / projectsHealth.length).toString(), '90', 'Above Target', 'Stable'],
      ['Schedule Health', Math.round(projectsHealth.reduce((sum, p) => sum + p.schedule.score, 0) / projectsHealth.length).toString(), '93', 'At Target', 'Mixed'],
      ['Quality Health', Math.round(projectsHealth.reduce((sum, p) => sum + p.quality.score, 0) / projectsHealth.length).toString(), '90', 'Above Target', 'Good'],
      ['Scope Health', Math.round(projectsHealth.reduce((sum, p) => sum + p.scope.score, 0) / projectsHealth.length).toString(), '93', 'At Target', 'Stable'],
      ['Team Health', Math.round(projectsHealth.reduce((sum, p) => sum + p.team.score, 0) / projectsHealth.length).toString(), '83', 'At Target', 'Variable'],
      ['Stakeholder Health', Math.round(projectsHealth.reduce((sum, p) => sum + p.stakeholders.score, 0) / projectsHealth.length).toString(), '80', 'Above Target', 'Good'],
      ['Risk Health', Math.round(projectsHealth.reduce((sum, p) => sum + p.risks.score, 0) / projectsHealth.length).toString(), '77', 'At Target', 'Needs Attention'],
      [''],
      ['Key Performance Indicators'],
      ['KPI', 'Project', 'Current', 'Target', 'Status', 'Trend'],
      ...projectsHealth.flatMap(project => 
        project.kpis.map(kpi => [
          kpi.name,
          project.projectName,
          kpi.current,
          kpi.target,
          kpi.status,
          kpi.trend
        ])
      ),
      [''],
      ['Critical Issues Summary'],
      ['Project', 'Critical Issues Count', 'Most Critical Issue'],
      ...projectsHealth.map(project => [
        project.projectName,
        project.criticalIssues.length.toString(),
        project.criticalIssues.length > 0 ? project.criticalIssues[0] : 'None'
      ]),
      [''],
      ['Traffic Light Status Distribution'],
      ['Health Area', 'Green Count', 'Yellow Count', 'Red Count', 'Green %', 'Yellow %', 'Red %'],
      ['Overall Health', '2', '0', '1', '67%', '0%', '33%'],
      ['Budget Health', '3', '0', '0', '100%', '0%', '0%'],
      ['Schedule Health', '1', '1', '1', '33%', '33%', '33%'],
      ['Quality Health', '2', '1', '0', '67%', '33%', '0%'],
      ['Scope Health', '2', '1', '0', '67%', '33%', '0%'],
      ['Team Health', '2', '0', '1', '67%', '0%', '33%'],
      ['Stakeholder Health', '2', '1', '0', '67%', '33%', '0%'],
      ['Risk Health', '1', '1', '1', '33%', '33%', '33%']
    ];

    const overviewWS = XLSX.utils.aoa_to_sheet(overviewData);
    
    // Set column widths
    overviewWS['!cols'] = [
      { width: 15 }, // Project ID/Metric
      { width: 25 }, // Project Name
      { width: 15 }, // Project Manager/Current
      { width: 12 }, // Overall Health/Target
      { width: 12 }, // Budget Health/Status
      { width: 12 }, // Schedule Health/Trend
      { width: 12 }, // Quality Health
      { width: 12 }, // Scope Health
      { width: 12 }, // Team Health
      { width: 15 }, // Stakeholder Health
      { width: 12 }  // Risk Health
    ];

    XLSX.utils.book_append_sheet(wb, overviewWS, 'Health Dashboard');

    // Detailed Metrics Worksheet
    const metricsData = [
      ['DETAILED PROJECT HEALTH METRICS'],
      [''],
      ...projectsHealth.flatMap((project, index) => [
        [`PROJECT HEALTH DETAIL #${index + 1} - ${project.projectName.toUpperCase()}`],
        [''],
        ['Project Information'],
        ['Project ID:', project.id],
        ['Project Name:', project.projectName],
        ['Project Manager:', project.projectManager],
        ['Start Date:', project.startDate],
        ['End Date:', project.endDate],
        ['Overall Health:', project.overallHealth],
        [''],
        ['Health Metrics Breakdown'],
        ['Metric Area', 'Status', 'Score', 'Target', 'Trend', 'Details'],
        ['Budget', project.budget.status, project.budget.score.toString(), project.budget.target.toString(), project.budget.trend, project.budget.details],
        ['Schedule', project.schedule.status, project.schedule.score.toString(), project.schedule.target.toString(), project.schedule.trend, project.schedule.details],
        ['Quality', project.quality.status, project.quality.score.toString(), project.quality.target.toString(), project.quality.trend, project.quality.details],
        ['Scope', project.scope.status, project.scope.score.toString(), project.scope.target.toString(), project.scope.trend, project.scope.details],
        ['Team', project.team.status, project.team.score.toString(), project.team.target.toString(), project.team.trend, project.team.details],
        ['Stakeholders', project.stakeholders.status, project.stakeholders.score.toString(), project.stakeholders.target.toString(), project.stakeholders.trend, project.stakeholders.details],
        ['Risks', project.risks.status, project.risks.score.toString(), project.risks.target.toString(), project.risks.trend, project.risks.details],
        [''],
        ['Key Performance Indicators'],
        ['KPI Name', 'Current Value', 'Target Value', 'Status', 'Trend'],
        ...project.kpis.map(kpi => [kpi.name, kpi.current, kpi.target, kpi.status, kpi.trend]),
        [''],
        ['Recent Updates'],
        ...project.recentUpdates.map(update => ['•', update]),
        [''],
        ['Critical Issues'],
        ...(project.criticalIssues.length > 0 ? project.criticalIssues.map(issue => ['•', issue]) : [['•', 'No critical issues identified']]),
        [''],
        ['Health Score Calculation'],
        ['Component', 'Weight', 'Score', 'Weighted Score'],
        ['Budget Health', '20%', project.budget.score.toString(), Math.round(project.budget.score * 0.20).toString()],
        ['Schedule Health', '25%', project.schedule.score.toString(), Math.round(project.schedule.score * 0.25).toString()],
        ['Quality Health', '20%', project.quality.score.toString(), Math.round(project.quality.score * 0.20).toString()],
        ['Scope Health', '10%', project.scope.score.toString(), Math.round(project.scope.score * 0.10).toString()],
        ['Team Health', '10%', project.team.score.toString(), Math.round(project.team.score * 0.10).toString()],
        ['Stakeholder Health', '10%', project.stakeholders.score.toString(), Math.round(project.stakeholders.score * 0.10).toString()],
        ['Risk Health', '5%', project.risks.score.toString(), Math.round(project.risks.score * 0.05).toString()],
        ['Overall Score', '100%', '', Math.round(
          project.budget.score * 0.20 +
          project.schedule.score * 0.25 +
          project.quality.score * 0.20 +
          project.scope.score * 0.10 +
          project.team.score * 0.10 +
          project.stakeholders.score * 0.10 +
          project.risks.score * 0.05
        ).toString()],
        [''],
        ['─'.repeat(50)],
        ['']
      ])
    ];

    const metricsWS = XLSX.utils.aoa_to_sheet(metricsData);
    metricsWS['!cols'] = [
      { width: 20 }, // Metric/Component
      { width: 50 }, // Details/Value
      { width: 12 }, // Score/Target
      { width: 12 }, // Target/Status
      { width: 12 }, // Trend
      { width: 40 }  // Details
    ];

    XLSX.utils.book_append_sheet(wb, metricsWS, 'Detailed Metrics');

    // Dashboard Framework Worksheet
    const frameworkData = [
      ['DASHBOARD FRAMEWORK & GUIDELINES'],
      [''],
      ['Health Scoring Framework'],
      ['Score Range', 'Health Status', 'Color Code', 'Action Required', 'Escalation Level'],
      ['90-100', 'Excellent (Green)', 'Dark Green', 'Continue current approach', 'None'],
      ['80-89', 'Good (Green)', 'Green', 'Monitor and maintain', 'None'],
      ['70-79', 'At Risk (Yellow)', 'Yellow', 'Mitigation plans needed', 'Manager awareness'],
      ['60-69', 'Poor (Red)', 'Orange', 'Immediate action required', 'Senior management'],
      ['0-59', 'Critical (Red)', 'Red', 'Emergency intervention', 'Executive escalation'],
      [''],
      ['Health Metric Definitions'],
      ['Metric', 'Definition', 'Measurement Method', 'Target Range', 'Data Sources'],
      ['Budget Health', 'Financial performance vs. plan', 'Cost Performance Index (CPI)', '0.95 - 1.05', 'Financial system, timesheets'],
      ['Schedule Health', 'Timeline performance vs. plan', 'Schedule Performance Index (SPI)', '0.95 - 1.05', 'Project plan, progress reports'],
      ['Quality Health', 'Product quality metrics', 'Defect rate, customer satisfaction', '>4.0/5, <5% defects', 'Testing results, surveys'],
      ['Scope Health', 'Scope control and management', 'Scope creep percentage', '<10% variance', 'Change requests, scope docs'],
      ['Team Health', 'Team performance and satisfaction', 'Velocity, satisfaction surveys', '>80% satisfaction', 'Team surveys, HR metrics'],
      ['Stakeholder Health', 'Stakeholder engagement level', 'Satisfaction and participation', '>4.0/5 satisfaction', 'Stakeholder surveys'],
      ['Risk Health', 'Risk exposure and management', 'Risk score, mitigation rate', '<20% high risks', 'Risk register, assessments'],
      [''],
      ['Dashboard Components'],
      ['Component', 'Purpose', 'Update Frequency', 'Audience', 'Key Metrics'],
      ['Executive Summary', 'High-level portfolio view', 'Weekly', 'Executives, sponsors', 'Overall health, critical issues'],
      ['Project Cards', 'Individual project status', 'Daily', 'Project managers', 'All health metrics, KPIs'],
      ['Trend Charts', 'Performance over time', 'Weekly', 'All stakeholders', 'Health scores, trends'],
      ['Issue Tracker', 'Critical issues and actions', 'Daily', 'Project teams', 'Issue count, resolution time'],
      ['KPI Widgets', 'Key performance indicators', 'Real-time', 'Operations teams', 'Specific KPIs by project'],
      ['Risk Heat Map', 'Risk visualization', 'Weekly', 'Risk managers', 'Risk probability, impact'],
      [''],
      ['Traffic Light System'],
      ['Status', 'Criteria', 'Visual Indicator', 'Automatic Triggers', 'Manual Override'],
      ['Green', 'All metrics within target', 'Green circle/background', 'Score >80, no critical issues', 'PM approval required'],
      ['Yellow', 'Some metrics below target', 'Yellow triangle/background', 'Score 70-80 or medium risks', 'PM approval required'],
      ['Red', 'Multiple metrics below target', 'Red diamond/background', 'Score <70 or critical issues', 'Senior approval required'],
      [''],
      ['Automation Rules'],
      ['Trigger', 'Condition', 'Action', 'Notification Recipients'],
      ['Health Score Drop', 'Score decreases >10 points', 'Generate alert, update dashboard', 'PM, stakeholders'],
      ['Critical Issue Added', 'New critical issue logged', 'Change status to Red', 'PM, senior management'],
      ['Milestone Missed', 'Milestone date passed without completion', 'Update schedule health', 'PM, sponsors'],
      ['Budget Threshold', 'Budget variance >10%', 'Flag budget health', 'PM, finance team'],
      ['Risk Escalation', 'High risk probability >70%', 'Escalate to risk committee', 'Risk manager, executives'],
      [''],
      ['Dashboard Maintenance'],
      ['Task', 'Frequency', 'Responsible', 'Time Required', 'Quality Checks'],
      ['Update project data', 'Daily', 'Project coordinators', '15 minutes', 'Data validation rules'],
      ['Review health scores', 'Weekly', 'Project managers', '30 minutes', 'Score justification'],
      ['Validate KPIs', 'Weekly', 'Team leads', '20 minutes', 'Source system reconciliation'],
      ['Update risk assessments', 'Bi-weekly', 'Risk owners', '45 minutes', 'Risk committee review'],
      ['Dashboard review meeting', 'Weekly', 'PMO', '60 minutes', 'Stakeholder feedback'],
      [''],
      ['Customization Options'],
      ['Element', 'Customizable Aspects', 'Configuration Method', 'Impact Level'],
      ['Health Weights', 'Metric importance weighting', 'Configuration file', 'High - changes overall scores'],
      ['Thresholds', 'Green/Yellow/Red boundaries', 'Admin settings', 'Medium - affects status colors'],
      ['KPI Selection', 'Which KPIs to display', 'User preferences', 'Low - visual only'],
      ['Refresh Frequency', 'Data update intervals', 'System settings', 'Medium - performance impact'],
      ['Color Scheme', 'Dashboard visual theme', 'User preferences', 'Low - cosmetic only'],
      [''],
      ['Integration Requirements'],
      ['System', 'Data Required', 'Integration Method', 'Update Frequency', 'Fallback Option'],
      ['Project Management Tool', 'Tasks, milestones, progress', 'API integration', 'Real-time', 'Manual upload'],
      ['Financial System', 'Budget, actuals, forecasts', 'Scheduled export', 'Daily', 'Manual entry'],
      ['HR System', 'Team satisfaction, utilization', 'API or export', 'Weekly', 'Survey tools'],
      ['Quality System', 'Defects, test results', 'API integration', 'Real-time', 'Manual reporting'],
      ['Risk Management', 'Risk register, assessments', 'Database connection', 'Daily', 'Spreadsheet import'],
      [''],
      ['Best Practices'],
      ['Practice', 'Description', 'Benefit', 'Implementation'],
      ['Regular Reviews', 'Weekly dashboard review meetings', 'Ensures data accuracy and relevance', 'Schedule recurring meetings'],
      ['Stakeholder Training', 'Train users on dashboard interpretation', 'Improves decision making', 'Conduct training sessions'],
      ['Data Quality', 'Implement data validation rules', 'Ensures reliable metrics', 'Set up automated checks'],
      ['Continuous Improvement', 'Regular dashboard enhancements', 'Keeps dashboard relevant', 'Quarterly review process'],
      ['Mobile Access', 'Ensure mobile-friendly design', 'Enables anytime access', 'Responsive design implementation']
    ];

    const frameworkWS = XLSX.utils.aoa_to_sheet(frameworkData);
    frameworkWS['!cols'] = [
      { width: 20 }, // Component/Practice
      { width: 35 }, // Purpose/Description
      { width: 25 }, // Frequency/Method
      { width: 20 }, // Audience/Benefit
      { width: 25 }  // Metrics/Implementation
    ];

    XLSX.utils.book_append_sheet(wb, frameworkWS, 'Dashboard Framework');

    // Download file
    XLSX.writeFile(wb, 'Project_Health_Dashboard_Template.xlsx');
  };

  const getHealthCounts = () => {
    return {
      green: projectsHealth.filter(p => p.overallHealth === 'Green').length,
      yellow: projectsHealth.filter(p => p.overallHealth === 'Yellow').length,
      red: projectsHealth.filter(p => p.overallHealth === 'Red').length
    };
  };

  const healthCounts = getHealthCounts();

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
                  <Activity className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Project Health
                  <span className="text-accent-400"> Dashboard</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Visual dashboard with traffic light indicators and key performance metrics for quick project health assessment. 
                  Real-time visibility into project portfolio performance and early warning system.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Health Dashboard</div>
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
                    <div className="text-white">Visual Reporting</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Activity className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Portfolio Health Overview</h2>
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      Healthy: {healthCounts.green}
                    </span>
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                      At Risk: {healthCounts.yellow}
                    </span>
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      Critical: {healthCounts.red}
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

            {/* Project Health Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              {projectsHealth.map((project, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {project.id.split('-')[1]}
                      </div>
                      <div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          project.overallHealth === 'Green' ? 'bg-green-100 text-green-700' :
                          project.overallHealth === 'Yellow' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {project.overallHealth}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">
                      {project.projectManager}
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-gray-900 mb-4">{project.projectName}</h3>
                  
                  {/* Health Metrics Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {[
                      { label: 'Budget', metric: project.budget },
                      { label: 'Schedule', metric: project.schedule },
                      { label: 'Quality', metric: project.quality },
                      { label: 'Scope', metric: project.scope },
                      { label: 'Team', metric: project.team },
                      { label: 'Risks', metric: project.risks }
                    ].map((item, idx) => (
                      <div key={idx} className="text-xs">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">{item.label}:</span>
                          <div className="flex items-center gap-1">
                            <div className={`w-2 h-2 rounded-full ${
                              item.metric.status === 'Green' ? 'bg-green-500' :
                              item.metric.status === 'Yellow' ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}></div>
                            <span className="font-medium">{item.metric.score}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* KPIs */}
                  <div className="mb-4">
                    <h4 className="text-xs font-semibold text-gray-700 mb-2">Key Performance Indicators:</h4>
                    <div className="space-y-1">
                      {project.kpis.slice(0, 3).map((kpi, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs">
                          <span className="text-gray-600">{kpi.name}:</span>
                          <div className="flex items-center gap-1">
                            <span className="text-gray-900">{kpi.current}</span>
                            <div className={`w-1.5 h-1.5 rounded-full ${
                              kpi.status === 'Green' ? 'bg-green-500' :
                              kpi.status === 'Yellow' ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}></div>
                          </div>
                        </div>
                      ))}
                      {project.kpis.length > 3 && (
                        <div className="text-xs text-gray-500">+ {project.kpis.length - 3} more KPIs</div>
                      )}
                    </div>
                  </div>
                  
                  {/* Critical Issues */}
                  {project.criticalIssues.length > 0 && (
                    <div className="p-3 bg-red-50 rounded-lg">
                      <h4 className="text-xs font-semibold text-red-700 mb-1">Critical Issues ({project.criticalIssues.length}):</h4>
                      <ul className="text-xs text-red-600 space-y-1">
                        {project.criticalIssues.slice(0, 2).map((issue, idx) => (
                          <li key={idx}>• {issue.substring(0, 50)}...</li>
                        ))}
                      </ul>
                    </div>
                  )}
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
                  <h4 className="font-semibold text-gray-900 mb-2">Traffic Light System</h4>
                  <p className="text-sm text-gray-600">Visual health indicators with automated status calculations</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Activity className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Real-time Metrics</h4>
                  <p className="text-sm text-gray-600">Live KPI tracking and performance monitoring</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <FileText className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Portfolio View</h4>
                  <p className="text-sm text-gray-600">Multi-project dashboard with portfolio-level insights</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Health Analytics</h4>
                  <p className="text-sm text-gray-600">Weighted scoring and trend analysis for predictive insights</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready for Visual Project Health Monitoring?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> traffic light systems</span> and automated health scoring.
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

export default ProjectHealthDashboardTemplate; 