import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, Rocket, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface Release {
  id: string;
  name: string;
  version: string;
  environment: string;
  status: string;
  plannedDate: string;
  features: string;
  owner: string;
  riskLevel: string;
}

const ReleasePlanningTemplate: React.FC = () => {
  const [releases, setReleases] = useState<Release[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize release data
    const releaseData: Release[] = [
      {
        id: "REL-001",
        name: "Sprint 1 Release",
        version: "v1.1.0",
        environment: "Development",
        status: "In Progress",
        plannedDate: "Week 2",
        features: "User Authentication, Basic UI",
        owner: "Dev Team",
        riskLevel: "Low"
      },
      {
        id: "REL-002",
        name: "Alpha Release",
        version: "v1.2.0",
        environment: "UAT",
        status: "Planned",
        plannedDate: "Week 6",
        features: "Core Functionality, API Integration",
        owner: "QA Team",
        riskLevel: "Medium"
      },
      {
        id: "REL-003",
        name: "Beta Release",
        version: "v1.3.0",
        environment: "UAT",
        status: "Planned",
        plannedDate: "Week 10",
        features: "Advanced Features, Performance Optimization",
        owner: "QA Team",
        riskLevel: "Medium"
      },
      {
        id: "REL-004",
        name: "Production Release",
        version: "v1.0.0",
        environment: "Production",
        status: "Planned",
        plannedDate: "Week 14",
        features: "Full Feature Set, Production Ready",
        owner: "DevOps Team",
        riskLevel: "High"
      },
      {
        id: "REL-005",
        name: "Patch Release",
        version: "v1.0.1",
        environment: "Production",
        status: "Planned",
        plannedDate: "Week 16",
        features: "Bug Fixes, Minor Enhancements",
        owner: "DevOps Team",
        riskLevel: "Low"
      },
      {
        id: "REL-006",
        name: "Feature Release",
        version: "v1.1.0",
        environment: "Production",
        status: "Planned",
        plannedDate: "Week 20",
        features: "New Feature Set, UI Improvements",
        owner: "DevOps Team",
        riskLevel: "Medium"
      }
    ];

    setReleases(releaseData);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const wb = XLSX.utils.book_new();

    // Release Plan Overview Worksheet
    const releaseData = [
      ['RELEASE PLANNING TEMPLATE'],
      [''],
      ['Project Information'],
      ['Project Name:', '[Enter Project Name]'],
      ['Project Manager:', '[Enter PM Name]'],
      ['Release Manager:', '[Enter Release Manager]'],
      ['Planning Date:', '[Enter Date]'],
      ['Last Updated:', '[Enter Date]'],
      ['Total Releases:', releases.length.toString()],
      [''],
      ['Release Schedule'],
      ['Release ID', 'Release Name', 'Version', 'Environment', 'Planned Date', 'Actual Date', 'Status', 'Features/Scope', 'Owner', 'Risk Level', 'Dependencies', 'Approval Status'],
      ...releases.map(rel => [
        rel.id,
        rel.name,
        rel.version,
        rel.environment,
        rel.plannedDate,
        '[Actual Date]',
        rel.status,
        rel.features,
        rel.owner,
        rel.riskLevel,
        '[Dependencies]',
        '[Approval Status]'
      ]),
      [''],
      ['Environment Summary'],
      ['Environment', 'Releases Planned', 'In Progress', 'Completed', 'Next Release Date'],
      ['Development', '1', '1', '0', 'Week 2'],
      ['UAT', '2', '0', '0', 'Week 6'],
      ['Production', '3', '0', '0', 'Week 14'],
      [''],
      ['Release Types'],
      ['Type', 'Count', 'Description', 'Typical Duration'],
      ['Major Release', '2', 'Significant feature additions', '8-12 weeks'],
      ['Minor Release', '2', 'Feature enhancements', '4-6 weeks'],
      ['Patch Release', '2', 'Bug fixes and hotfixes', '1-2 weeks'],
      [''],
      ['Risk Assessment'],
      ['Risk Level', 'Count', 'Mitigation Strategy', 'Escalation Required'],
      ['High', '1', 'Comprehensive testing, rollback plan', 'Yes'],
      ['Medium', '3', 'Enhanced monitoring, phased rollout', 'No'],
      ['Low', '2', 'Standard processes', 'No'],
      [''],
      ['Key Milestones'],
      ['Milestone', 'Target Date', 'Status', 'Dependencies', 'Critical Path'],
      ['Development Complete', 'Week 12', 'Planned', 'All features coded', 'Yes'],
      ['UAT Sign-off', 'Week 13', 'Planned', 'Testing complete', 'Yes'],
      ['Production Deployment', 'Week 14', 'Planned', 'UAT approval', 'Yes'],
      ['Go-Live Confirmation', 'Week 14', 'Planned', 'Deployment success', 'Yes'],
      [''],
      ['Feature Tracking'],
      ['Feature', 'Priority', 'Release Version', 'Development Status', 'Testing Status', 'Documentation Status'],
      ['User Authentication', 'High', 'v1.1.0', 'Complete', 'In Progress', 'Complete'],
      ['Basic UI', 'High', 'v1.1.0', 'Complete', 'In Progress', 'In Progress'],
      ['Core Functionality', 'High', 'v1.2.0', 'In Progress', 'Planned', 'Planned'],
      ['API Integration', 'High', 'v1.2.0', 'Planned', 'Planned', 'Planned'],
      ['Advanced Features', 'Medium', 'v1.3.0', 'Planned', 'Planned', 'Planned'],
      ['Performance Optimization', 'Medium', 'v1.3.0', 'Planned', 'Planned', 'Planned']
    ];

    const releaseWS = XLSX.utils.aoa_to_sheet(releaseData);
    
    // Set column widths
    releaseWS['!cols'] = [
      { width: 12 }, // ID
      { width: 20 }, // Name
      { width: 10 }, // Version
      { width: 12 }, // Environment
      { width: 12 }, // Date
      { width: 12 }, // Actual Date
      { width: 12 }, // Status
      { width: 30 }, // Features
      { width: 15 }, // Owner
      { width: 10 }, // Risk
      { width: 20 }, // Dependencies
      { width: 15 }  // Approval
    ];

    XLSX.utils.book_append_sheet(wb, releaseWS, 'Release Plan');

    // Deployment Checklist Worksheet
    const checklistData = [
      ['DEPLOYMENT CHECKLIST'],
      [''],
      ['Pre-Deployment Checklist'],
      ['Item', 'Responsible', 'Status', 'Due Date', 'Notes'],
      ['Code review completed', 'Dev Lead', 'Pending', '[Date]', 'All pull requests approved'],
      ['Unit tests passing', 'Developers', 'Pending', '[Date]', '100% test coverage'],
      ['Integration tests passing', 'QA Team', 'Pending', '[Date]', 'All scenarios covered'],
      ['Security scan completed', 'Security Team', 'Pending', '[Date]', 'No critical vulnerabilities'],
      ['Performance tests passed', 'QA Team', 'Pending', '[Date]', 'Meets SLA requirements'],
      ['Database migration scripts tested', 'DBA', 'Pending', '[Date]', 'Rollback scripts ready'],
      ['Configuration files updated', 'DevOps', 'Pending', '[Date]', 'All environments configured'],
      ['Documentation updated', 'Tech Writer', 'Pending', '[Date]', 'User and admin guides'],
      ['Release notes prepared', 'Product Manager', 'Pending', '[Date]', 'All stakeholders notified'],
      ['Rollback plan documented', 'Release Manager', 'Pending', '[Date]', 'Step-by-step procedures'],
      [''],
      ['Deployment Steps'],
      ['Step', 'Description', 'Responsible', 'Duration', 'Start Time', 'End Time', 'Status', 'Verification'],
      ['1', 'Backup current system', 'DBA', '30 min', '[Time]', '[Time]', 'Pending', 'Backup verification'],
      ['2', 'Stop application services', 'DevOps', '5 min', '[Time]', '[Time]', 'Pending', 'Service status check'],
      ['3', 'Deploy database changes', 'DBA', '15 min', '[Time]', '[Time]', 'Pending', 'Schema validation'],
      ['4', 'Deploy application code', 'DevOps', '20 min', '[Time]', '[Time]', 'Pending', 'Code deployment log'],
      ['5', 'Update configuration files', 'DevOps', '10 min', '[Time]', '[Time]', 'Pending', 'Config file validation'],
      ['6', 'Start application services', 'DevOps', '5 min', '[Time]', '[Time]', 'Pending', 'Service status check'],
      ['7', 'Run smoke tests', 'QA', '30 min', '[Time]', '[Time]', 'Pending', 'Critical path testing'],
      ['8', 'Update load balancer', 'DevOps', '10 min', '[Time]', '[Time]', 'Pending', 'Traffic routing check'],
      ['9', 'Monitor system health', 'DevOps', '60 min', '[Time]', '[Time]', 'Pending', 'Performance metrics'],
      ['10', 'Notify stakeholders', 'Release Manager', '5 min', '[Time]', '[Time]', 'Pending', 'Communication sent'],
      [''],
      ['Post-Deployment Checklist'],
      ['Item', 'Responsible', 'Status', 'Completed Date', 'Notes'],
      ['All services running', 'DevOps', 'Pending', '[Date]', 'Health check dashboard'],
      ['Performance metrics normal', 'DevOps', 'Pending', '[Date]', 'Within baseline parameters'],
      ['Error logs reviewed', 'Dev Team', 'Pending', '[Date]', 'No critical errors'],
      ['User acceptance testing', 'QA Team', 'Pending', '[Date]', 'Key workflows validated'],
      ['Security verification', 'Security Team', 'Pending', '[Date]', 'No security alerts'],
      ['Backup verification', 'DBA', 'Pending', '[Date]', 'Backup integrity confirmed'],
      ['Documentation published', 'Tech Writer', 'Pending', '[Date]', 'All docs updated'],
      ['Training materials updated', 'Training Team', 'Pending', '[Date]', 'User guides current'],
      ['Support team briefed', 'Support Manager', 'Pending', '[Date]', 'Known issues documented'],
      ['Go-live announcement', 'Product Manager', 'Pending', '[Date]', 'All users notified'],
      [''],
      ['Rollback Procedures'],
      ['Step', 'Action', 'Responsible', 'Trigger Criteria', 'Time Required'],
      ['1', 'Stop new deployments', 'Release Manager', 'Critical issues identified', '5 min'],
      ['2', 'Assess impact and scope', 'Tech Lead', 'System instability', '15 min'],
      ['3', 'Execute rollback decision', 'Release Manager', 'Go/no-go decision', '5 min'],
      ['4', 'Restore database backup', 'DBA', 'Data corruption', '30 min'],
      ['5', 'Deploy previous code version', 'DevOps', 'Application failure', '20 min'],
      ['6', 'Restart services', 'DevOps', 'Service restoration', '10 min'],
      ['7', 'Verify system stability', 'QA', 'System validation', '30 min'],
      ['8', 'Notify stakeholders', 'Release Manager', 'Communication required', '10 min'],
      [''],
      ['Environment Configuration'],
      ['Environment', 'URL', 'Database', 'Services', 'Monitoring', 'Backup Schedule'],
      ['Development', 'https://dev.app.com', 'dev_db', 'app-dev, api-dev', 'Basic', 'Daily'],
      ['UAT', 'https://uat.app.com', 'uat_db', 'app-uat, api-uat', 'Enhanced', 'Daily'],
      ['Production', 'https://app.com', 'prod_db', 'app-prod, api-prod', 'Full', 'Hourly'],
      [''],
      ['Success Criteria'],
      ['Metric', 'Target', 'Measurement', 'Current', 'Status'],
      ['Deployment Time', '<2 hours', 'Deployment duration', '[Current]', 'TBD'],
      ['Zero Downtime', '100%', 'Service availability', '[Current]', 'TBD'],
      ['Error Rate', '<0.1%', 'Application errors', '[Current]', 'TBD'],
      ['Performance', '<2s response', 'API response time', '[Current]', 'TBD'],
      ['User Satisfaction', '>90%', 'User feedback', '[Current]', 'TBD']
    ];

    const checklistWS = XLSX.utils.aoa_to_sheet(checklistData);
    checklistWS['!cols'] = [
      { width: 5 },  // Step
      { width: 25 }, // Item/Description
      { width: 15 }, // Responsible
      { width: 12 }, // Status/Duration
      { width: 12 }, // Date/Time
      { width: 12 }, // Additional time
      { width: 12 }, // Status
      { width: 25 }  // Notes/Verification
    ];

    XLSX.utils.book_append_sheet(wb, checklistWS, 'Deployment Checklist');

    // Release Calendar Worksheet
    const calendarData = [
      ['RELEASE CALENDAR'],
      [''],
      ['Monthly Release Schedule'],
      ['Month', 'Week 1', 'Week 2', 'Week 3', 'Week 4', 'Major Milestones'],
      ['January', 'Planning', 'Development', 'Development', 'Sprint 1 Release', 'Q1 Planning Complete'],
      ['February', 'Development', 'Development', 'Testing', 'Testing', 'Alpha Release Prep'],
      ['March', 'Testing', 'Alpha Release', 'Development', 'Development', 'Alpha Release'],
      ['April', 'Development', 'Testing', 'Beta Release', 'Production Prep', 'Beta Release'],
      ['May', 'Production Release', 'Monitoring', 'Patch Release', 'Next Phase Planning', 'Go-Live'],
      ['June', 'Enhancement Planning', 'Development', 'Development', 'Testing', 'Feature Release Prep'],
      [''],
      ['Release Windows'],
      ['Window', 'Day/Time', 'Duration', 'Environment', 'Approval Required', 'Blackout Dates'],
      ['Daily', 'Mon-Fri 10-12 PM', '2 hours', 'Development', 'Tech Lead', 'None'],
      ['Weekly', 'Friday 6-8 PM', '2 hours', 'UAT', 'QA Manager', 'End of month'],
      ['Bi-weekly', 'Saturday 2-6 AM', '4 hours', 'Production', 'Release Manager', 'Holidays, month-end'],
      ['Emergency', 'Any time', 'As needed', 'All', 'Executive Sponsor', 'Board meetings'],
      [''],
      ['Stakeholder Communication'],
      ['Event', 'Audience', 'Method', 'Timeline', 'Content', 'Owner'],
      ['Release Planning', 'Development Team', 'Meeting', '2 weeks before', 'Technical requirements', 'Tech Lead'],
      ['Go/No-Go Decision', 'Stakeholders', 'Email + Meeting', '1 week before', 'Readiness assessment', 'Release Manager'],
      ['Deployment Notification', 'All Users', 'Email + Portal', '1 day before', 'Downtime notification', 'Product Manager'],
      ['Release Announcement', 'All Users', 'Email + Portal', 'Day of release', 'New features', 'Product Manager'],
      ['Post-Release Update', 'Stakeholders', 'Email', '1 day after', 'Status and metrics', 'Release Manager'],
      [''],
      ['Version Control Strategy'],
      ['Branch Type', 'Purpose', 'Naming Convention', 'Merge Process', 'Protection Rules'],
      ['main', 'Production code', 'main', 'PR required', 'Protected, no direct commits'],
      ['develop', 'Integration branch', 'develop', 'PR required', 'Protected, automated tests'],
      ['feature', 'Feature development', 'feature/description', 'PR to develop', 'None'],
      ['release', 'Release preparation', 'release/version', 'PR to main', 'Protected after creation'],
      ['hotfix', 'Emergency fixes', 'hotfix/description', 'PR to main & develop', 'Fast-track approval'],
      [''],
      ['Quality Gates'],
      ['Gate', 'Criteria', 'Responsible', 'Tools', 'Pass Threshold'],
      ['Code Quality', 'Static analysis, coverage', 'Dev Team', 'SonarQube', '>80% coverage'],
      ['Security', 'Vulnerability scan', 'Security Team', 'OWASP ZAP', 'No high/critical'],
      ['Performance', 'Load testing', 'QA Team', 'JMeter', '<2s response time'],
      ['Functionality', 'Test execution', 'QA Team', 'TestRail', '>95% pass rate'],
      ['Business Approval', 'UAT sign-off', 'Business Users', 'Manual', '100% approval'],
      [''],
      ['Release Metrics'],
      ['Metric', 'Current Value', 'Target', 'Trend', 'Action Required'],
      ['Lead Time', '14 days', '<10 days', 'Improving', 'Continue optimization'],
      ['Deployment Frequency', '2 per month', '1 per week', 'Static', 'Increase automation'],
      ['Change Failure Rate', '5%', '<2%', 'Improving', 'Enhance testing'],
      ['Mean Time to Recovery', '4 hours', '<2 hours', 'Stable', 'Improve monitoring'],
      ['Release Success Rate', '90%', '>95%', 'Improving', 'Better planning']
    ];

    const calendarWS = XLSX.utils.aoa_to_sheet(calendarData);
    calendarWS['!cols'] = [
      { width: 15 }, // Month/Window/Event
      { width: 15 }, // Week/Day/Audience
      { width: 15 }, // Week/Duration/Method
      { width: 15 }, // Week/Environment/Timeline
      { width: 20 }, // Week/Approval/Content
      { width: 20 }  // Milestones/Blackout/Owner
    ];

    XLSX.utils.book_append_sheet(wb, calendarWS, 'Release Calendar');

    // Download file
    XLSX.writeFile(wb, 'Release_Planning_Template.xlsx');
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
                  <Rocket className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Release Planning
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Plan and track releases across development, UAT, and production environments with deployment checklists. 
                  Ensure smooth releases with comprehensive planning and risk management.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Release Planning</div>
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
                    <div className="text-white">DevOps & Deployment</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Rocket className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Release Schedule</h2>
                  <span className="bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-medium">
                    {releases.length} Releases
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

            {/* Releases Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {releases.map((release, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                        release.environment === 'Production' ? 'bg-red-600' : 
                        release.environment === 'UAT' ? 'bg-yellow-600' : 'bg-green-600'
                      }`}>
                        {release.version.replace('v', '')}
                      </div>
                      <div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          release.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                          release.status === 'Completed' ? 'bg-green-100 text-green-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {release.status}
                        </span>
                      </div>
                    </div>
                    <div className={`text-xs px-2 py-1 rounded ${
                      release.riskLevel === 'High' ? 'bg-red-100 text-red-700' :
                      release.riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {release.riskLevel} Risk
                    </div>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{release.name}</h3>
                  <div className="text-sm text-gray-600 space-y-1">
                    <div><strong>Version:</strong> {release.version}</div>
                    <div><strong>Environment:</strong> {release.environment}</div>
                    <div><strong>Planned Date:</strong> {release.plannedDate}</div>
                    <div><strong>Owner:</strong> {release.owner}</div>
                  </div>
                  <div className="mt-3 text-xs text-gray-500">
                    <strong>Features:</strong> {release.features}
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
                  <h4 className="font-semibold text-gray-900 mb-2">Release Planning</h4>
                  <p className="text-sm text-gray-600">Comprehensive release schedule with environment tracking</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <CheckCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Deployment Checklist</h4>
                  <p className="text-sm text-gray-600">Step-by-step deployment and rollback procedures</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Calendar className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Release Calendar</h4>
                  <p className="text-sm text-gray-600">Visual calendar with release windows and schedules</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Quality Gates</h4>
                  <p className="text-sm text-gray-600">Quality criteria and metrics tracking for releases</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Plan Your Releases?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> deployment checklists</span> and quality gates.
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

export default ReleasePlanningTemplate; 