import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Bug, Target, BarChart3, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface DefectItem {
  id: string;
  title: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  priority: 'Urgent' | 'High' | 'Medium' | 'Low';
  status: 'Open' | 'In Progress' | 'Fixed' | 'Closed' | 'Rejected' | 'Deferred';
  assignedTo: string;
  reportedBy: string;
  foundDate: string;
  environment: string;
  component: string;
  resolution?: string;
}

const DefectLogTemplate: React.FC = () => {
  const [defects, setDefects] = useState<DefectItem[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize defect data
    const defectData: DefectItem[] = [
      {
        id: "DEF001",
        title: "Login page crashes on invalid email format",
        severity: "Critical",
        priority: "Urgent",
        status: "Fixed",
        assignedTo: "Frontend Team",
        reportedBy: "QA Engineer",
        foundDate: "2024-12-20",
        environment: "UAT",
        component: "Authentication",
        resolution: "Input validation added for email format"
      },
      {
        id: "DEF002",
        title: "Payment gateway timeout not handled properly",
        severity: "High",
        priority: "High",
        status: "In Progress",
        assignedTo: "Backend Team",
        reportedBy: "Test Manager",
        foundDate: "2024-12-21",
        environment: "UAT",
        component: "Payment Processing",
        resolution: ""
      },
      {
        id: "DEF003",
        title: "Mobile menu not responsive on tablet devices",
        severity: "Medium",
        priority: "Medium",
        status: "Closed",
        assignedTo: "UI Team",
        reportedBy: "Mobile Tester",
        foundDate: "2024-12-19",
        environment: "DEV",
        component: "Navigation",
        resolution: "CSS media queries updated for tablet breakpoints"
      },
      {
        id: "DEF004",
        title: "Search results pagination missing",
        severity: "Medium",
        priority: "Medium",
        status: "Open",
        assignedTo: "Frontend Team",
        reportedBy: "UAT Tester",
        foundDate: "2024-12-22",
        environment: "UAT",
        component: "Search",
        resolution: ""
      },
      {
        id: "DEF005",
        title: "Minor spelling error in confirmation message",
        severity: "Low",
        priority: "Low",
        status: "Closed",
        assignedTo: "Content Team",
        reportedBy: "Business User",
        foundDate: "2024-12-18",
        environment: "UAT",
        component: "Messaging",
        resolution: "Text content updated"
      },
      {
        id: "DEF006",
        title: "Database connection pool exhaustion",
        severity: "Critical",
        priority: "Urgent",
        status: "Fixed",
        assignedTo: "DevOps Team",
        reportedBy: "Performance Tester",
        foundDate: "2024-12-23",
        environment: "PROD",
        component: "Database",
        resolution: "Connection pool size increased and monitoring added"
      }
    ];

    setDefects(defectData);
  }, []);

  const downloadExcel = () => {
    const workbook = XLSX.utils.book_new();
    
    const wsData = [
      ['DEFECT LOG & BUG TRACKER', '', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      ['PROJECT INFORMATION', '', '', '', '', '', '', '', '', ''],
      ['Project Name:', 'E-commerce Platform Enhancement', '', '', '', '', '', '', '', ''],
      ['Release Version:', '2.1.0', '', '', '', '', '', '', '', ''],
      ['Test Manager:', 'Alex Johnson', '', '', '', '', '', '', '', ''],
      ['Last Updated:', 'December 23, 2024', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      ['DEFECT SUMMARY', '', '', '', '', '', '', '', '', ''],
      ['Status', 'Count', 'Percentage', '', '', '', '', '', '', ''],
      ['Open', '1', '17%', '', '', '', '', '', '', ''],
      ['In Progress', '1', '17%', '', '', '', '', '', '', ''],
      ['Fixed', '2', '33%', '', '', '', '', '', '', ''],
      ['Closed', '2', '33%', '', '', '', '', '', '', ''],
      ['TOTAL', '6', '100%', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', ''],
      ['DETAILED DEFECT LOG', '', '', '', '', '', '', '', '', ''],
      ['Defect ID', 'Title', 'Severity', 'Priority', 'Status', 'Assigned To', 'Reporter', 'Found Date', 'Environment', 'Component'],
      ...defects.map(d => [d.id, d.title, d.severity, d.priority, d.status, d.assignedTo, d.reportedBy, d.foundDate, d.environment, d.component])
    ];

    const ws = XLSX.utils.aoa_to_sheet(wsData);
    ws['!cols'] = [
      { wch: 10 }, { wch: 40 }, { wch: 10 }, { wch: 10 }, { wch: 12 }, 
      { wch: 15 }, { wch: 15 }, { wch: 12 }, { wch: 12 }, { wch: 15 }
    ];

    XLSX.utils.book_append_sheet(workbook, ws, 'Defect Log');

    const frameworkData = [
      ['DEFECT MANAGEMENT FRAMEWORK', ''],
      ['', ''],
      ['Severity Levels', ''],
      ['Level', 'Description', 'Example'],
      ['Critical', 'System crash or data loss', 'Application crashes on login'],
      ['High', 'Major functionality broken', 'Payment processing fails'],
      ['Medium', 'Minor functionality issues', 'UI layout problems'],
      ['Low', 'Cosmetic or documentation issues', 'Spelling errors'],
      ['', ''],
      ['Priority Levels', ''],
      ['Level', 'Description', 'Response Time'],
      ['Urgent', 'Immediate fix required', 'Within 2 hours'],
      ['High', 'Fix within current sprint', 'Within 24 hours'],
      ['Medium', 'Fix in next sprint', 'Within 1 week'],
      ['Low', 'Fix when convenient', 'Within 1 month'],
      ['', ''],
      ['Best Practices', ''],
      ['Practice', 'Description'],
      ['Clear Descriptions', 'Write clear, reproducible defect descriptions'],
      ['Proper Classification', 'Classify severity and priority correctly'],
      ['Regular Updates', 'Update defect status and progress regularly'],
      ['Root Cause Analysis', 'Perform RCA for critical and high defects'],
      ['Verification', 'Verify fixes before closing defects'],
      ['', '']
    ];

    const frameworkWs = XLSX.utils.aoa_to_sheet(frameworkData);
    frameworkWs['!cols'] = [{ wch: 25 }, { wch: 50 }, { wch: 25 }];
    XLSX.utils.book_append_sheet(workbook, frameworkWs, 'Defect Framework');

    const templatesData = [
      ['DEFECT REPORT TEMPLATES', ''],
      ['', ''],
      ['Standard Defect Template', ''],
      ['Field', 'Description', 'Example'],
      ['Defect ID', 'Unique identifier', 'DEF001'],
      ['Title', 'Brief summary of the issue', 'Login page crashes on invalid email'],
      ['Description', 'Detailed description with steps', 'When entering invalid email format...'],
      ['Severity', 'Impact level', 'Critical/High/Medium/Low'],
      ['Priority', 'Urgency level', 'Urgent/High/Medium/Low'],
      ['Environment', 'Where found', 'DEV/UAT/PROD'],
      ['Component', 'Affected system component', 'Authentication/Payment/UI'],
      ['Steps to Reproduce', 'How to recreate the issue', '1. Navigate to... 2. Enter...'],
      ['Expected Result', 'What should happen', 'User should see error message'],
      ['Actual Result', 'What actually happens', 'Application crashes'],
      ['', '']
    ];

    const templatesWs = XLSX.utils.aoa_to_sheet(templatesData);
    templatesWs['!cols'] = [{ wch: 20 }, { wch: 35 }, { wch: 40 }];
    XLSX.utils.book_append_sheet(workbook, templatesWs, 'Defect Templates');

    const fileName = 'Defect_Log_Template.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  const getDefectStats = () => {
    return {
      open: defects.filter(d => d.status === 'Open').length,
      inProgress: defects.filter(d => d.status === 'In Progress').length,
      fixed: defects.filter(d => d.status === 'Fixed').length,
      closed: defects.filter(d => d.status === 'Closed').length,
      critical: defects.filter(d => d.severity === 'Critical').length,
      high: defects.filter(d => d.severity === 'High').length
    };
  };

  const stats = getDefectStats();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-600 to-accent-600 text-white py-20 pt-32">
        <div className="container">
          <div className="max-w-6xl mx-auto">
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
                  <Bug className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Defect Log
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Track bugs, defects, and their resolution status throughout the project lifecycle. 
                  Manage defect severity classification, priority levels, and resolution workflow with comprehensive reporting.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Quality Tracking</div>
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
                    <div className="text-white">Bug Tracking</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Bug className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Defect Overview</h2>
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      Open: {stats.open}
                    </span>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      In Progress: {stats.inProgress}
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      Fixed: {stats.fixed}
                    </span>
                    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                      Critical: {stats.critical}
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

            {/* Defect Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {defects.map((defect, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                        defect.severity === 'Critical' ? 'bg-red-600' :
                        defect.severity === 'High' ? 'bg-orange-600' :
                        defect.severity === 'Medium' ? 'bg-yellow-600' :
                        'bg-green-600'
                      }`}>
                        {defect.id.replace('DEF', '')}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{defect.id}</h3>
                        <p className="text-sm text-gray-600">{defect.component}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        defect.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                        defect.severity === 'High' ? 'bg-orange-100 text-orange-700' :
                        defect.severity === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {defect.severity}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        defect.status === 'Open' ? 'bg-gray-100 text-gray-700' :
                        defect.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                        defect.status === 'Fixed' ? 'bg-orange-100 text-orange-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {defect.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Issue:</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{defect.title}</p>
                  </div>
                  
                  {defect.resolution && (
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Resolution:</h4>
                      <p className="text-sm text-gray-600 leading-relaxed">{defect.resolution}</p>
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <div>Assigned: {defect.assignedTo}</div>
                    <div>Found: {defect.foundDate}</div>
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
                    <Bug className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Defect Tracking</h4>
                  <p className="text-sm text-gray-600">Comprehensive bug and defect lifecycle management</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Severity Classification</h4>
                  <p className="text-sm text-gray-600">Structured severity and priority classification system</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Resolution Workflow</h4>
                  <p className="text-sm text-gray-600">Complete defect resolution and verification process</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <BarChart3 className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Quality Metrics</h4>
                  <p className="text-sm text-gray-600">Defect metrics and quality reporting framework</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Track Quality Issues?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> defect management</span> and quality tracking tools.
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

export default DefectLogTemplate; 