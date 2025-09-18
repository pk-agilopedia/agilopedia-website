import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Shield, TrendingUp, Target, Database } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface RaidItem {
  id: string;
  type: 'Risk' | 'Assumption' | 'Issue' | 'Dependency';
  description: string;
  impact: 'Low' | 'Medium' | 'High' | 'Critical';
  probability?: 'Low' | 'Medium' | 'High';
  status: 'Open' | 'In Progress' | 'Closed' | 'Escalated';
  owner: string;
  dueDate: string;
  mitigation: string;
}

const RaidLogTemplate: React.FC = () => {
  const [raidItems, setRaidItems] = useState<RaidItem[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize RAID log data
    const raidData: RaidItem[] = [
      {
        id: "R001",
        type: "Risk",
        description: "Key team member may leave during critical project phase",
        impact: "High",
        probability: "Medium",
        status: "Open",
        owner: "Project Manager",
        dueDate: "2025-01-15",
        mitigation: "Cross-training, documentation, retention initiatives"
      },
      {
        id: "A001",
        type: "Assumption",
        description: "Third-party API will remain stable throughout development",
        impact: "Medium",
        status: "Open",
        owner: "Technical Lead",
        dueDate: "2025-02-01",
        mitigation: "Regular API health monitoring, backup integration plan"
      },
      {
        id: "I001",
        type: "Issue",
        description: "Database performance degradation in UAT environment",
        impact: "High",
        status: "In Progress",
        owner: "DevOps Engineer",
        dueDate: "2024-12-30",
        mitigation: "Database optimization, indexing review, hardware upgrade"
      },
      {
        id: "D001",
        type: "Dependency",
        description: "Waiting for legal approval on data processing agreements",
        impact: "Critical",
        status: "Escalated",
        owner: "Business Analyst",
        dueDate: "2025-01-10",
        mitigation: "Escalated to executive sponsor, interim solution prepared"
      },
      {
        id: "R002",
        type: "Risk",
        description: "Budget constraints may impact scope delivery",
        impact: "Medium",
        probability: "Low",
        status: "Open",
        owner: "Project Sponsor",
        dueDate: "2025-01-31",
        mitigation: "Regular budget reviews, scope prioritization matrix"
      },
      {
        id: "I002",
        type: "Issue",
        description: "Integration testing environment setup delays",
        impact: "Medium",
        status: "In Progress",
        owner: "DevOps Engineer",
        dueDate: "2024-12-27",
        mitigation: "Dedicated infrastructure team assigned, daily progress reviews"
      }
    ];

    setRaidItems(raidData);
  }, []);

  const downloadExcel = () => {
    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    
    // Create RAID Log worksheet
    const wsData = [
      // Header
      ['RAID LOG - RISKS, ASSUMPTIONS, ISSUES & DEPENDENCIES', '', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      
      // Project Information
      ['PROJECT INFORMATION', '', '', '', '', '', '', '', '', ''],
      ['Project Name:', 'Customer Portal Enhancement', '', '', '', '', '', '', '', ''],
      ['Project Manager:', 'Sarah Johnson', '', '', '', '', '', '', '', ''],
      ['Date Created:', 'December 23, 2024', '', '', '', '', '', '', '', ''],
      ['Last Updated:', 'December 23, 2024', '', '', '', '', '', '', '', ''],
      ['Review Frequency:', 'Weekly', '', '', '', '', '', '', '', ''],
      ['Next Review Date:', 'December 30, 2024', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      
      // RAID Summary
      ['RAID SUMMARY', '', '', '', '', '', '', '', '', ''],
      ['Type', 'Total Count', 'Open', 'In Progress', 'Closed', 'Escalated', 'High/Critical', 'Overdue', '', ''],
      ['Risks', '2', '2', '0', '0', '0', '1', '0', '', ''],
      ['Assumptions', '1', '1', '0', '0', '0', '0', '0', '', ''],
      ['Issues', '2', '0', '2', '0', '0', '1', '0', '', ''],
      ['Dependencies', '1', '0', '0', '0', '1', '1', '0', '', ''],
      ['TOTAL', '6', '3', '2', '0', '1', '3', '0', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      
      // RISKS Section
      ['RISKS REGISTER', '', '', '', '', '', '', '', '', ''],
      ['Risk ID', 'Description', 'Probability', 'Impact', 'Risk Score', 'Status', 'Owner', 'Due Date', 'Mitigation Strategy', 'Last Updated'],
      ['R001', 'Key team member may leave during critical project phase', 'Medium', 'High', 'Medium-High', 'Open', 'Project Manager', '2025-01-15', 'Cross-training, documentation, retention initiatives', '2024-12-23'],
      ['R002', 'Budget constraints may impact scope delivery', 'Low', 'Medium', 'Low-Medium', 'Open', 'Project Sponsor', '2025-01-31', 'Regular budget reviews, scope prioritization matrix', '2024-12-23'],
      ['R003', 'Technology platform upgrade may cause compatibility issues', 'Medium', 'High', 'Medium-High', 'Open', 'Technical Lead', '2025-01-20', 'Comprehensive testing, rollback plan, vendor support', '2024-12-23'],
      ['R004', 'External vendor delivery delays', 'High', 'Medium', 'Medium-High', 'Open', 'Procurement Manager', '2025-01-05', 'Alternative vendors identified, penalty clauses', '2024-12-23'],
      ['R005', 'Security vulnerability discovery during testing', 'Low', 'Critical', 'Medium-High', 'Open', 'Security Lead', '2025-02-01', 'Security reviews, penetration testing, code audits', '2024-12-23'],
      ['', '', '', '', '', '', '', '', '', ''],
      
      // ASSUMPTIONS Section
      ['ASSUMPTIONS REGISTER', '', '', '', '', '', '', '', '', ''],
      ['Assumption ID', 'Description', 'Impact if False', 'Validation Method', 'Status', 'Owner', 'Due Date', 'Validation Evidence', 'Action if Invalid', 'Last Updated'],
      ['A001', 'Third-party API will remain stable throughout development', 'Medium', 'Regular monitoring', 'Open', 'Technical Lead', '2025-02-01', 'API health checks, vendor communication', 'Backup integration plan', '2024-12-23'],
      ['A002', 'User acceptance testing team will be available as planned', 'High', 'Resource confirmation', 'Open', 'Business Analyst', '2025-01-10', 'Team confirmation meetings', 'External testing resources', '2024-12-23'],
      ['A003', 'Regulatory requirements will not change during project', 'High', 'Regulatory monitoring', 'Open', 'Compliance Officer', '2025-03-01', 'Regulatory bulletins, legal updates', 'Scope adjustment process', '2024-12-23'],
      ['A004', 'Cloud infrastructure capacity will meet demand', 'Medium', 'Load testing', 'Open', 'DevOps Engineer', '2025-01-25', 'Performance testing results', 'Infrastructure scaling plan', '2024-12-23'],
      ['A005', 'Business stakeholders available for requirement reviews', 'Medium', 'Stakeholder scheduling', 'Open', 'Project Manager', '2025-01-15', 'Calendar confirmations', 'Proxy decision makers', '2024-12-23'],
      ['', '', '', '', '', '', '', '', '', ''],
      
      // ISSUES Section
      ['ISSUES REGISTER', '', '', '', '', '', '', '', '', ''],
      ['Issue ID', 'Description', 'Impact', 'Priority', 'Status', 'Owner', 'Due Date', 'Resolution Plan', 'Root Cause', 'Last Updated'],
      ['I001', 'Database performance degradation in UAT environment', 'High', 'High', 'In Progress', 'DevOps Engineer', '2024-12-30', 'Database optimization, indexing review, hardware upgrade', 'Insufficient indexing', '2024-12-23'],
      ['I002', 'Integration testing environment setup delays', 'Medium', 'Medium', 'In Progress', 'DevOps Engineer', '2024-12-27', 'Dedicated infrastructure team assigned, daily progress reviews', 'Resource allocation', '2024-12-23'],
      ['I003', 'Requirements ambiguity causing development delays', 'Medium', 'High', 'Open', 'Business Analyst', '2025-01-05', 'Stakeholder workshops, requirement clarification sessions', 'Incomplete analysis', '2024-12-23'],
      ['I004', 'License compliance issues with third-party components', 'High', 'High', 'Open', 'Legal Team', '2025-01-08', 'Legal review, alternative component research', 'License oversight', '2024-12-23'],
      ['I005', 'Team communication gaps affecting coordination', 'Low', 'Medium', 'Open', 'Project Manager', '2024-12-28', 'Enhanced communication protocols, daily standups', 'Process gaps', '2024-12-23'],
      ['', '', '', '', '', '', '', '', '', ''],
      
      // DEPENDENCIES Section
      ['DEPENDENCIES REGISTER', '', '', '', '', '', '', '', '', ''],
      ['Dependency ID', 'Description', 'Impact', 'Type', 'Status', 'Owner', 'Due Date', 'Dependency Owner', 'Escalation Path', 'Last Updated'],
      ['D001', 'Waiting for legal approval on data processing agreements', 'Critical', 'External', 'Escalated', 'Business Analyst', '2025-01-10', 'Legal Department', 'Executive Sponsor', '2024-12-23'],
      ['D002', 'Infrastructure team to complete network configuration', 'High', 'Internal', 'Open', 'DevOps Engineer', '2025-01-15', 'Infrastructure Team', 'IT Director', '2024-12-23'],
      ['D003', 'External vendor API documentation and access', 'Medium', 'External', 'In Progress', 'Technical Lead', '2025-01-20', 'Vendor Technical Team', 'Procurement Manager', '2024-12-23'],
      ['D004', 'Business process approval from operations team', 'Medium', 'Internal', 'Open', 'Business Analyst', '2025-01-12', 'Operations Manager', 'Project Sponsor', '2024-12-23'],
      ['D005', 'Security clearance for production deployment', 'High', 'Internal', 'Open', 'Security Lead', '2025-02-05', 'Security Team', 'CISO', '2024-12-23'],
      ['', '', '', '', '', '', '', '', '', ''],
      
      // Action Items
      ['RAID ACTION ITEMS', '', '', '', '', '', '', '', '', ''],
      ['Action ID', 'Related RAID ID', 'Action Description', 'Owner', 'Due Date', 'Status', 'Progress %', 'Notes', '', ''],
      ['A001', 'R001', 'Complete cross-training documentation', 'Senior Developer', '2025-01-05', 'In Progress', '60%', 'Documentation 60% complete', '', ''],
      ['A002', 'I001', 'Implement database performance optimizations', 'Database Admin', '2024-12-30', 'In Progress', '80%', 'Indexing complete, testing in progress', '', ''],
      ['A003', 'D001', 'Follow up with legal team on approval status', 'Business Analyst', '2024-12-24', 'Open', '0%', 'Meeting scheduled for Dec 24', '', ''],
      ['A004', 'R003', 'Conduct compatibility testing with new platform', 'QA Engineer', '2025-01-15', 'Open', '0%', 'Test plan being developed', '', ''],
      ['A005', 'I003', 'Organize requirements clarification workshop', 'Business Analyst', '2024-12-30', 'Open', '0%', 'Stakeholder availability being confirmed', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      
      // RAID Metrics
      ['RAID METRICS & TRENDS', '', '', '', '', '', '', '', '', ''],
      ['Metric', 'Current Week', 'Last Week', 'Trend', 'Target', 'Status', '', '', '', ''],
      ['Total Open Items', '5', '7', 'Improving', '< 10', 'Green', '', '', '', ''],
      ['High/Critical Items', '3', '4', 'Improving', '< 5', 'Green', '', '', '', ''],
      ['Overdue Items', '0', '1', 'Improving', '0', 'Green', '', '', '', ''],
      ['Average Age (days)', '12', '15', 'Improving', '< 20', 'Green', '', '', '', ''],
      ['Resolution Rate', '40%', '30%', 'Improving', '> 25%', 'Green', '', '', '', ''],
      ['Escalated Items', '1', '0', 'Declining', '0', 'Amber', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', '']
    ];

    const ws = XLSX.utils.aoa_to_sheet(wsData);

    // Set column widths
    ws['!cols'] = [
      { wch: 12 }, // ID
      { wch: 40 }, // Description
      { wch: 12 }, // Probability/Impact
      { wch: 12 }, // Impact/Priority
      { wch: 15 }, // Risk Score/Type
      { wch: 15 }, // Status
      { wch: 18 }, // Owner
      { wch: 12 }, // Due Date
      { wch: 35 }, // Mitigation/Resolution
      { wch: 12 }  // Last Updated
    ];

    XLSX.utils.book_append_sheet(workbook, ws, 'RAID Log');

    // Create RAID Framework worksheet
    const frameworkData = [
      ['RAID LOG FRAMEWORK & BEST PRACTICES', ''],
      ['', ''],
      ['RAID Definitions', ''],
      ['Type', 'Definition', 'Management Approach'],
      ['RISKS', 'Uncertain events that may impact project objectives', 'Identify, assess, mitigate, monitor'],
      ['ASSUMPTIONS', 'Factors believed to be true without proof', 'Document, validate, monitor'],
      ['ISSUES', 'Problems currently impacting the project', 'Identify, analyze, resolve, track'],
      ['DEPENDENCIES', 'Relationships with external factors', 'Identify, manage, escalate'],
      ['', ''],
      ['Risk Assessment Matrix', ''],
      ['Probability', 'Low Impact', 'Medium Impact', 'High Impact', 'Critical Impact'],
      ['Low', 'Low', 'Low-Medium', 'Medium', 'Medium-High'],
      ['Medium', 'Low-Medium', 'Medium', 'Medium-High', 'High'],
      ['High', 'Medium', 'Medium-High', 'High', 'Critical'],
      ['', ''],
      ['Impact Levels', ''],
      ['Level', 'Cost Impact', 'Schedule Impact', 'Quality Impact', 'Scope Impact'],
      ['Low', '< 5%', '< 1 week', 'Minor quality issues', 'Minor scope changes'],
      ['Medium', '5-10%', '1-2 weeks', 'Moderate quality impact', 'Some scope changes'],
      ['High', '10-20%', '2-4 weeks', 'Significant quality issues', 'Major scope changes'],
      ['Critical', '> 20%', '> 1 month', 'Project failure risk', 'Scope jeopardy'],
      ['', ''],
      ['Status Definitions', ''],
      ['Status', 'Description', 'Action Required'],
      ['Open', 'Newly identified, awaiting action', 'Assign owner, plan response'],
      ['In Progress', 'Actions being taken to address', 'Monitor progress, support owner'],
      ['Closed', 'Successfully resolved or accepted', 'Document lessons learned'],
      ['Escalated', 'Requires senior management intervention', 'Executive attention needed'],
      ['', ''],
      ['RAID Management Process', ''],
      ['Step', 'Activity', 'Frequency', 'Responsible'],
      ['Identification', 'Identify new RAID items', 'Ongoing', 'All team members'],
      ['Assessment', 'Evaluate impact and probability', 'Upon identification', 'Project Manager'],
      ['Response Planning', 'Develop mitigation/resolution strategies', 'Within 48 hours', 'Assigned owner'],
      ['Monitoring', 'Track progress and status', 'Weekly', 'Project Manager'],
      ['Review', 'Formal RAID review meeting', 'Weekly', 'Project team'],
      ['Escalation', 'Escalate as needed', 'As required', 'Project Manager'],
      ['Closure', 'Close resolved items', 'When complete', 'Assigned owner'],
      ['', ''],
      ['Key Performance Indicators', ''],
      ['KPI', 'Calculation', 'Target', 'Frequency'],
      ['Total Open Items', 'Count of open RAID items', '< 20', 'Weekly'],
      ['High/Critical Items', 'Count of high/critical items', '< 5', 'Weekly'],
      ['Average Age', 'Average days open', '< 30 days', 'Weekly'],
      ['Resolution Rate', 'Items closed / Items opened', '> 80%', 'Monthly'],
      ['Overdue Items', 'Items past due date', '0', 'Daily'],
      ['Escalation Rate', 'Items escalated / Total items', '< 10%', 'Monthly'],
      ['', ''],
      ['Escalation Criteria', ''],
      ['Condition', 'Escalation Level', 'Timeframe'],
      ['Critical impact item', 'Immediate to PM', 'Within 2 hours'],
      ['High impact overdue > 1 week', 'Project Sponsor', 'Within 1 day'],
      ['Multiple high impact items', 'Steering Committee', 'Within 2 days'],
      ['Resource constraint blocking resolution', 'Resource Manager', 'Within 1 day'],
      ['External dependency stalled > 2 weeks', 'Executive Sponsor', 'Immediate'],
      ['', ''],
      ['Communication Plan', ''],
      ['Audience', 'Content', 'Frequency', 'Format'],
      ['Project Team', 'All RAID items', 'Weekly', 'RAID review meeting'],
      ['Project Sponsor', 'High/Critical items', 'Weekly', 'Status report'],
      ['Steering Committee', 'Escalated items', 'Monthly', 'Dashboard'],
      ['Stakeholders', 'Items affecting them', 'As needed', 'Direct communication'],
      ['', '']
    ];

    const frameworkWs = XLSX.utils.aoa_to_sheet(frameworkData);
    frameworkWs['!cols'] = [{ wch: 25 }, { wch: 50 }, { wch: 20 }];
    
    XLSX.utils.book_append_sheet(workbook, frameworkWs, 'RAID Framework');

    // Create Templates worksheet
    const templatesData = [
      ['RAID ITEM TEMPLATES', ''],
      ['', ''],
      ['Risk Item Template', ''],
      ['Field', 'Example', 'Guidelines'],
      ['Risk ID', 'R001', 'Sequential numbering within type'],
      ['Description', 'Key team member may leave during critical phase', 'Clear, specific, actionable'],
      ['Probability', 'Medium', 'Low/Medium/High based on likelihood'],
      ['Impact', 'High', 'Low/Medium/High/Critical based on consequences'],
      ['Risk Score', 'Medium-High', 'Combination of probability and impact'],
      ['Owner', 'Project Manager', 'Person responsible for managing the risk'],
      ['Mitigation', 'Cross-training, retention initiatives', 'Specific actions to reduce probability/impact'],
      ['', ''],
      ['Assumption Item Template', ''],
      ['Field', 'Example', 'Guidelines'],
      ['Assumption ID', 'A001', 'Sequential numbering within type'],
      ['Description', 'Third-party API will remain stable', 'Clear statement of what is assumed'],
      ['Impact if False', 'Medium', 'Impact if assumption proves incorrect'],
      ['Validation Method', 'Regular monitoring', 'How assumption will be validated'],
      ['Owner', 'Technical Lead', 'Person responsible for validation'],
      ['Validation Evidence', 'API health checks', 'Evidence supporting the assumption'],
      ['', ''],
      ['Issue Item Template', ''],
      ['Field', 'Example', 'Guidelines'],
      ['Issue ID', 'I001', 'Sequential numbering within type'],
      ['Description', 'Database performance degradation', 'Clear problem statement'],
      ['Impact', 'High', 'Current impact on project objectives'],
      ['Priority', 'High', 'Urgency of resolution required'],
      ['Owner', 'DevOps Engineer', 'Person responsible for resolution'],
      ['Root Cause', 'Insufficient indexing', 'Underlying cause of the issue'],
      ['Resolution Plan', 'Database optimization, indexing', 'Specific steps to resolve'],
      ['', ''],
      ['Dependency Item Template', ''],
      ['Field', 'Example', 'Guidelines'],
      ['Dependency ID', 'D001', 'Sequential numbering within type'],
      ['Description', 'Legal approval for data processing', 'Clear dependency statement'],
      ['Impact', 'Critical', 'Impact of dependency not being met'],
      ['Type', 'External', 'Internal/External classification'],
      ['Owner', 'Business Analyst', 'Person managing the dependency'],
      ['Dependency Owner', 'Legal Department', 'Person/team who controls the dependency'],
      ['Escalation Path', 'Executive Sponsor', 'Who to escalate to if blocked'],
      ['', ''],
      ['Action Item Template', ''],
      ['Field', 'Example', 'Guidelines'],
      ['Action ID', 'A001', 'Sequential numbering for actions'],
      ['Related RAID ID', 'R001', 'Link to parent RAID item'],
      ['Description', 'Complete cross-training documentation', 'Specific action to be taken'],
      ['Owner', 'Senior Developer', 'Person responsible for the action'],
      ['Due Date', '2025-01-05', 'Target completion date'],
      ['Progress %', '60%', 'Percentage completion'],
      ['', '']
    ];

    const templatesWs = XLSX.utils.aoa_to_sheet(templatesData);
    templatesWs['!cols'] = [{ wch: 20 }, { wch: 35 }, { wch: 40 }];
    
    XLSX.utils.book_append_sheet(workbook, templatesWs, 'Item Templates');

    // Generate and download file
    const fileName = 'RAID_Log_Template.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  const getRaidStats = () => {
    return {
      risks: raidItems.filter(item => item.type === 'Risk').length,
      assumptions: raidItems.filter(item => item.type === 'Assumption').length,
      issues: raidItems.filter(item => item.type === 'Issue').length,
      dependencies: raidItems.filter(item => item.type === 'Dependency').length,
      highCritical: raidItems.filter(item => item.impact === 'High' || item.impact === 'Critical').length,
      escalated: raidItems.filter(item => item.status === 'Escalated').length
    };
  };

  const stats = getRaidStats();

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
                  RAID Log
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Comprehensive RAID log for tracking Risks, Assumptions, Issues, and Dependencies. 
                  Manage project uncertainties with structured assessment, mitigation strategies, and action plans.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">RAID Management</div>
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

      {/* Template Preview */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            
            {/* Controls */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-700">RAID Overview</h2>
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      Risks: {stats.risks}
                    </span>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      Assumptions: {stats.assumptions}
                    </span>
                    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                      Issues: {stats.issues}
                    </span>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      Dependencies: {stats.dependencies}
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

            {/* RAID Items Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {raidItems.map((item, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                        item.type === 'Risk' ? 'bg-red-600' :
                        item.type === 'Assumption' ? 'bg-blue-600' :
                        item.type === 'Issue' ? 'bg-orange-600' :
                        'bg-purple-600'
                      }`}>
                        {item.id}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{item.type}</h3>
                        <p className="text-sm text-gray-600">{item.owner}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        item.impact === 'Critical' ? 'bg-red-100 text-red-700' :
                        item.impact === 'High' ? 'bg-orange-100 text-orange-700' :
                        item.impact === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {item.impact}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        item.status === 'Open' ? 'bg-gray-100 text-gray-700' :
                        item.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                        item.status === 'Escalated' ? 'bg-red-100 text-red-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                  
                  {/* Description */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Description:</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                  
                  {/* Mitigation */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">
                      {item.type === 'Risk' ? 'Mitigation:' : 
                       item.type === 'Issue' ? 'Resolution:' : 
                       item.type === 'Assumption' ? 'Validation:' : 'Management:'}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.mitigation}</p>
                  </div>
                  
                  {/* Footer */}
                  <div className="flex justify-between items-center text-xs text-gray-500">
                    <span>Due: {item.dueDate}</span>
                    {item.probability && (
                      <span>Probability: {item.probability}</span>
                    )}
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
                    <Shield className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">RAID Tracking</h4>
                  <p className="text-sm text-gray-600">Comprehensive tracking of risks, assumptions, issues, and dependencies</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Risk Assessment</h4>
                  <p className="text-sm text-gray-600">Structured impact and probability assessment with risk scoring</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Progress Tracking</h4>
                  <p className="text-sm text-gray-600">Action items, mitigation strategies, and resolution progress</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Database className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Framework & KPIs</h4>
                  <p className="text-sm text-gray-600">Best practices framework with performance metrics and templates</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Master Risk Management?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> structured RAID management</span> and best practices framework.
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

export default RaidLogTemplate; 