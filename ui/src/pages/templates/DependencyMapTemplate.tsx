import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, GitBranch, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface Dependency {
  id: string;
  name: string;
  type: string;
  dependsOn: string;
  impact: string;
  status: string;
  owner: string;
  riskLevel: string;
}

const DependencyMapTemplate: React.FC = () => {
  const [dependencies, setDependencies] = useState<Dependency[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize dependency data
    const dependencyData: Dependency[] = [
      {
        id: "DEP-001",
        name: "Requirements Approval",
        type: "Internal",
        dependsOn: "Stakeholder Review",
        impact: "High",
        status: "Pending",
        owner: "Business Analyst",
        riskLevel: "Medium"
      },
      {
        id: "DEP-002",
        name: "Infrastructure Setup",
        type: "Technical",
        dependsOn: "Budget Approval",
        impact: "High",
        status: "In Progress",
        owner: "DevOps Team",
        riskLevel: "Low"
      },
      {
        id: "DEP-003",
        name: "Third-Party API Access",
        type: "External",
        dependsOn: "Vendor Contract",
        impact: "Medium",
        status: "Blocked",
        owner: "Integration Lead",
        riskLevel: "High"
      },
      {
        id: "DEP-004",
        name: "Database Migration",
        type: "Technical",
        dependsOn: "Infrastructure Setup",
        impact: "High",
        status: "Planned",
        owner: "Database Admin",
        riskLevel: "Medium"
      },
      {
        id: "DEP-005",
        name: "Security Audit",
        type: "Compliance",
        dependsOn: "System Design",
        impact: "Medium",
        status: "Planned",
        owner: "Security Team",
        riskLevel: "Low"
      },
      {
        id: "DEP-006",
        name: "User Training Materials",
        type: "Resource",
        dependsOn: "UI Design Complete",
        impact: "Medium",
        status: "Planned",
        owner: "Training Team",
        riskLevel: "Low"
      }
    ];

    setDependencies(dependencyData);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const wb = XLSX.utils.book_new();

    // Dependency Map Overview Worksheet
    const dependencyData = [
      ['DEPENDENCY MAP TEMPLATE'],
      [''],
      ['Project Information'],
      ['Project Name:', '[Enter Project Name]'],
      ['Project Manager:', '[Enter PM Name]'],
      ['Analysis Date:', '[Enter Date]'],
      ['Last Updated:', '[Enter Date]'],
      ['Total Dependencies:', dependencies.length.toString()],
      [''],
      ['Dependency Matrix'],
      ['Dependency ID', 'Dependency Name', 'Type', 'Depends On', 'Impact Level', 'Status', 'Owner', 'Risk Level', 'Target Date', 'Actual Date', 'Comments'],
      ...dependencies.map(dep => [
        dep.id,
        dep.name,
        dep.type,
        dep.dependsOn,
        dep.impact,
        dep.status,
        dep.owner,
        dep.riskLevel,
        '[Target Date]',
        '[Actual Date]',
        '[Comments]'
      ]),
      [''],
      ['Dependency Types'],
      ['Type', 'Count', 'High Risk', 'Medium Risk', 'Low Risk'],
      ['Internal', '2', '0', '1', '1'],
      ['External', '1', '1', '0', '0'],
      ['Technical', '2', '0', '2', '0'],
      ['Resource', '1', '0', '0', '1'],
      ['Compliance', '1', '0', '0', '1'],
      [''],
      ['Impact Analysis'],
      ['Impact Level', 'Count', 'Percentage', 'Critical Path Items'],
      ['High', '3', '50%', 'Requirements Approval, Infrastructure Setup, Database Migration'],
      ['Medium', '3', '50%', 'Third-Party API Access, Security Audit, User Training Materials'],
      ['Low', '0', '0%', 'None'],
      [''],
      ['Status Summary'],
      ['Status', 'Count', 'Percentage', 'Action Required'],
      ['Pending', '1', '17%', 'Follow up with stakeholders'],
      ['In Progress', '1', '17%', 'Monitor progress'],
      ['Blocked', '1', '17%', 'Immediate escalation needed'],
      ['Planned', '3', '50%', 'Schedule and assign resources'],
      ['Complete', '0', '0%', 'None'],
      [''],
      ['Risk Assessment'],
      ['Risk Level', 'Count', 'Mitigation Strategy'],
      ['High', '1', 'Escalate to management, develop contingency plan'],
      ['Medium', '2', 'Regular monitoring, alternative solutions ready'],
      ['Low', '3', 'Standard monitoring, periodic check-ins']
    ];

    const dependencyWS = XLSX.utils.aoa_to_sheet(dependencyData);
    
    // Set column widths
    dependencyWS['!cols'] = [
      { width: 15 }, // ID
      { width: 25 }, // Name
      { width: 12 }, // Type
      { width: 20 }, // Depends On
      { width: 12 }, // Impact
      { width: 12 }, // Status
      { width: 15 }, // Owner
      { width: 12 }, // Risk Level
      { width: 12 }, // Target Date
      { width: 12 }, // Actual Date
      { width: 25 }  // Comments
    ];

    XLSX.utils.book_append_sheet(wb, dependencyWS, 'Dependency Map');

    // Network Analysis Worksheet
    const networkData = [
      ['DEPENDENCY NETWORK ANALYSIS'],
      [''],
      ['Instructions: Use this worksheet to map dependency relationships and identify critical paths'],
      [''],
      ['Network Relationships'],
      ['Parent Task', 'Child Task', 'Relationship Type', 'Lead/Lag Time', 'Critical Path?'],
      ['Project Initiation', 'Requirements Gathering', 'Finish-to-Start', '0 days', 'Yes'],
      ['Requirements Gathering', 'Requirements Approval', 'Finish-to-Start', '0 days', 'Yes'],
      ['Requirements Approval', 'System Design', 'Finish-to-Start', '0 days', 'Yes'],
      ['Budget Approval', 'Infrastructure Setup', 'Finish-to-Start', '0 days', 'Yes'],
      ['Infrastructure Setup', 'Database Migration', 'Finish-to-Start', '0 days', 'Yes'],
      ['System Design', 'Security Audit', 'Finish-to-Start', '5 days', 'No'],
      ['UI Design Complete', 'User Training Materials', 'Finish-to-Start', '0 days', 'No'],
      ['Vendor Contract', 'Third-Party API Access', 'Finish-to-Start', '0 days', 'Yes'],
      [''],
      ['Critical Path Analysis'],
      ['Sequence', 'Activity', 'Duration (Days)', 'Early Start', 'Early Finish', 'Late Start', 'Late Finish', 'Float'],
      ['1', 'Project Initiation', '5', '1', '5', '1', '5', '0'],
      ['2', 'Requirements Gathering', '10', '6', '15', '6', '15', '0'],
      ['3', 'Requirements Approval', '3', '16', '18', '16', '18', '0'],
      ['4', 'System Design', '15', '19', '33', '19', '33', '0'],
      ['5', 'Infrastructure Setup', '10', '19', '28', '19', '28', '0'],
      ['6', 'Database Migration', '7', '29', '35', '29', '35', '0'],
      ['7', 'Development Phase', '30', '36', '65', '36', '65', '0'],
      [''],
      ['Dependency Chain Impact'],
      ['Chain ID', 'Chain Description', 'Total Duration', 'Risk Level', 'Mitigation Plan'],
      ['CHAIN-001', 'Requirements → Design → Development', '45 days', 'High', 'Parallel design work, early stakeholder engagement'],
      ['CHAIN-002', 'Budget → Infrastructure → Migration', '22 days', 'Medium', 'Pre-approved infrastructure templates'],
      ['CHAIN-003', 'Contract → API → Integration', '15 days', 'High', 'Alternative API providers, mock services'],
      ['CHAIN-004', 'Design → Security → Compliance', '25 days', 'Low', 'Early security consultation'],
      [''],
      ['Bottleneck Analysis'],
      ['Resource/Activity', 'Dependencies Count', 'Impact Score', 'Bottleneck Risk', 'Recommended Action'],
      ['Requirements Approval', '3', '9', 'High', 'Dedicated approval process, clear criteria'],
      ['Infrastructure Team', '2', '7', 'Medium', 'Cross-training, additional resources'],
      ['Vendor Management', '1', '8', 'High', 'Alternative vendors, service level agreements'],
      ['Security Team', '1', '4', 'Low', 'Early engagement, parallel reviews'],
      ['Training Team', '1', '3', 'Low', 'Standard monitoring'],
      [''],
      ['Contingency Planning'],
      ['Dependency', 'Primary Plan', 'Contingency Option A', 'Contingency Option B', 'Trigger Criteria'],
      ['Third-Party API', 'Vendor A Integration', 'Vendor B Integration', 'Build Internal API', 'Contract failure or delays >2 weeks'],
      ['Infrastructure Setup', 'Cloud Provider A', 'Cloud Provider B', 'On-premise fallback', 'Service unavailability >1 week'],
      ['Requirements Approval', 'Full approval process', 'Phased approval', 'MVP approach', 'Stakeholder unavailability >1 week'],
      ['Security Audit', 'External auditor', 'Internal security team', 'Automated security tools', 'Auditor unavailability']
    ];

    const networkWS = XLSX.utils.aoa_to_sheet(networkData);
    networkWS['!cols'] = [
      { width: 20 }, // Parent/Chain/Resource
      { width: 20 }, // Child/Description/Activity
      { width: 15 }, // Type/Duration/Count
      { width: 15 }, // Lead/Risk/Score
      { width: 15 }, // Critical/Mitigation/Risk
      { width: 25 }, // Additional columns
      { width: 12 },
      { width: 12 },
      { width: 12 }
    ];

    XLSX.utils.book_append_sheet(wb, networkWS, 'Network Analysis');

    // Action Plan Worksheet
    const actionData = [
      ['DEPENDENCY ACTION PLAN'],
      [''],
      ['Immediate Actions (Next 7 Days)'],
      ['Priority', 'Action Item', 'Dependency', 'Owner', 'Due Date', 'Status', 'Notes'],
      ['High', 'Escalate vendor contract issue', 'Third-Party API Access', 'Project Manager', '[Date]', 'Open', 'Legal team involved'],
      ['High', 'Schedule stakeholder approval meeting', 'Requirements Approval', 'Business Analyst', '[Date]', 'Open', 'Need 3 key stakeholders'],
      ['Medium', 'Finalize infrastructure specifications', 'Infrastructure Setup', 'DevOps Lead', '[Date]', 'In Progress', '80% complete'],
      [''],
      ['Short-term Actions (Next 30 Days)'],
      ['Priority', 'Action Item', 'Dependency', 'Owner', 'Due Date', 'Status', 'Notes'],
      ['High', 'Complete database migration plan', 'Database Migration', 'DBA', '[Date]', 'Planned', 'Awaiting infrastructure'],
      ['Medium', 'Conduct security requirements review', 'Security Audit', 'Security Lead', '[Date]', 'Planned', 'Schedule after design'],
      ['Medium', 'Develop training content outline', 'User Training Materials', 'Training Manager', '[Date]', 'Planned', 'UI mockups needed'],
      ['Low', 'Setup monitoring and alerting', 'System Monitoring', 'DevOps Team', '[Date]', 'Planned', 'Post-deployment task'],
      [''],
      ['Long-term Actions (Next 90 Days)'],
      ['Priority', 'Action Item', 'Dependency', 'Owner', 'Due Date', 'Status', 'Notes'],
      ['Medium', 'Conduct post-implementation review', 'Lessons Learned', 'Project Manager', '[Date]', 'Planned', 'End of project'],
      ['Low', 'Optimize dependency processes', 'Process Improvement', 'Process Owner', '[Date]', 'Planned', 'Based on lessons learned'],
      [''],
      ['Communication Plan'],
      ['Frequency', 'Meeting Type', 'Participants', 'Purpose', 'Dependency Focus'],
      ['Daily', 'Standup', 'Core Team', 'Progress updates', 'Blocked dependencies'],
      ['Weekly', 'Dependency Review', 'Team Leads', 'Status and risks', 'All active dependencies'],
      ['Bi-weekly', 'Stakeholder Update', 'Stakeholders', 'Executive summary', 'Critical path dependencies'],
      ['Monthly', 'Vendor Review', 'Vendor + PM', 'Relationship management', 'External dependencies'],
      [''],
      ['Escalation Matrix'],
      ['Issue Level', 'Timeframe', 'Escalation Path', 'Decision Authority', 'Communication Method'],
      ['Level 1', 'Immediate', 'Team Lead', 'Technical decisions', 'Direct communication'],
      ['Level 2', '24 hours', 'Project Manager', 'Resource allocation', 'Email + Meeting'],
      ['Level 3', '48 hours', 'Project Sponsor', 'Budget/scope changes', 'Formal meeting'],
      ['Level 4', '72 hours', 'Executive Sponsor', 'Strategic decisions', 'Executive briefing'],
      [''],
      ['Success Metrics'],
      ['Metric', 'Current', 'Target', 'Measurement Method', 'Review Frequency'],
      ['Dependency Resolution Time', '[X] days avg', '<5 days avg', 'Time tracking', 'Weekly'],
      ['Blocked Dependencies', '[X]', '<2', 'Count tracking', 'Daily'],
      ['Critical Path Delays', '[X] days', '0 days', 'Schedule variance', 'Weekly'],
      ['Stakeholder Response Time', '[X] days', '<2 days', 'Communication log', 'Weekly']
    ];

    const actionWS = XLSX.utils.aoa_to_sheet(actionData);
    actionWS['!cols'] = [
      { width: 15 }, // Priority/Frequency/Issue Level
      { width: 30 }, // Action/Meeting/Timeframe
      { width: 20 }, // Dependency/Participants/Path
      { width: 15 }, // Owner/Purpose/Authority
      { width: 12 }, // Due Date/Focus/Method
      { width: 12 }, // Status/additional
      { width: 25 }  // Notes/additional
    ];

    XLSX.utils.book_append_sheet(wb, actionWS, 'Action Plan');

    // Download file
    XLSX.writeFile(wb, 'Dependency_Map_Template.xlsx');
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
                  <GitBranch className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Dependency Map
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Visualize and manage project dependencies and their relationships with impact analysis and mitigation strategies. 
                  Identify critical paths and bottlenecks to ensure smooth project execution.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Dependency Map</div>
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
                <GitBranch className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Project Dependencies</h2>
                  <span className="bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-medium">
                    {dependencies.length} Dependencies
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

            {/* Dependencies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {dependencies.map((dependency, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                        dependency.riskLevel === 'High' ? 'bg-red-600' : 
                        dependency.riskLevel === 'Medium' ? 'bg-yellow-600' : 'bg-green-600'
                      }`}>
                        {dependency.id.split('-')[1]}
                      </div>
                      <div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          dependency.status === 'Blocked' ? 'bg-red-100 text-red-700' :
                          dependency.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                          dependency.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {dependency.status}
                        </span>
                      </div>
                    </div>
                    <div className={`text-xs px-2 py-1 rounded ${
                      dependency.impact === 'High' ? 'bg-red-100 text-red-700' :
                      dependency.impact === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {dependency.impact} Impact
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{dependency.name}</h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div><strong>Type:</strong> {dependency.type}</div>
                    <div><strong>Depends On:</strong> {dependency.dependsOn}</div>
                    <div><strong>Owner:</strong> {dependency.owner}</div>
                    <div><strong>Risk Level:</strong> <span className={
                      dependency.riskLevel === 'High' ? 'text-red-600' :
                      dependency.riskLevel === 'Medium' ? 'text-yellow-600' :
                      'text-green-600'
                    }>{dependency.riskLevel}</span></div>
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
                  <h4 className="font-semibold text-gray-900 mb-2">Dependency Mapping</h4>
                  <p className="text-sm text-gray-600">Visual mapping of all project dependencies and relationships</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Impact Analysis</h4>
                  <p className="text-sm text-gray-600">Analyze impact levels and critical path dependencies</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <AlertCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Risk Assessment</h4>
                  <p className="text-sm text-gray-600">Risk evaluation and mitigation strategy planning</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Award className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Action Planning</h4>
                  <p className="text-sm text-gray-600">Comprehensive action plans and escalation procedures</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Map Your Dependencies?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> network analysis</span> and action planning.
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

export default DependencyMapTemplate; 