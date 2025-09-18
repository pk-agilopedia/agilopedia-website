import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Users, Target, Network, BarChart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface StakeholderElement {
  element: string;
  description: string;
  category: 'Identification' | 'Analysis' | 'Engagement';
}

const StakeholderAnalysisTemplate: React.FC = () => {
  const [stakeholderElements, setStakeholderElements] = useState<StakeholderElement[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize stakeholder analysis elements
    const elements: StakeholderElement[] = [
      // Identification Elements
      {
        element: "Stakeholder Identification",
        description: "Comprehensive identification of all individuals and groups affected by or influencing the project",
        category: "Identification"
      },
      {
        element: "Stakeholder Categories",
        description: "Classification of stakeholders into internal, external, primary, and secondary groups",
        category: "Identification"
      },
      {
        element: "Role Definition",
        description: "Clear definition of each stakeholder's role and relationship to the project",
        category: "Identification"
      },
      {
        element: "Contact Information",
        description: "Detailed contact information and communication preferences for each stakeholder",
        category: "Identification"
      },
      {
        element: "Organizational Hierarchy",
        description: "Understanding of reporting relationships and organizational structure",
        category: "Identification"
      },
      // Analysis Elements
      {
        element: "Influence Assessment",
        description: "Analysis of each stakeholder's level of influence and decision-making authority",
        category: "Analysis"
      },
      {
        element: "Interest Level",
        description: "Evaluation of stakeholder interest and involvement in project outcomes",
        category: "Analysis"
      },
      {
        element: "Power-Interest Grid",
        description: "Mapping stakeholders on a power vs. interest matrix for prioritization",
        category: "Analysis"
      },
      {
        element: "Impact Assessment",
        description: "Analysis of how the project will impact each stakeholder group",
        category: "Analysis"
      },
      {
        element: "Attitude Analysis",
        description: "Assessment of stakeholder attitudes: supportive, neutral, resistant, or hostile",
        category: "Analysis"
      },
      // Engagement Elements
      {
        element: "Engagement Strategy",
        description: "Tailored communication and engagement approach for each stakeholder group",
        category: "Engagement"
      },
      {
        element: "Communication Plan",
        description: "Detailed plan for when, how, and what to communicate to each stakeholder",
        category: "Engagement"
      },
      {
        element: "Influence Tactics",
        description: "Specific tactics to gain support and manage resistance from stakeholders",
        category: "Engagement"
      },
      {
        element: "Escalation Procedures",
        description: "Process for escalating issues and conflicts with key stakeholders",
        category: "Engagement"
      },
      {
        element: "Monitoring Plan",
        description: "Ongoing monitoring of stakeholder attitudes and engagement effectiveness",
        category: "Engagement"
      }
    ];

    setStakeholderElements(elements);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const workbook = XLSX.utils.book_new();
    
    // Stakeholder Register Sheet
    const stakeholderRegisterData = [
      ['STAKEHOLDER REGISTER', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      ['Project:', '[Enter Project Name]', '', 'Date:', '[Enter Date]', '', 'Version:', '[1.0]', ''],
      ['Project Manager:', '[Enter PM Name]', '', 'Prepared By:', '[Enter Name]', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      ['STAKEHOLDER IDENTIFICATION', '', '', '', '', '', '', '', ''],
      ['ID', 'Stakeholder Name', 'Title/Role', 'Organization', 'Category', 'Contact Info', 'Reporting Manager', 'Location', 'Notes'],
      ['S001', 'John Smith', 'Project Sponsor', 'Executive Team', 'Internal Primary', 'john.smith@company.com', 'CEO', 'HQ Building', 'Key decision maker'],
      ['S002', 'Sarah Johnson', 'Business Owner', 'Sales Department', 'Internal Primary', 'sarah.j@company.com', 'VP Sales', 'Floor 3', 'End user representative'],
      ['S003', 'Mike Chen', 'IT Director', 'IT Department', 'Internal Primary', 'mike.chen@company.com', 'CTO', 'IT Floor', 'Technical approval authority'],
      ['S004', 'Lisa Wang', 'Finance Manager', 'Finance Department', 'Internal Secondary', 'lisa.wang@company.com', 'CFO', 'Floor 2', 'Budget oversight'],
      ['S005', 'David Brown', 'HR Director', 'Human Resources', 'Internal Secondary', 'david.b@company.com', 'CHRO', 'Floor 1', 'Change management support'],
      ['S006', 'Customer Group A', 'Key Customers', 'External', 'External Primary', 'customers@email.com', 'N/A', 'Various', 'End users of solution'],
      ['S007', 'Vendor ABC', 'Solution Provider', 'Vendor', 'External Primary', 'contact@vendorabc.com', 'N/A', 'Remote', 'Technology implementation'],
      ['S008', 'Regulatory Body', 'Compliance Authority', 'Government', 'External Secondary', 'info@regulator.gov', 'N/A', 'City Office', 'Compliance requirements'],
      ['S009', 'Union Representative', 'Employee Rep', 'Labor Union', 'External Secondary', 'union@email.com', 'N/A', 'Union Office', 'Employee concerns'],
      ['S010', 'Marketing Team', 'Communications', 'Marketing Dept', 'Internal Secondary', 'marketing@company.com', 'CMO', 'Floor 4', 'Communication support'],
      ['', '', '', '', '', '', '', '', ''],
      ['STAKEHOLDER CATEGORIES', '', '', '', '', '', '', '', ''],
      ['Internal Primary:', 'Direct project team members and key internal decision makers', '', '', '', '', '', '', ''],
      ['Internal Secondary:', 'Internal stakeholders affected by but not directly involved in project', '', '', '', '', '', '', ''],
      ['External Primary:', 'External parties with significant influence or direct impact', '', '', '', '', '', '', ''],
      ['External Secondary:', 'External parties with indirect interest or influence', '', '', '', '', '', '', '']
    ];

    const stakeholderRegisterWs = XLSX.utils.aoa_to_sheet(stakeholderRegisterData);
    stakeholderRegisterWs['!cols'] = [
      { wch: 6 }, { wch: 20 }, { wch: 18 }, { wch: 15 }, { wch: 18 }, { wch: 25 }, { wch: 15 }, { wch: 12 }, { wch: 20 }
    ];
    XLSX.utils.book_append_sheet(workbook, stakeholderRegisterWs, 'Stakeholder Register');

    // Power-Interest Analysis Sheet
    const powerInterestData = [
      ['POWER-INTEREST ANALYSIS MATRIX', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['STAKEHOLDER MAPPING', '', '', '', '', ''],
      ['Stakeholder ID', 'Stakeholder Name', 'Power Level', 'Interest Level', 'Quadrant', 'Engagement Strategy'],
      ['S001', 'John Smith', 'High', 'High', 'Manage Closely', 'Regular meetings, detailed updates, involve in decisions'],
      ['S002', 'Sarah Johnson', 'Medium', 'High', 'Keep Satisfied', 'Frequent communication, address concerns quickly'],
      ['S003', 'Mike Chen', 'High', 'Medium', 'Keep Satisfied', 'Technical briefings, architecture reviews'],
      ['S004', 'Lisa Wang', 'Medium', 'Medium', 'Monitor', 'Monthly financial reports, budget updates'],
      ['S005', 'David Brown', 'Medium', 'Low', 'Monitor', 'Quarterly updates, change impact summaries'],
      ['S006', 'Customer Group A', 'Low', 'High', 'Keep Informed', 'User demos, feedback sessions, training'],
      ['S007', 'Vendor ABC', 'High', 'High', 'Manage Closely', 'Weekly status, contract management, deliverable reviews'],
      ['S008', 'Regulatory Body', 'High', 'Low', 'Keep Satisfied', 'Compliance reports, regulatory briefings'],
      ['S009', 'Union Representative', 'Medium', 'Medium', 'Monitor', 'Impact assessments, job security discussions'],
      ['S010', 'Marketing Team', 'Low', 'Medium', 'Keep Informed', 'Communication plans, messaging coordination'],
      ['', '', '', '', '', ''],
      ['POWER-INTEREST GRID DEFINITIONS', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['HIGH POWER, HIGH INTEREST (Manage Closely)', '', '', '', '', ''],
      ['• Most critical stakeholders requiring intensive management', '', '', '', '', ''],
      ['• Regular communication and active engagement', '', '', '', '', ''],
      ['• Involve in key decisions and planning', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['HIGH POWER, LOW INTEREST (Keep Satisfied)', '', '', '', '', ''],
      ['• Influential but not highly interested', '', '', '', '', ''],
      ['• Keep informed of major developments', '', '', '', '', ''],
      ['• Ensure they remain satisfied with project direction', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['LOW POWER, HIGH INTEREST (Keep Informed)', '', '', '', '', ''],
      ['• Interested but limited influence', '', '', '', '', ''],
      ['• Provide adequate information to maintain support', '', '', '', '', ''],
      ['• Use as advocates for the project', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['LOW POWER, LOW INTEREST (Monitor)', '', '', '', '', ''],
      ['• Minimal effort required', '', '', '', '', ''],
      ['• Monitor for changes in power or interest', '', '', '', '', ''],
      ['• Include in general communications', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['INFLUENCE NETWORK ANALYSIS', '', '', '', '', ''],
      ['Stakeholder', 'Influences', 'Influenced By', 'Coalition Potential', '', ''],
      ['John Smith', 'Mike Chen, Lisa Wang', 'CEO, Board', 'High - can form executive coalition', '', ''],
      ['Sarah Johnson', 'Customer Group A', 'John Smith', 'Medium - business user advocate', '', ''],
      ['Mike Chen', 'Technical Team', 'John Smith, CTO', 'Medium - technical leadership', '', ''],
      ['Vendor ABC', 'Project Timeline', 'Mike Chen, John Smith', 'Low - external dependency', '', '']
    ];

    const powerInterestWs = XLSX.utils.aoa_to_sheet(powerInterestData);
    powerInterestWs['!cols'] = [
      { wch: 15 }, { wch: 20 }, { wch: 12 }, { wch: 12 }, { wch: 15 }, { wch: 40 }
    ];
    XLSX.utils.book_append_sheet(workbook, powerInterestWs, 'Power-Interest Analysis');

    // Stakeholder Assessment Sheet
    const assessmentData = [
      ['DETAILED STAKEHOLDER ASSESSMENT', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['STAKEHOLDER ANALYSIS MATRIX', '', '', '', '', '', '', ''],
      ['Stakeholder', 'Current Attitude', 'Desired Attitude', 'Influence Level', 'Impact of Project', 'Key Concerns', 'Success Criteria', 'Risks'],
      ['John Smith', 'Supportive', 'Champion', 'Very High', 'High Positive', 'ROI, Timeline', 'On time, on budget delivery', 'Budget overrun'],
      ['Sarah Johnson', 'Neutral', 'Supportive', 'Medium', 'High Positive', 'User adoption', 'Easy-to-use solution', 'Poor user experience'],
      ['Mike Chen', 'Cautious', 'Supportive', 'High', 'Medium Positive', 'Technical complexity', 'Robust architecture', 'Integration issues'],
      ['Lisa Wang', 'Neutral', 'Neutral', 'Medium', 'Low Neutral', 'Cost control', 'Budget adherence', 'Cost overruns'],
      ['David Brown', 'Resistant', 'Neutral', 'Medium', 'Medium Negative', 'Job displacement', 'No layoffs', 'Employee resistance'],
      ['Customer Group A', 'Interested', 'Champion', 'Low', 'Very High Positive', 'Service disruption', 'Improved service', 'Service downtime'],
      ['Vendor ABC', 'Supportive', 'Champion', 'High', 'High Positive', 'Contract terms', 'Successful delivery', 'Delivery delays'],
      ['Regulatory Body', 'Neutral', 'Neutral', 'Very High', 'Low Neutral', 'Compliance', 'Full compliance', 'Regulatory violations'],
      ['Union Representative', 'Resistant', 'Neutral', 'Medium', 'High Negative', 'Job security', 'No job losses', 'Labor disputes'],
      ['Marketing Team', 'Interested', 'Supportive', 'Low', 'Medium Positive', 'Brand impact', 'Positive PR', 'Negative publicity'],
      ['', '', '', '', '', '', '', ''],
      ['ATTITUDE DEFINITIONS', '', '', '', '', '', '', ''],
      ['Champion:', 'Actively promotes and supports the project', '', '', '', '', '', ''],
      ['Supportive:', 'Generally positive and willing to help', '', '', '', '', '', ''],
      ['Neutral:', 'Neither for nor against, passive', '', '', '', '', '', ''],
      ['Resistant:', 'Opposed to project, may create obstacles', '', '', '', '', '', ''],
      ['Hostile:', 'Actively works against the project', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['IMPACT ASSESSMENT', '', '', '', '', '', '', ''],
      ['Very High Positive:', 'Significant benefits and improvements', '', '', '', '', '', ''],
      ['High Positive:', 'Notable benefits with some effort required', '', '', '', '', '', ''],
      ['Medium Positive:', 'Moderate benefits with manageable changes', '', '', '', '', '', ''],
      ['Low Neutral:', 'Minimal impact, status quo maintained', '', '', '', '', '', ''],
      ['Medium Negative:', 'Some disruption but manageable', '', '', '', '', '', ''],
      ['High Negative:', 'Significant disruption requiring mitigation', '', '', '', '', '', ''],
      ['Very High Negative:', 'Major negative impact requiring extensive support', '', '', '', '', '', '']
    ];

    const assessmentWs = XLSX.utils.aoa_to_sheet(assessmentData);
    assessmentWs['!cols'] = [
      { wch: 18 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 15 }, { wch: 20 }, { wch: 20 }, { wch: 20 }
    ];
    XLSX.utils.book_append_sheet(workbook, assessmentWs, 'Stakeholder Assessment');

    // Engagement Plan Sheet
    const engagementData = [
      ['STAKEHOLDER ENGAGEMENT PLAN', '', '', '', '', '', ''],
      ['', '', '', '', '', '', ''],
      ['COMMUNICATION & ENGAGEMENT STRATEGY', '', '', '', '', '', ''],
      ['Stakeholder', 'Engagement Level', 'Communication Method', 'Frequency', 'Key Messages', 'Responsible Person', 'Success Metrics'],
      ['John Smith', 'Manage Closely', 'Face-to-face meetings', 'Weekly', 'Progress, issues, decisions needed', 'Project Manager', 'Active participation'],
      ['Sarah Johnson', 'Keep Satisfied', 'Email updates + demos', 'Bi-weekly', 'User benefits, timeline', 'Business Analyst', 'Positive feedback'],
      ['Mike Chen', 'Keep Satisfied', 'Technical briefings', 'Weekly', 'Architecture, risks', 'Technical Lead', 'Technical approval'],
      ['Lisa Wang', 'Monitor', 'Financial reports', 'Monthly', 'Budget status, forecasts', 'Project Manager', 'Budget sign-off'],
      ['David Brown', 'Monitor', 'Change impact briefs', 'Monthly', 'People impact, mitigation', 'Change Manager', 'Cooperation'],
      ['Customer Group A', 'Keep Informed', 'Newsletters + demos', 'Monthly', 'Benefits, training plans', 'Communications Lead', 'User adoption'],
      ['Vendor ABC', 'Manage Closely', 'Status meetings', 'Daily/Weekly', 'Deliverables, issues', 'Vendor Manager', 'On-time delivery'],
      ['Regulatory Body', 'Keep Satisfied', 'Compliance reports', 'Quarterly', 'Compliance status', 'Compliance Officer', 'Regulatory approval'],
      ['Union Representative', 'Monitor', 'Information sessions', 'Quarterly', 'Job impact, training', 'HR Director', 'No grievances'],
      ['Marketing Team', 'Keep Informed', 'Project updates', 'Monthly', 'Milestones, PR opportunities', 'Project Manager', 'Positive messaging'],
      ['', '', '', '', '', '', ''],
      ['ENGAGEMENT TACTICS BY STAKEHOLDER TYPE', '', '', '', '', '', ''],
      ['', '', '', '', '', '', ''],
      ['EXECUTIVE STAKEHOLDERS', '', '', '', '', '', ''],
      ['• Schedule regular executive briefings', '', '', '', '', '', ''],
      ['• Provide high-level dashboards and KPIs', '', '', '', '', '', ''],
      ['• Focus on business value and ROI', '', '', '', '', '', ''],
      ['• Escalate major decisions promptly', '', '', '', '', '', ''],
      ['', '', '', '', '', '', ''],
      ['BUSINESS USERS', '', '', '', '', '', ''],
      ['• Involve in requirements and testing', '', '', '', '', '', ''],
      ['• Provide regular demos and prototypes', '', '', '', '', '', ''],
      ['• Focus on user benefits and ease of use', '', '', '', '', '', ''],
      ['• Address concerns about change', '', '', '', '', '', ''],
      ['', '', '', '', '', '', ''],
      ['TECHNICAL STAKEHOLDERS', '', '', '', '', '', ''],
      ['• Share technical architecture and designs', '', '', '', '', '', ''],
      ['• Involve in technical reviews and decisions', '', '', '', '', '', ''],
      ['• Address integration and performance concerns', '', '', '', '', '', ''],
      ['• Provide technical training opportunities', '', '', '', '', '', ''],
      ['', '', '', '', '', '', ''],
      ['EXTERNAL STAKEHOLDERS', '', '', '', '', '', ''],
      ['• Maintain formal communication channels', '', '', '', '', '', ''],
      ['• Follow contractual communication requirements', '', '', '', '', '', ''],
      ['• Manage expectations carefully', '', '', '', '', '', ''],
      ['• Document all interactions', '', '', '', '', '', '']
    ];

    const engagementWs = XLSX.utils.aoa_to_sheet(engagementData);
    engagementWs['!cols'] = [
      { wch: 18 }, { wch: 15 }, { wch: 20 }, { wch: 12 }, { wch: 25 }, { wch: 18 }, { wch: 18 }
    ];
    XLSX.utils.book_append_sheet(workbook, engagementWs, 'Engagement Plan');

    // Issues & Actions Sheet
    const issuesActionsData = [
      ['STAKEHOLDER ISSUES & ACTION TRACKER', '', '', '', '', '', ''],
      ['', '', '', '', '', '', ''],
      ['CURRENT ISSUES', '', '', '', '', '', ''],
      ['Issue ID', 'Stakeholder', 'Issue Description', 'Impact', 'Action Required', 'Owner', 'Due Date', 'Status'],
      ['I001', 'David Brown', 'Concerned about job losses', 'High', 'Develop retraining program', 'HR Director', '2024-01-15', 'In Progress'],
      ['I002', 'Union Representative', 'Wants formal consultation', 'Medium', 'Schedule formal meetings', 'Project Manager', '2024-01-10', 'Open'],
      ['I003', 'Customer Group A', 'Worried about service disruption', 'High', 'Create cutover plan', 'Technical Lead', '2024-01-20', 'Open'],
      ['I004', 'Lisa Wang', 'Budget tracking concerns', 'Medium', 'Implement weekly budget reports', 'Project Manager', '2024-01-08', 'Closed'],
      ['I005', 'Mike Chen', 'Integration complexity', 'High', 'Conduct proof of concept', 'Technical Lead', '2024-01-25', 'In Progress'],
      ['', '', '', '', '', '', '', ''],
      ['RESISTANCE MANAGEMENT', '', '', '', '', '', ''],
      ['Resistant Stakeholder', 'Source of Resistance', 'Mitigation Strategy', 'Tactics', 'Success Indicators', '', ''],
      ['David Brown', 'Fear of job displacement', 'Change management program', 'Training, communication, involvement', 'Reduced resistance, cooperation', '', ''],
      ['Union Representative', 'Lack of consultation', 'Formal engagement process', 'Regular meetings, transparent communication', 'Formal agreement', '', ''],
      ['Some Customers', 'Disruption concerns', 'Phased implementation', 'Pilot program, gradual rollout', 'User acceptance', '', ''],
      ['', '', '', '', '', '', ''],
      ['COALITION BUILDING', '', '', '', '', '', ''],
      ['Coalition', 'Members', 'Shared Interests', 'Strategy', 'Benefits', '', ''],
      ['Executive Coalition', 'John Smith, Mike Chen, Lisa Wang', 'Project success, ROI', 'Regular alignment meetings', 'Unified leadership support', '', ''],
      ['User Coalition', 'Sarah Johnson, Customer Group A', 'User experience, benefits', 'User advisory group', 'Strong user advocacy', '', ''],
      ['Technical Coalition', 'Mike Chen, Vendor ABC', 'Technical excellence', 'Technical steering committee', 'Quality solution', '', ''],
      ['', '', '', '', '', '', ''],
      ['ESCALATION PROCEDURES', '', '', '', '', '', ''],
      ['Issue Level', 'Escalation Path', 'Timeframe', 'Decision Authority', '', '', ''],
      ['Low', 'Project Manager → Business Owner', '24 hours', 'Business Owner', '', '', ''],
      ['Medium', 'Business Owner → Project Sponsor', '48 hours', 'Project Sponsor', '', '', ''],
      ['High', 'Project Sponsor → Executive Committee', '72 hours', 'Executive Committee', '', '', ''],
      ['Critical', 'Executive Committee → CEO', 'Immediate', 'CEO', '', '', '']
    ];

    const issuesActionsWs = XLSX.utils.aoa_to_sheet(issuesActionsData);
    issuesActionsWs['!cols'] = [
      { wch: 8 }, { wch: 18 }, { wch: 25 }, { wch: 12 }, { wch: 25 }, { wch: 15 }, { wch: 12 }, { wch: 12 }
    ];
    XLSX.utils.book_append_sheet(workbook, issuesActionsWs, 'Issues & Actions');

    // Monitoring Plan Sheet
    const monitoringData = [
      ['STAKEHOLDER MONITORING & REVIEW PLAN', '', '', '', ''],
      ['', '', '', '', ''],
      ['MONITORING SCHEDULE', '', '', '', ''],
      ['Review Type', 'Frequency', 'Participants', 'Focus Areas', 'Documentation'],
      ['Stakeholder Pulse Check', 'Weekly', 'Project Team', 'Key stakeholder feedback', 'Weekly status report'],
      ['Stakeholder Assessment Review', 'Monthly', 'PM + Business Owner', 'Attitude changes, new issues', 'Monthly stakeholder report'],
      ['Engagement Effectiveness Review', 'Quarterly', 'Extended project team', 'Communication effectiveness', 'Quarterly review document'],
      ['Comprehensive Stakeholder Analysis', 'At major milestones', 'All key stakeholders', 'Overall stakeholder landscape', 'Updated stakeholder analysis'],
      ['', '', '', '', ''],
      ['KEY PERFORMANCE INDICATORS', '', '', '', ''],
      ['KPI', 'Measurement', 'Target', 'Current Status', 'Notes'],
      ['Stakeholder Satisfaction', 'Survey score (1-5)', '4.0+', '[TBD]', 'Quarterly stakeholder survey'],
      ['Communication Effectiveness', 'Feedback rating (1-5)', '4.0+', '[TBD]', 'Communication feedback'],
      ['Issue Resolution Time', 'Average days to resolve', '<7 days', '[TBD]', 'Track from issue log'],
      ['Meeting Attendance Rate', 'Percentage attendance', '>80%', '[TBD]', 'Track key stakeholder meetings'],
      ['Resistance Level', 'Number of resistant stakeholders', '<3', '[TBD]', 'From attitude assessment'],
      ['Support Level', 'Number of supportive/champion stakeholders', '>7', '[TBD]', 'From attitude assessment'],
      ['', '', '', '', ''],
      ['STAKEHOLDER FEEDBACK MECHANISMS', '', '', '', ''],
      ['Mechanism', 'Target Audience', 'Frequency', 'Method', 'Owner'],
      ['Executive Feedback', 'Senior stakeholders', 'Monthly', 'One-on-one meetings', 'Project Manager'],
      ['User Feedback', 'Business users', 'Bi-weekly', 'Focus groups, surveys', 'Business Analyst'],
      ['Technical Feedback', 'Technical stakeholders', 'Weekly', 'Technical reviews', 'Technical Lead'],
      ['General Feedback', 'All stakeholders', 'Continuous', 'Email, portal, meetings', 'Communications Lead'],
      ['', '', '', '', ''],
      ['WARNING SIGNS TO MONITOR', '', '', '', ''],
      ['Warning Sign', 'Indicator', 'Action Required', '', ''],
      ['Decreasing engagement', 'Lower meeting attendance, delayed responses', 'Investigate and re-engage', '', ''],
      ['Increasing resistance', 'Negative feedback, obstacles created', 'Activate resistance management plan', '', ''],
      ['Changing power dynamics', 'New stakeholders, role changes', 'Update stakeholder analysis', '', ''],
      ['Communication breakdown', 'Misunderstandings, conflicts', 'Review communication approach', '', ''],
      ['Coalition formation against project', 'Stakeholders aligning against project', 'Counter-coalition strategy', '', ''],
      ['', '', '', '', ''],
      ['STAKEHOLDER ANALYSIS UPDATE TRIGGERS', '', '', '', ''],
      ['Trigger Event', 'Required Action', 'Responsible', '', ''],
      ['Organizational changes', 'Update stakeholder register and analysis', 'Project Manager', '', ''],
      ['New stakeholders identified', 'Add to register and assess', 'Business Analyst', '', ''],
      ['Stakeholder attitude changes', 'Update assessment and engagement plan', 'Project Manager', '', ''],
      ['Project scope changes', 'Reassess stakeholder impact', 'Project Team', '', ''],
      ['Major project milestones', 'Comprehensive stakeholder review', 'Extended Team', '', '']
    ];

    const monitoringWs = XLSX.utils.aoa_to_sheet(monitoringData);
    monitoringWs['!cols'] = [
      { wch: 25 }, { wch: 20 }, { wch: 25 }, { wch: 25 }, { wch: 20 }
    ];
    XLSX.utils.book_append_sheet(workbook, monitoringWs, 'Monitoring Plan');

    // Generate and download file
    const fileName = 'Stakeholder_Analysis_Template.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Identification': return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'Analysis': return 'bg-green-100 text-green-700 border border-green-200';
      case 'Engagement': return 'bg-purple-100 text-purple-700 border border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Identification': return <Users className="h-5 w-5" />;
      case 'Analysis': return <Target className="h-5 w-5" />;
      case 'Engagement': return <Network className="h-5 w-5" />;
      default: return <FileText className="h-5 w-5" />;
    }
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
                  <Users className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Stakeholder Management</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Stakeholder Analysis
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Comprehensive stakeholder analysis template to identify, analyze, and manage 
                  project stakeholders with power-interest mapping and engagement strategies.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Framework</div>
                    <div className="text-white">Power-Interest Matrix</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Format</div>
                    <div className="text-white">Excel (.xlsx)</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Worksheets</div>
                    <div className="text-white">6 Comprehensive</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Usage</div>
                    <div className="text-white">Stakeholder Management</div>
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

      {/* Template Elements */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            
            {/* Controls */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-700">Stakeholder Analysis Components</h2>
                  <div className="flex gap-2">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {stakeholderElements.filter(e => e.category === 'Identification').length} Identification
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      {stakeholderElements.filter(e => e.category === 'Analysis').length} Analysis
                    </span>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      {stakeholderElements.filter(e => e.category === 'Engagement').length} Engagement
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

            {/* Power-Interest Matrix Showcase */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Power-Interest Matrix</h3>
              <div className="grid grid-cols-2 gap-6 max-w-4xl mx-auto">
                <div className="bg-red-100 border-2 border-red-300 rounded-xl p-6 text-center">
                  <div className="text-red-700 font-bold text-lg mb-2">HIGH POWER, LOW INTEREST</div>
                  <div className="text-red-600 font-semibold mb-2">Keep Satisfied</div>
                  <p className="text-sm text-red-700">Monitor closely and keep satisfied with key information</p>
                </div>
                <div className="bg-red-500 text-white rounded-xl p-6 text-center">
                  <div className="font-bold text-lg mb-2">HIGH POWER, HIGH INTEREST</div>
                  <div className="font-semibold mb-2">Manage Closely</div>
                  <p className="text-sm">Fully engage and make every effort to satisfy</p>
                </div>
                <div className="bg-gray-200 border-2 border-gray-400 rounded-xl p-6 text-center">
                  <div className="text-gray-700 font-bold text-lg mb-2">LOW POWER, LOW INTEREST</div>
                  <div className="text-gray-600 font-semibold mb-2">Monitor</div>
                  <p className="text-sm text-gray-700">Minimal effort, monitor for changes</p>
                </div>
                <div className="bg-yellow-100 border-2 border-yellow-300 rounded-xl p-6 text-center">
                  <div className="text-yellow-700 font-bold text-lg mb-2">LOW POWER, HIGH INTEREST</div>
                  <div className="text-yellow-600 font-semibold mb-2">Keep Informed</div>
                  <p className="text-sm text-yellow-700">Adequate information and communication</p>
                </div>
              </div>
            </div>

            {/* Elements by Category */}
            {['Identification', 'Analysis', 'Engagement'].map((category) => (
              <div key={category} className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  {getCategoryIcon(category)}
                  <h3 className="text-xl font-bold text-gray-900">{category}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {stakeholderElements
                    .filter(element => element.category === category)
                    .map((element, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <h4 className="font-bold text-gray-900">{element.element}</h4>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(element.category)}`}>
                          {element.category}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {element.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Features Grid */}
            <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Template Worksheets</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Users className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Stakeholder Register</h4>
                  <p className="text-sm text-gray-600">Complete identification and contact information</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Power-Interest Analysis</h4>
                  <p className="text-sm text-gray-600">Power and interest mapping with quadrant strategies</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <BarChart className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Stakeholder Assessment</h4>
                  <p className="text-sm text-gray-600">Detailed analysis of attitudes and impacts</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Network className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Engagement Plan</h4>
                  <p className="text-sm text-gray-600">Communication strategies and tactics</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <AlertCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Issues & Actions</h4>
                  <p className="text-sm text-gray-600">Issue tracking and resistance management</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <CheckCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Monitoring Plan</h4>
                  <p className="text-sm text-gray-600">Ongoing monitoring and review processes</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Analyze Your Stakeholders?</h3>
                  <p className="text-gray-600">
                    Professional stakeholder analysis with <span className="font-semibold text-primary-600">{stakeholderElements.length} key components</span> across 
                    <span className="font-semibold text-accent-600"> 6 comprehensive worksheets</span>.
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

export default StakeholderAnalysisTemplate; 