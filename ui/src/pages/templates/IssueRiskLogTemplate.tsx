import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, Shield, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface IssueRisk {
  id: string;
  title: string;
  type: string;
  category: string;
  severity: string;
  probability: string;
  impact: string;
  status: string;
  owner: string;
  description: string;
  mitigation: string;
  dateIdentified: string;
  targetResolution: string;
}

const IssueRiskLogTemplate: React.FC = () => {
  const [issuesRisks, setIssuesRisks] = useState<IssueRisk[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize issues and risks data
    const issueRiskData: IssueRisk[] = [
      {
        id: "ISS-001",
        title: "Database Performance Degradation",
        type: "Issue",
        category: "Technical",
        severity: "High",
        probability: "N/A",
        impact: "High",
        status: "Open",
        owner: "Database Team",
        description: "Response times have increased by 300% during peak hours",
        mitigation: "Implement query optimization and add database indexing",
        dateIdentified: "2024-12-20",
        targetResolution: "2024-12-25"
      },
      {
        id: "RISK-001",
        title: "Key Developer Availability",
        type: "Risk",
        category: "Resource",
        severity: "Medium",
        probability: "Medium",
        impact: "High",
        status: "Monitoring",
        owner: "Project Manager",
        description: "Lead developer may leave for another opportunity",
        mitigation: "Cross-train additional developers and document critical knowledge",
        dateIdentified: "2024-12-18",
        targetResolution: "2024-12-30"
      },
      {
        id: "ISS-002",
        title: "Third-Party API Rate Limiting",
        type: "Issue",
        category: "External",
        severity: "Medium",
        probability: "N/A",
        impact: "Medium",
        status: "In Progress",
        owner: "Integration Team",
        description: "Payment API is throttling requests during business hours",
        mitigation: "Implement caching and request batching",
        dateIdentified: "2024-12-21",
        targetResolution: "2024-12-28"
      },
      {
        id: "RISK-002",
        title: "Regulatory Compliance Changes",
        type: "Risk",
        category: "Compliance",
        severity: "High",
        probability: "Low",
        impact: "High",
        status: "Monitoring",
        owner: "Compliance Officer",
        description: "New data privacy regulations may require system changes",
        mitigation: "Monitor regulatory updates and prepare compliance assessment",
        dateIdentified: "2024-12-15",
        targetResolution: "2025-01-15"
      },
      {
        id: "ISS-003",
        title: "Security Vulnerability in Dependencies",
        type: "Issue",
        category: "Security",
        severity: "High",
        probability: "N/A",
        impact: "High",
        status: "Resolved",
        owner: "Security Team",
        description: "Critical vulnerability found in authentication library",
        mitigation: "Updated to latest secure version and conducted security audit",
        dateIdentified: "2024-12-19",
        targetResolution: "2024-12-22"
      },
      {
        id: "RISK-003",
        title: "Budget Overrun",
        type: "Risk",
        category: "Financial",
        severity: "Medium",
        probability: "Medium",
        impact: "Medium",
        status: "Open",
        owner: "Finance Manager",
        description: "Current burn rate may exceed allocated budget by 15%",
        mitigation: "Review scope priorities and optimize resource allocation",
        dateIdentified: "2024-12-22",
        targetResolution: "2024-12-29"
      }
    ];

    setIssuesRisks(issueRiskData);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const wb = XLSX.utils.book_new();

    // Issue & Risk Log Worksheet
    const logData = [
      ['ISSUE & RISK LOG TEMPLATE'],
      [''],
      ['Project Information'],
      ['Project Name:', '[Enter Project Name]'],
      ['Risk Manager:', '[Enter Risk Manager Name]'],
      ['Review Date:', '[Enter Date]'],
      ['Last Updated:', '[Enter Date]'],
      ['Total Items:', issuesRisks.length.toString()],
      ['High Priority Items:', issuesRisks.filter(ir => ir.severity === 'High').length.toString()],
      [''],
      ['Issue & Risk Register'],
      ['ID', 'Title', 'Type', 'Category', 'Severity', 'Probability', 'Impact', 'Status', 'Owner', 'Description', 'Mitigation Strategy', 'Date Identified', 'Target Resolution', 'Actual Resolution', 'Cost Impact', 'Lessons Learned'],
      ...issuesRisks.map(item => [
        item.id,
        item.title,
        item.type,
        item.category,
        item.severity,
        item.probability,
        item.impact,
        item.status,
        item.owner,
        item.description,
        item.mitigation,
        item.dateIdentified,
        item.targetResolution,
        '[Actual Resolution Date]',
        '[Cost Impact]',
        '[Lessons Learned]'
      ]),
      [''],
      ['Summary by Type'],
      ['Type', 'Count', 'High Severity', 'Medium Severity', 'Low Severity', 'Open', 'In Progress', 'Resolved'],
      ['Issue', 
       issuesRisks.filter(ir => ir.type === 'Issue').length.toString(),
       issuesRisks.filter(ir => ir.type === 'Issue' && ir.severity === 'High').length.toString(),
       issuesRisks.filter(ir => ir.type === 'Issue' && ir.severity === 'Medium').length.toString(),
       issuesRisks.filter(ir => ir.type === 'Issue' && ir.severity === 'Low').length.toString(),
       issuesRisks.filter(ir => ir.type === 'Issue' && ir.status === 'Open').length.toString(),
       issuesRisks.filter(ir => ir.type === 'Issue' && ir.status === 'In Progress').length.toString(),
       issuesRisks.filter(ir => ir.type === 'Issue' && ir.status === 'Resolved').length.toString()
      ],
      ['Risk', 
       issuesRisks.filter(ir => ir.type === 'Risk').length.toString(),
       issuesRisks.filter(ir => ir.type === 'Risk' && ir.severity === 'High').length.toString(),
       issuesRisks.filter(ir => ir.type === 'Risk' && ir.severity === 'Medium').length.toString(),
       issuesRisks.filter(ir => ir.type === 'Risk' && ir.severity === 'Low').length.toString(),
       issuesRisks.filter(ir => ir.type === 'Risk' && ir.status === 'Open').length.toString(),
       issuesRisks.filter(ir => ir.type === 'Risk' && ir.status === 'Monitoring').length.toString(),
       issuesRisks.filter(ir => ir.type === 'Risk' && ir.status === 'Resolved').length.toString()
      ],
      [''],
      ['Category Analysis'],
      ['Category', 'Count', 'Avg Severity Score', 'Open Items', 'Resolution Rate'],
      ['Technical', '2', '3.5', '1', '50%'],
      ['Resource', '1', '3.0', '0', '100%'],
      ['External', '1', '2.0', '0', '100%'],
      ['Compliance', '1', '3.0', '0', '100%'],
      ['Security', '1', '3.0', '0', '100%'],
      ['Financial', '1', '2.0', '1', '0%'],
      [''],
      ['Risk Matrix (Probability vs Impact)'],
      ['Impact Level', 'Low Probability', 'Medium Probability', 'High Probability'],
      ['High Impact', 'RISK-002 (Compliance)', 'RISK-001 (Resource)', ''],
      ['Medium Impact', '', 'RISK-003 (Financial)', ''],
      ['Low Impact', '', '', ''],
      [''],
      ['Escalation Matrix'],
      ['Severity Level', 'Response Time', 'Escalation Path', 'Approval Required', 'Communication'],
      ['Critical', 'Immediate', 'Project Sponsor', 'Executive Sponsor', 'All stakeholders'],
      ['High', '4 hours', 'Project Manager', 'Project Sponsor', 'Core team + Stakeholders'],
      ['Medium', '24 hours', 'Team Lead', 'Project Manager', 'Core team'],
      ['Low', '48 hours', 'Team Member', 'Team Lead', 'Team only'],
      [''],
      ['Action Items'],
      ['Action Item', 'Related ID', 'Owner', 'Due Date', 'Priority', 'Status', 'Progress'],
      ['Optimize database queries', 'ISS-001', 'Database Team', '2024-12-25', 'High', 'In Progress', '60%'],
      ['Update API rate limiting strategy', 'ISS-002', 'Integration Team', '2024-12-28', 'Medium', 'Planned', '0%'],
      ['Conduct knowledge transfer sessions', 'RISK-001', 'Lead Developer', '2024-12-30', 'Medium', 'Planned', '20%'],
      ['Review budget allocation', 'RISK-003', 'Finance Manager', '2024-12-29', 'Medium', 'Not Started', '0%'],
      ['Monitor regulatory changes', 'RISK-002', 'Compliance Officer', '2025-01-15', 'Low', 'Ongoing', '25%']
    ];

    const logWS = XLSX.utils.aoa_to_sheet(logData);
    
    // Set column widths
    logWS['!cols'] = [
      { width: 10 }, // ID
      { width: 25 }, // Title
      { width: 8 },  // Type
      { width: 12 }, // Category
      { width: 10 }, // Severity
      { width: 12 }, // Probability
      { width: 10 }, // Impact
      { width: 12 }, // Status
      { width: 15 }, // Owner
      { width: 35 }, // Description
      { width: 35 }, // Mitigation
      { width: 12 }, // Date Identified
      { width: 15 }, // Target Resolution
      { width: 15 }, // Actual Resolution
      { width: 12 }, // Cost Impact
      { width: 25 }  // Lessons Learned
    ];

    XLSX.utils.book_append_sheet(wb, logWS, 'Issue & Risk Log');

    // Risk Assessment Worksheet
    const assessmentData = [
      ['RISK ASSESSMENT & ANALYSIS'],
      [''],
      ['Risk Assessment Criteria'],
      ['Probability Scale', 'Definition', 'Score', 'Examples'],
      ['Very Low', 'Unlikely to occur (0-10%)', '1', 'Regulatory changes, natural disasters'],
      ['Low', 'Might occur occasionally (10-30%)', '2', 'Minor technical issues, minor delays'],
      ['Medium', 'Likely to occur (30-60%)', '3', 'Resource constraints, vendor delays'],
      ['High', 'Very likely to occur (60-90%)', '4', 'Integration challenges, scope creep'],
      ['Very High', 'Almost certain to occur (90-100%)', '5', 'Known technical limitations'],
      [''],
      ['Impact Scale', 'Definition', 'Score', 'Cost Impact', 'Schedule Impact'],
      ['Very Low', 'Minimal impact', '1', '<$1K', '<1 day'],
      ['Low', 'Minor impact', '2', '$1K-$10K', '1-5 days'],
      ['Medium', 'Moderate impact', '3', '$10K-$50K', '1-2 weeks'],
      ['High', 'Major impact', '4', '$50K-$200K', '2-4 weeks'],
      ['Very High', 'Severe impact', '5', '>$200K', '>4 weeks'],
      [''],
      ['Risk Scoring Matrix'],
      ['Risk ID', 'Probability Score', 'Impact Score', 'Risk Score', 'Risk Level', 'Priority'],
      ['RISK-001', '3', '4', '12', 'High', '1'],
      ['RISK-002', '2', '4', '8', 'Medium', '3'],
      ['RISK-003', '3', '3', '9', 'Medium', '2'],
      [''],
      ['Risk Categories'],
      ['Category', 'Description', 'Common Examples', 'Typical Mitigation Approaches'],
      ['Technical', 'Technology and system related risks', 'Performance, compatibility, security', 'Prototyping, testing, expert consultation'],
      ['Resource', 'Human and material resource risks', 'Availability, skills, equipment', 'Cross-training, backup resources, early procurement'],
      ['External', 'Outside factors beyond control', 'Vendors, regulations, market changes', 'Contracts, contingency plans, monitoring'],
      ['Schedule', 'Time and deadline related risks', 'Delays, dependencies, scope creep', 'Buffer time, parallel work, scope management'],
      ['Financial', 'Budget and cost related risks', 'Overruns, currency, funding', 'Reserves, cost controls, flexible contracts'],
      ['Quality', 'Product quality and acceptance risks', 'Defects, user acceptance, performance', 'Quality gates, testing, reviews'],
      [''],
      ['Mitigation Strategies'],
      ['Strategy Type', 'Description', 'When to Use', 'Examples'],
      ['Avoid', 'Eliminate the risk entirely', 'High impact, controllable risks', 'Change approach, remove feature'],
      ['Mitigate', 'Reduce probability or impact', 'Manageable risks', 'Training, process improvement'],
      ['Transfer', 'Shift risk to another party', 'Specialized risks', 'Insurance, outsourcing, contracts'],
      ['Accept', 'Acknowledge and monitor', 'Low impact or cost of mitigation too high', 'Contingency funds, monitoring'],
      [''],
      ['Risk Monitoring Schedule'],
      ['Risk Level', 'Review Frequency', 'Escalation Trigger', 'Reporting Requirements'],
      ['Critical', 'Daily', 'Any status change', 'Immediate notification to all stakeholders'],
      ['High', 'Weekly', 'Probability or impact increase', 'Weekly status report + escalation'],
      ['Medium', 'Bi-weekly', 'Moves to high category', 'Bi-weekly status report'],
      ['Low', 'Monthly', 'Moves to medium category', 'Monthly summary report'],
      [''],
      ['Key Risk Indicators (KRIs)'],
      ['KRI', 'Measurement', 'Target', 'Warning Level', 'Critical Level'],
      ['Budget Variance', 'Actual vs Planned Cost', '<5%', '5-10%', '>10%'],
      ['Schedule Variance', 'Actual vs Planned Timeline', '<1 week', '1-2 weeks', '>2 weeks'],
      ['Defect Rate', 'Defects per Deliverable', '<5%', '5-10%', '>10%'],
      ['Team Turnover', 'Staff Leaving Project', '<10%', '10-20%', '>20%'],
      ['Stakeholder Satisfaction', 'Survey Results', '>4.0/5', '3.0-4.0/5', '<3.0/5']
    ];

    const assessmentWS = XLSX.utils.aoa_to_sheet(assessmentData);
    assessmentWS['!cols'] = [
      { width: 15 }, // Scale/Category/Strategy
      { width: 30 }, // Definition/Description
      { width: 8 },  // Score/When
      { width: 25 }, // Examples/Cost
      { width: 20 }  // Additional info
    ];

    XLSX.utils.book_append_sheet(wb, assessmentWS, 'Risk Assessment');

    // Response Plans Worksheet
    const responsePlansData = [
      ['RESPONSE PLANS & PROCEDURES'],
      [''],
      ['Issue Response Procedures'],
      ['Step', 'Action', 'Responsible', 'Timeline', 'Documentation Required'],
      ['1', 'Identify and log issue', 'Any team member', 'Immediate', 'Issue description and impact'],
      ['2', 'Assess severity and impact', 'Team Lead/PM', '2 hours', 'Severity assessment form'],
      ['3', 'Assign owner and resources', 'Project Manager', '4 hours', 'Assignment notification'],
      ['4', 'Develop response plan', 'Issue Owner', '8 hours', 'Response plan document'],
      ['5', 'Implement solution', 'Issue Owner + Team', 'As planned', 'Progress updates'],
      ['6', 'Verify resolution', 'Quality Assurance', '24 hours', 'Verification checklist'],
      ['7', 'Update log and communicate', 'Issue Owner', '2 hours', 'Closure notification'],
      ['8', 'Conduct lessons learned', 'Project Manager', '1 week', 'Lessons learned report'],
      [''],
      ['Risk Response Procedures'],
      ['Step', 'Action', 'Responsible', 'Timeline', 'Documentation Required'],
      ['1', 'Identify potential risk', 'Any team member', 'Immediate', 'Risk description'],
      ['2', 'Assess probability and impact', 'Risk Owner', '24 hours', 'Risk assessment form'],
      ['3', 'Determine response strategy', 'Project Manager', '48 hours', 'Strategy justification'],
      ['4', 'Develop mitigation plan', 'Risk Owner', '1 week', 'Detailed mitigation plan'],
      ['5', 'Implement preventive measures', 'Risk Owner + Team', 'As planned', 'Implementation updates'],
      ['6', 'Monitor risk indicators', 'Risk Owner', 'Ongoing', 'Regular monitoring reports'],
      ['7', 'Update status and plans', 'Risk Owner', 'Weekly', 'Status updates'],
      ['8', 'Close or reassess', 'Project Manager', 'Monthly', 'Closure/reassessment report'],
      [''],
      ['Communication Templates'],
      ['Template', 'When to Use', 'Recipients', 'Key Content'],
      ['Issue Alert', 'New critical issue identified', 'All stakeholders', 'Issue description, impact, initial response'],
      ['Status Update', 'Regular progress updates', 'Core team + PM', 'Current status, next steps, blockers'],
      ['Escalation Notice', 'Issue requires escalation', 'Management + sponsors', 'Issue details, escalation reason, required action'],
      ['Resolution Notice', 'Issue has been resolved', 'Affected stakeholders', 'Resolution summary, verification results'],
      ['Risk Warning', 'Risk probability/impact increased', 'Risk committee', 'Updated assessment, recommended actions'],
      [''],
      ['Contingency Plans'],
      ['Scenario', 'Trigger Conditions', 'Response Actions', 'Resource Requirements', 'Success Criteria'],
      ['Critical Team Member Loss', 'Key person unavailable >1 week', 'Activate backup resources, redistribute work', 'Backup team member, knowledge transfer', 'No schedule impact >1 week'],
      ['Major Technical Failure', 'System down >4 hours', 'Activate disaster recovery, communicate status', 'Technical team, backup systems', 'System restored <24 hours'],
      ['Vendor/Supplier Issues', 'Vendor cannot deliver', 'Activate alternate vendor, adjust timeline', 'Procurement team, legal review', 'Alternative solution in place'],
      ['Budget Shortfall', 'Budget variance >15%', 'Review scope, seek additional funding', 'Finance team, sponsor approval', 'Budget realigned with scope'],
      ['Regulatory Changes', 'New requirements affecting project', 'Assess impact, update compliance plan', 'Legal team, compliance officer', 'Full compliance achieved'],
      [''],
      ['Lessons Learned Template'],
      ['Category', 'What Worked Well', 'What Could Be Improved', 'Recommendations for Future'],
      ['Risk Identification', 'Early stakeholder involvement', 'More systematic approach needed', 'Implement risk workshops'],
      ['Issue Resolution', 'Quick response times', 'Better root cause analysis', 'Standardize investigation process'],
      ['Communication', 'Regular status updates', 'Improve escalation clarity', 'Define escalation criteria clearly'],
      ['Documentation', 'Good issue tracking', 'More detailed impact analysis', 'Enhance documentation templates'],
      ['Team Coordination', 'Strong team collaboration', 'Better cross-team communication', 'Regular inter-team meetings'],
      [''],
      ['Success Metrics'],
      ['Metric', 'Definition', 'Target', 'Current', 'Trend'],
      ['Issue Resolution Time', 'Avg time from identification to closure', '<5 days', '6.2 days', 'Improving'],
      ['Risk Prediction Accuracy', '% of materialized risks that were identified', '>80%', '75%', 'Stable'],
      ['Escalation Rate', '% of issues requiring escalation', '<20%', '18%', 'Good'],
      ['Stakeholder Satisfaction', 'Rating of risk/issue management', '>4.0/5', '4.2/5', 'Good'],
      ['Prevention Effectiveness', '% reduction in repeat issues', '>50%', '45%', 'Improving']
    ];

    const responsePlansWS = XLSX.utils.aoa_to_sheet(responsePlansData);
    responsePlansWS['!cols'] = [
      { width: 8 },  // Step/Template/Category
      { width: 30 }, // Action/When/What Worked
      { width: 15 }, // Responsible/Recipients/What Could Improve
      { width: 15 }, // Timeline/Key Content/Recommendations
      { width: 25 }  // Documentation/additional
    ];

    XLSX.utils.book_append_sheet(wb, responsePlansWS, 'Response Plans');

    // Download file
    XLSX.writeFile(wb, 'Issue_Risk_Log_Template.xlsx');
  };

  const getTypeCounts = () => {
    return {
      issues: issuesRisks.filter(ir => ir.type === 'Issue').length,
      risks: issuesRisks.filter(ir => ir.type === 'Risk').length,
      high: issuesRisks.filter(ir => ir.severity === 'High').length,
      open: issuesRisks.filter(ir => ir.status === 'Open' || ir.status === 'In Progress' || ir.status === 'Monitoring').length
    };
  };

  const typeCounts = getTypeCounts();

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
                  Issue & Risk
                  <span className="text-accent-400"> Log</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Comprehensive tracking of project issues, risks, and mitigation strategies with severity levels and ownership. 
                  Proactive risk management and systematic issue resolution for project success.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Issue & Risk Log</div>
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
                    <div className="text-white">Risk Management</div>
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

      {/* Controls Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            
            {/* Controls */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-700">Risk & Issue Overview</h2>
                  <div className="flex gap-2">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      Issues: {typeCounts.issues}
                    </span>
                    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                      Risks: {typeCounts.risks}
                    </span>
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      High Priority: {typeCounts.high}
                    </span>
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                      Open: {typeCounts.open}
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

            {/* Issues & Risks Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {issuesRisks.map((item, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                        item.type === 'Issue' ? 'bg-blue-600' : 'bg-orange-600'
                      }`}>
                        {item.type === 'Issue' ? 'I' : 'R'}
                      </div>
                      <div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          item.status === 'Resolved' ? 'bg-green-100 text-green-700' :
                          item.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                          item.status === 'Monitoring' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                    <div className={`text-xs px-2 py-1 rounded ${
                      item.severity === 'High' ? 'bg-red-100 text-red-700' :
                      item.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {item.severity}
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                  
                  <div className="text-sm text-gray-600 space-y-1">
                    <div><strong>Category:</strong> {item.category}</div>
                    <div><strong>Owner:</strong> {item.owner}</div>
                    <div><strong>Target Resolution:</strong> {item.targetResolution}</div>
                    {item.probability !== 'N/A' && (
                      <div><strong>Probability:</strong> {item.probability}</div>
                    )}
                  </div>
                  
                  <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                    <h4 className="text-xs font-semibold text-gray-700 mb-1">Mitigation:</h4>
                    <p className="text-xs text-gray-600">{item.mitigation}</p>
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
                  <h4 className="font-semibold text-gray-900 mb-2">Risk Assessment</h4>
                  <p className="text-sm text-gray-600">Probability and impact analysis with scoring matrix</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <AlertCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Issue Tracking</h4>
                  <p className="text-sm text-gray-600">Systematic issue logging and resolution tracking</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Shield className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Response Plans</h4>
                  <p className="text-sm text-gray-600">Documented response procedures and contingency plans</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Analytics & Reporting</h4>
                  <p className="text-sm text-gray-600">Trend analysis and performance metrics tracking</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Manage Your Risks?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> response procedures</span> and assessment tools.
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

export default IssueRiskLogTemplate; 