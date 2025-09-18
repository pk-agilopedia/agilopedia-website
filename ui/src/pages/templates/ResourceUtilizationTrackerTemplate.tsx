import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, Users, TrendingUp, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface ResourceAllocation {
  resourceName: string;
  role: string;
  capacity: number;
  allocation: number;
  utilization: string;
  availability: string;
  projects: string[];
}

const ResourceUtilizationTrackerTemplate: React.FC = () => {
  const [resourceAllocations, setResourceAllocations] = useState<ResourceAllocation[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize resource utilization data
    const resourceData: ResourceAllocation[] = [
      {
        resourceName: "Sarah Johnson",
        role: "Senior Developer",
        capacity: 40,
        allocation: 36,
        utilization: "90%",
        availability: "Available",
        projects: ["Customer Portal", "API Migration"]
      },
      {
        resourceName: "Mike Chen",
        role: "Project Manager",
        capacity: 40,
        allocation: 32,
        utilization: "80%",
        availability: "Available",
        projects: ["Mobile App", "Data Migration"]
      },
      {
        resourceName: "Lisa Rodriguez",
        role: "QA Engineer",
        capacity: 40,
        allocation: 44,
        utilization: "110%",
        availability: "Overallocated",
        projects: ["Customer Portal", "Mobile App", "Testing Framework"]
      },
      {
        resourceName: "David Kim",
        role: "UI/UX Designer",
        capacity: 40,
        allocation: 28,
        utilization: "70%",
        availability: "Available",
        projects: ["Mobile App"]
      },
      {
        resourceName: "Emma Wilson",
        role: "DevOps Engineer",
        capacity: 40,
        allocation: 38,
        utilization: "95%",
        availability: "Fully Allocated",
        projects: ["Infrastructure", "Deployment"]
      },
      {
        resourceName: "Alex Thompson",
        role: "Business Analyst",
        capacity: 40,
        allocation: 20,
        utilization: "50%",
        availability: "Available",
        projects: ["Requirements Analysis"]
      }
    ];

    setResourceAllocations(resourceData);
  }, []);

  const downloadExcel = () => {
    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    
    // Create Resource Utilization Tracker worksheet
    const wsData = [
      // Header
      ['RESOURCE UTILIZATION TRACKER', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      
      // Instructions
      ['INSTRUCTIONS', '', '', '', '', '', '', ''],
      ['This template helps track team member allocation, capacity, and utilization rates', '', '', '', '', '', '', ''],
      ['• Capacity: Total available hours per week for each resource', '', '', '', '', '', '', ''],
      ['• Allocation: Current assigned hours across all projects', '', '', '', '', '', '', ''],
      ['• Utilization: Percentage of capacity currently allocated', '', '', '', '', '', '', ''],
      ['• Availability: Current status (Available, Fully Allocated, Overallocated)', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      
      // Resource Overview
      ['RESOURCE OVERVIEW', '', '', '', '', '', '', ''],
      ['Resource Name', 'Role', 'Capacity (hrs/week)', 'Allocation (hrs/week)', 'Utilization %', 'Availability Status', 'Primary Projects', 'Skills'],
      ['Sarah Johnson', 'Senior Developer', '40', '36', '90%', 'Available', 'Customer Portal, API Migration', 'React, Node.js, Python'],
      ['Mike Chen', 'Project Manager', '40', '32', '80%', 'Available', 'Mobile App, Data Migration', 'Agile, Scrum, Risk Management'],
      ['Lisa Rodriguez', 'QA Engineer', '40', '44', '110%', 'Overallocated', 'Customer Portal, Mobile App, Testing', 'Automation, Manual Testing, Selenium'],
      ['David Kim', 'UI/UX Designer', '40', '28', '70%', 'Available', 'Mobile App', 'Figma, Adobe XD, User Research'],
      ['Emma Wilson', 'DevOps Engineer', '40', '38', '95%', 'Fully Allocated', 'Infrastructure, Deployment', 'AWS, Docker, Kubernetes'],
      ['Alex Thompson', 'Business Analyst', '40', '20', '50%', 'Available', 'Requirements Analysis', 'Business Process, Documentation'],
      ['', '', '', '', '', '', '', ''],
      
      // Capacity Planning
      ['CAPACITY PLANNING', '', '', '', '', '', '', ''],
      ['Week Starting', 'Total Team Capacity', 'Total Allocation', 'Overall Utilization', 'Available Capacity', 'Overallocation', 'New Requests', 'Action Required'],
      ['Dec 23, 2024', '240', '218', '91%', '22', '4', '2', 'Reassign Lisa\'s workload'],
      ['Dec 30, 2024', '240', '200', '83%', '40', '0', '1', 'Can accommodate new work'],
      ['Jan 6, 2025', '240', '230', '96%', '10', '0', '3', 'At capacity - defer non-critical'],
      ['Jan 13, 2025', '240', '225', '94%', '15', '0', '2', 'Monitor closely'],
      ['', '', '', '', '', '', '', ''],
      
      // Project-Based Allocation
      ['PROJECT-BASED ALLOCATION', '', '', '', '', '', '', ''],
      ['Project Name', 'Project Manager', 'Team Size', 'Total Allocation', 'Start Date', 'End Date', 'Status', 'Priority'],
      ['Customer Portal Enhancement', 'Sarah Johnson', '4', '84 hrs/week', '2024-09-01', '2025-01-31', 'Active', 'High'],
      ['Mobile App Redesign', 'Mike Chen', '3', '72 hrs/week', '2024-10-15', '2025-03-15', 'Active', 'High'],
      ['Data Migration Project', 'Lisa Rodriguez', '2', '32 hrs/week', '2024-11-01', '2025-01-15', 'Active', 'Medium'],
      ['API Migration', 'Sarah Johnson', '2', '20 hrs/week', '2024-12-01', '2025-02-28', 'Planning', 'Medium'],
      ['Testing Framework', 'Lisa Rodriguez', '1', '10 hrs/week', '2024-12-15', '2025-03-01', 'Active', 'Low'],
      ['', '', '', '', '', '', '', ''],
      
      // Skill Matrix
      ['SKILL MATRIX', '', '', '', '', '', '', ''],
      ['Resource Name', 'Primary Skills', 'Secondary Skills', 'Certifications', 'Experience Level', 'Availability for Training', 'Preferred Projects', 'Career Goals'],
      ['Sarah Johnson', 'React, Node.js, Python', 'DevOps, Cloud Architecture', 'AWS Certified', 'Senior (5+ years)', 'Available evenings', 'Full-stack development', 'Technical Lead'],
      ['Mike Chen', 'Agile, Scrum, Risk Mgmt', 'Business Analysis, Finance', 'PMP, CSM', 'Senior (7+ years)', 'Weekends only', 'Large scale projects', 'Program Management'],
      ['Lisa Rodriguez', 'Test Automation, Selenium', 'Performance Testing, Security', 'ISTQB Advanced', 'Mid-level (4 years)', 'Available', 'Quality frameworks', 'QA Lead'],
      ['David Kim', 'UI/UX, Figma, User Research', 'Front-end development', 'Google UX Certificate', 'Mid-level (3 years)', 'Available', 'Design systems', 'Product Design'],
      ['Emma Wilson', 'AWS, Docker, Kubernetes', 'Monitoring, Security', 'AWS Solutions Architect', 'Senior (6+ years)', 'Limited availability', 'Cloud infrastructure', 'Cloud Architect'],
      ['Alex Thompson', 'Business Process, Documentation', 'Data Analysis, SQL', 'CBAP', 'Mid-level (4 years)', 'Available', 'Process improvement', 'Product Owner'],
      ['', '', '', '', '', '', '', ''],
      
      // Workload Balancing
      ['WORKLOAD BALANCING ANALYSIS', '', '', '', '', '', '', ''],
      ['Issue Type', 'Description', 'Affected Resources', 'Impact Level', 'Recommended Action', 'Timeline', 'Owner', 'Status'],
      ['Overallocation', 'Lisa Rodriguez at 110% capacity', 'Lisa Rodriguez', 'High', 'Redistribute testing tasks to external contractor', 'Immediate', 'Mike Chen', 'In Progress'],
      ['Underutilization', 'Alex Thompson at 50% capacity', 'Alex Thompson', 'Medium', 'Assign additional BA tasks from backlog', 'This week', 'Sarah Johnson', 'Planned'],
      ['Skill Gap', 'No backup for DevOps tasks', 'Emma Wilson', 'High', 'Cross-train Sarah in basic DevOps', '2 weeks', 'Emma Wilson', 'Not Started'],
      ['Holiday Coverage', 'Mike Chen vacation Dec 25-Jan 2', 'Mike Chen', 'Medium', 'Sarah to cover PM duties temporarily', 'Dec 25', 'Sarah Johnson', 'Planned'],
      ['', '', '', '', '', '', '', ''],
      
      // Forecasting
      ['RESOURCE FORECASTING', '', '', '', '', '', '', ''],
      ['Time Period', 'Planned Projects', 'Required FTE', 'Available FTE', 'Gap/Surplus', 'Hiring Needs', 'Training Needs', 'Risk Level'],
      ['Q1 2025', 'Portal, Mobile App, Migration', '6.5', '6.0', '-0.5 FTE', '1 Senior Developer', 'DevOps training', 'Medium'],
      ['Q2 2025', 'Mobile App, API Migration, Testing', '5.5', '6.0', '+0.5 FTE', 'None', 'API testing skills', 'Low'],
      ['Q3 2025', 'New CRM Project, Maintenance', '7.0', '6.0', '-1.0 FTE', '1 Full-stack Dev', 'CRM platform training', 'High'],
      ['Q4 2025', 'Performance optimization, Bug fixes', '4.5', '6.0', '+1.5 FTE', 'None', 'Performance tuning', 'Low'],
      ['', '', '', '', '', '', '', ''],
      
      // Utilization Metrics
      ['UTILIZATION METRICS', '', '', '', '', '', '', ''],
      ['Metric', 'Current Week', 'Last Week', 'Month Average', 'Quarter Average', 'Target', 'Variance', 'Trend'],
      ['Overall Team Utilization', '91%', '88%', '89%', '87%', '85%', '+4%', 'Increasing'],
      ['Billable Utilization', '78%', '75%', '76%', '74%', '75%', '+3%', 'Good'],
      ['Available Capacity (hrs)', '22', '28', '26', '31', '30', '-8 hrs', 'Declining'],
      ['Overallocation Incidents', '1', '2', '1.5', '1.2', '0', '+1', 'Stable'],
      ['Training Hours', '4', '6', '5', '8', '10', '-6 hrs', 'Below Target'],
      ['', '', '', '', '', '', '', ''],
      
      // Alerts and Actions
      ['ALERTS AND RECOMMENDED ACTIONS', '', '', '', '', '', '', ''],
      ['Alert Type', 'Resource/Project', 'Current Status', 'Risk Level', 'Recommended Action', 'Due Date', 'Assigned To', 'Notes'],
      ['Overallocation', 'Lisa Rodriguez', '110% utilized', 'High', 'Reduce allocation by 4 hours/week', '2024-12-24', 'Mike Chen', 'Negotiate with project sponsors'],
      ['Skill Shortage', 'DevOps Team', 'Single point of failure', 'High', 'Train backup resource in DevOps', '2025-01-15', 'Emma Wilson', 'Consider external training'],
      ['Underutilization', 'Alex Thompson', '50% utilized', 'Medium', 'Assign to upcoming CRM analysis', '2024-12-27', 'Sarah Johnson', 'Skills match well'],
      ['Vacation Coverage', 'Mike Chen', 'Vacation planned', 'Medium', 'Arrange PM coverage', '2024-12-20', 'Sarah Johnson', 'Handover documentation ready'],
      ['Budget Variance', 'External Contractor', 'Over hourly budget', 'Low', 'Review contractor usage', '2024-12-30', 'Finance Team', 'Monthly review scheduled'],
      ['', '', '', '', '', '', '', '']
    ];

    // Create worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(wsData);
    
    // Set column widths
    worksheet['!cols'] = [
      { width: 20 }, // Resource Name/Time Period
      { width: 25 }, // Role/Description
      { width: 15 }, // Capacity/Current Week
      { width: 15 }, // Allocation/Last Week
      { width: 12 }, // Utilization/Month Avg
      { width: 18 }, // Availability/Quarter Avg
      { width: 30 }, // Projects/Target
      { width: 25 }  // Skills/Variance
    ];
    
    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Resource Utilization');

    // Create Team Planning worksheet
    const planningData = [
      ['TEAM PLANNING & ALLOCATION FRAMEWORK', ''],
      ['', ''],
      ['Resource Planning Best Practices', ''],
      ['Practice', 'Description'],
      ['Capacity Planning', 'Plan for 80-85% utilization to allow for meetings, training, and unexpected work'],
      ['Skill Diversification', 'Ensure multiple team members can handle critical skills to avoid single points of failure'],
      ['Cross-Training', 'Regularly cross-train team members to increase flexibility and reduce dependencies'],
      ['Buffer Time', 'Include 15-20% buffer time for unexpected work, bug fixes, and support activities'],
      ['Regular Reviews', 'Conduct weekly utilization reviews and monthly capacity planning sessions'],
      ['', ''],
      ['Utilization Targets by Role', ''],
      ['Role', 'Target Utilization', 'Rationale'],
      ['Senior Developer', '85-90%', 'High-value work, some mentoring time needed'],
      ['Junior Developer', '75-80%', 'Learning time and pair programming included'],
      ['Project Manager', '80-85%', 'Planning, meetings, and stakeholder management'],
      ['QA Engineer', '85-90%', 'Testing cycles can be intense, need buffer for critical bugs'],
      ['DevOps Engineer', '80-85%', 'On-call responsibilities and infrastructure maintenance'],
      ['Business Analyst', '75-80%', 'Research and stakeholder interaction time needed'],
      ['UI/UX Designer', '70-75%', 'Creative work needs uninterrupted focus time'],
      ['', ''],
      ['Allocation Guidelines', ''],
      ['Scenario', 'Action'],
      ['Utilization > 100%', 'Immediate rebalancing required - redistribute work or add resources'],
      ['Utilization 95-100%', 'Monitor closely - no new commitments without approval'],
      ['Utilization 85-95%', 'Optimal range - can take on small additional tasks'],
      ['Utilization 70-85%', 'Good range - available for new projects or training'],
      ['Utilization < 70%', 'Investigate - may indicate project delays or resource needs'],
      ['', ''],
      ['Workload Balancing Strategies', ''],
      ['Strategy', 'When to Use'],
      ['Task Redistribution', 'When someone is overallocated by <20%'],
      ['Timeline Adjustment', 'When multiple team members are overallocated'],
      ['Resource Augmentation', 'When team is consistently >90% utilized'],
      ['Scope Reduction', 'When no additional resources available'],
      ['Skill Development', 'When specific skills are bottlenecks'],
      ['', ''],
      ['Forecasting Methods', ''],
      ['Method', 'Use Case', 'Accuracy'],
      ['Historical Analysis', 'Stable teams and projects', 'High'],
      ['Bottom-up Estimation', 'New projects with defined scope', 'Medium-High'],
      ['Top-down Planning', 'Early project phases', 'Medium'],
      ['Velocity-based Forecasting', 'Agile teams with sprint history', 'High'],
      ['Resource Demand Modeling', 'Long-term strategic planning', 'Medium'],
      ['', ''],
      ['Key Performance Indicators', ''],
      ['KPI', 'Calculation', 'Target Range'],
      ['Team Utilization Rate', 'Total Allocated Hours / Total Capacity Hours', '80-90%'],
      ['Billable Utilization', 'Billable Hours / Total Hours', '70-80%'],
      ['Resource Efficiency', 'Productive Hours / Total Hours', '75-85%'],
      ['Capacity Variance', 'Planned vs Actual Capacity Usage', '<10%'],
      ['Skill Utilization', 'Skill-matched Hours / Total Hours', '>80%'],
      ['', ''],
      ['Common Issues and Solutions', ''],
      ['Issue', 'Root Cause', 'Solution'],
      ['Frequent Overallocation', 'Poor estimation or scope creep', 'Improve estimation process, manage scope'],
      ['Uneven Workload', 'Skill constraints or preferences', 'Cross-training, skill development'],
      ['Last-minute Resource Needs', 'Inadequate planning', 'Implement rolling forecasts'],
      ['Low Utilization', 'Project delays or lack of work', 'Pipeline management, proactive planning'],
      ['High Turnover Impact', 'Knowledge loss and ramp-up time', 'Documentation, knowledge sharing'],
      ['', '']
    ];

    const planningWs = XLSX.utils.aoa_to_sheet(planningData);
    planningWs['!cols'] = [{ wch: 30 }, { wch: 60 }];
    
    XLSX.utils.book_append_sheet(workbook, planningWs, 'Planning Framework');

    // Create Analytics Dashboard worksheet
    const analyticsData = [
      ['RESOURCE UTILIZATION ANALYTICS', ''],
      ['', ''],
      ['Current Team Summary', ''],
      ['Total Team Members', '6'],
      ['Total Weekly Capacity', '240 hours'],
      ['Current Allocation', '218 hours'],
      ['Overall Utilization', '91%'],
      ['Available Capacity', '22 hours'],
      ['Overallocated Resources', '1'],
      ['Underutilized Resources', '1'],
      ['', ''],
      ['Utilization by Role', ''],
      ['Role', 'Resources', 'Avg Utilization', 'Status'],
      ['Senior Developer', '1', '90%', 'Optimal'],
      ['Project Manager', '1', '80%', 'Good'],
      ['QA Engineer', '1', '110%', 'Overallocated'],
      ['UI/UX Designer', '1', '70%', 'Available'],
      ['DevOps Engineer', '1', '95%', 'Fully Allocated'],
      ['Business Analyst', '1', '50%', 'Underutilized'],
      ['', ''],
      ['Project Resource Distribution', ''],
      ['Project', 'Allocated Hours', 'Team Size', 'Utilization'],
      ['Customer Portal Enhancement', '84', '4', 'High'],
      ['Mobile App Redesign', '72', '3', 'High'],
      ['Data Migration Project', '32', '2', 'Medium'],
      ['API Migration', '20', '2', 'Low'],
      ['Testing Framework', '10', '1', 'Low'],
      ['', ''],
      ['Skill Availability Matrix', ''],
      ['Skill', 'Available Resources', 'Current Demand', 'Gap/Surplus'],
      ['React Development', '1', 'High', 'Adequate'],
      ['Node.js Development', '1', 'Medium', 'Adequate'],
      ['QA/Testing', '1', 'Very High', 'Shortage'],
      ['UI/UX Design', '1', 'Medium', 'Surplus'],
      ['DevOps/Infrastructure', '1', 'High', 'Adequate'],
      ['Business Analysis', '1', 'Low', 'Surplus'],
      ['Project Management', '1', 'High', 'Adequate'],
      ['', ''],
      ['Trend Analysis (Last 4 Weeks)', ''],
      ['Week', 'Team Utilization', 'Overallocations', 'Available Hours'],
      ['Week 1', '85%', '0', '36'],
      ['Week 2', '87%', '1', '31'],
      ['Week 3', '89%', '1', '26'],
      ['Week 4', '91%', '1', '22'],
      ['', ''],
      ['Risk Assessment', ''],
      ['Risk Factor', 'Current Level', 'Impact', 'Mitigation'],
      ['Single Point of Failure (DevOps)', 'High', 'Critical', 'Cross-train backup resource'],
      ['QA Overallocation', 'High', 'Quality Risk', 'Add contractor or redistribute'],
      ['Knowledge Concentration', 'Medium', 'Medium', 'Document processes, pair programming'],
      ['Skill Gaps (Emerging Tech)', 'Medium', 'Future Impact', 'Training and development plan'],
      ['', '']
    ];

    const analyticsWs = XLSX.utils.aoa_to_sheet(analyticsData);
    analyticsWs['!cols'] = [{ wch: 30 }, { wch: 20 }, { wch: 15 }, { wch: 30 }];
    
    XLSX.utils.book_append_sheet(workbook, analyticsWs, 'Analytics Dashboard');

    // Generate and download file
    const fileName = 'Resource_Utilization_Tracker_Template.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  const getUtilizationStats = () => {
    return {
      overallocated: resourceAllocations.filter(r => parseFloat(r.utilization) > 100).length,
      fullyAllocated: resourceAllocations.filter(r => parseFloat(r.utilization) >= 90 && parseFloat(r.utilization) <= 100).length,
      available: resourceAllocations.filter(r => parseFloat(r.utilization) < 90).length,
      avgUtilization: Math.round(resourceAllocations.reduce((sum, r) => sum + parseFloat(r.utilization), 0) / resourceAllocations.length)
    };
  };

  const stats = getUtilizationStats();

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
                  <Users className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Resource Utilization
                  <span className="text-accent-400"> Tracker</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Track team member allocation, capacity, and utilization rates with workload balancing and forecasting. 
                  Optimize resource management and prevent burnout with comprehensive capacity planning.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Resource Management</div>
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
                    <div className="text-white">Capacity Planning</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Users className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Team Utilization Overview</h2>
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      Overallocated: {stats.overallocated}
                    </span>
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                      Fully Allocated: {stats.fullyAllocated}
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      Available: {stats.available}
                    </span>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      Avg: {stats.avgUtilization}%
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

            {/* Resource Allocation Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {resourceAllocations.map((resource, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {resource.resourceName.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{resource.resourceName}</h3>
                        <p className="text-sm text-gray-600">{resource.role}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      resource.availability === 'Available' ? 'bg-green-100 text-green-700' :
                      resource.availability === 'Fully Allocated' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {resource.availability}
                    </span>
                  </div>
                  
                  {/* Capacity Bars */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Utilization</span>
                      <span className="text-sm font-semibold text-gray-900">{resource.utilization}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          parseFloat(resource.utilization) > 100 ? 'bg-red-500' :
                          parseFloat(resource.utilization) >= 90 ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${Math.min(parseFloat(resource.utilization), 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>{resource.allocation}h allocated</span>
                      <span>{resource.capacity}h capacity</span>
                    </div>
                  </div>
                  
                  {/* Projects */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Active Projects ({resource.projects.length}):</h4>
                    <div className="flex flex-wrap gap-2">
                      {resource.projects.map((project, idx) => (
                        <span key={idx} className="bg-primary-50 text-primary-700 px-2 py-1 rounded text-xs">
                          {project}
                        </span>
                      ))}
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
                    <Users className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Capacity Planning</h4>
                  <p className="text-sm text-gray-600">Track allocation, utilization, and availability across teams</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Workload Balancing</h4>
                  <p className="text-sm text-gray-600">Identify overallocation and redistribute work effectively</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <BarChart3 className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Analytics Dashboard</h4>
                  <p className="text-sm text-gray-600">Utilization metrics, trends, and performance insights</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Forecasting</h4>
                  <p className="text-sm text-gray-600">Resource demand planning and capacity forecasting</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Optimize Resource Utilization?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> capacity planning</span> and forecasting tools.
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

export default ResourceUtilizationTrackerTemplate; 