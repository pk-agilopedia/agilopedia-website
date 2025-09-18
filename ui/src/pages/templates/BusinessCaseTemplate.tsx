import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, DollarSign, TrendingUp, BarChart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface BusinessCaseElement {
  element: string;
  description: string;
  category: 'Analysis' | 'Financial' | 'Strategic';
}

const BusinessCaseTemplate: React.FC = () => {
  const [businessElements, setBusinessElements] = useState<BusinessCaseElement[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize business case elements
    const elements: BusinessCaseElement[] = [
      // Analysis Elements
      {
        element: "Problem Statement",
        description: "Clear articulation of the business problem or opportunity being addressed",
        category: "Analysis"
      },
      {
        element: "Current State Analysis",
        description: "Detailed assessment of existing processes, systems, and pain points",
        category: "Analysis"
      },
      {
        element: "Future State Vision",
        description: "Description of the desired outcome and benefits after project completion",
        category: "Analysis"
      },
      {
        element: "Gap Analysis",
        description: "Identification of gaps between current and future state requirements",
        category: "Analysis"
      },
      {
        element: "Stakeholder Impact",
        description: "Assessment of how different stakeholders will be affected by the change",
        category: "Analysis"
      },
      // Financial Elements
      {
        element: "Cost-Benefit Analysis",
        description: "Comprehensive analysis of project costs versus expected benefits",
        category: "Financial"
      },
      {
        element: "ROI Calculation",
        description: "Return on Investment projections with multiple scenarios",
        category: "Financial"
      },
      {
        element: "NPV & IRR Analysis",
        description: "Net Present Value and Internal Rate of Return financial metrics",
        category: "Financial"
      },
      {
        element: "Payback Period",
        description: "Time required to recover the initial investment through benefits",
        category: "Financial"
      },
      {
        element: "Budget Requirements",
        description: "Detailed breakdown of capital and operational expenditures",
        category: "Financial"
      },
      // Strategic Elements
      {
        element: "Strategic Alignment",
        description: "How the project supports organizational goals and strategy",
        category: "Strategic"
      },
      {
        element: "Risk Assessment",
        description: "Identification and analysis of project and business risks",
        category: "Strategic"
      },
      {
        element: "Alternative Solutions",
        description: "Evaluation of different approaches and their comparative merits",
        category: "Strategic"
      },
      {
        element: "Implementation Approach",
        description: "High-level implementation strategy and timeline",
        category: "Strategic"
      },
      {
        element: "Success Metrics",
        description: "Key performance indicators to measure project success",
        category: "Strategic"
      }
    ];

    setBusinessElements(elements);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const workbook = XLSX.utils.book_new();
    
    // Executive Summary Sheet
    const execSummaryData = [
      ['BUSINESS CASE - EXECUTIVE SUMMARY', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['Project Title:', '[Enter Project Name]', '', 'Date:', '[Enter Date]', ''],
      ['Prepared By:', '[Enter Name]', '', 'Version:', '[1.0]', ''],
      ['Sponsor:', '[Enter Sponsor Name]', '', 'Review Date:', '[Enter Date]', ''],
      ['', '', '', '', '', ''],
      ['EXECUTIVE SUMMARY', '', '', '', '', ''],
      ['[Provide a concise 2-3 paragraph summary of the business case,', '', '', '', '', ''],
      ['including the problem, proposed solution, key benefits, and', '', '', '', '', ''],
      ['financial justification. This should be readable by executives', '', '', '', '', ''],
      ['who may not review the full document.]', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['KEY FINANCIAL METRICS', '', '', '', '', ''],
      ['Total Investment Required:', '$[Amount]', '', '', '', ''],
      ['Projected Annual Benefits:', '$[Amount]', '', '', '', ''],
      ['Net Present Value (NPV):', '$[Amount]', '', '', '', ''],
      ['Internal Rate of Return (IRR):', '[%]', '', '', '', ''],
      ['Payback Period:', '[X] years', '', '', '', ''],
      ['Return on Investment (ROI):', '[%] over [X] years', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['RECOMMENDATION', '', '', '', '', ''],
      ['☐ APPROVE - Proceed with project as proposed', '', '', '', '', ''],
      ['☐ APPROVE WITH CONDITIONS - Proceed with modifications', '', '', '', '', ''],
      ['☐ DEFER - Delay project until conditions are met', '', '', '', '', ''],
      ['☐ REJECT - Do not proceed with project', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['APPROVAL SIGNATURES', '', '', '', '', ''],
      ['Role', 'Name', 'Signature', 'Date', '', ''],
      ['Project Sponsor', '[Name]', '', '', '', ''],
      ['Financial Director', '[Name]', '', '', '', ''],
      ['Business Owner', '[Name]', '', '', '', ''],
      ['IT Director', '[Name]', '', '', '', '']
    ];

    const execSummaryWs = XLSX.utils.aoa_to_sheet(execSummaryData);
    execSummaryWs['!cols'] = [
      { wch: 25 }, { wch: 30 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 10 }
    ];
    XLSX.utils.book_append_sheet(workbook, execSummaryWs, 'Executive Summary');

    // Problem & Opportunity Sheet
    const problemOpportunityData = [
      ['PROBLEM STATEMENT & OPPORTUNITY ANALYSIS', '', '', '', ''],
      ['', '', '', '', ''],
      ['CURRENT SITUATION', '', '', '', ''],
      ['Problem Description:', '', '', '', ''],
      ['[Describe the current business problem, pain points, or', '', '', '', ''],
      ['opportunity in detail. Include specific examples and', '', '', '', ''],
      ['quantifiable impacts where possible.]', '', '', '', ''],
      ['', '', '', '', ''],
      ['Business Impact:', '', '', '', ''],
      ['• [Impact 1 - e.g., Revenue loss of $X per month]', '', '', '', ''],
      ['• [Impact 2 - e.g., 20% increase in processing time]', '', '', '', ''],
      ['• [Impact 3 - e.g., Customer satisfaction decline]', '', '', '', ''],
      ['• [Impact 4 - e.g., Compliance risks]', '', '', '', ''],
      ['', '', '', '', ''],
      ['Root Cause Analysis:', '', '', '', ''],
      ['• [Root Cause 1]', '', '', '', ''],
      ['• [Root Cause 2]', '', '', '', ''],
      ['• [Root Cause 3]', '', '', '', ''],
      ['', '', '', '', ''],
      ['OPPORTUNITY DEFINITION', '', '', '', ''],
      ['Market Opportunity:', '', '', '', ''],
      ['[Describe the market opportunity, competitive advantage,', '', '', '', ''],
      ['or strategic benefit that can be realized.]', '', '', '', ''],
      ['', '', '', '', ''],
      ['Strategic Benefits:', '', '', '', ''],
      ['• [Benefit 1 - e.g., Market expansion opportunity]', '', '', '', ''],
      ['• [Benefit 2 - e.g., Operational efficiency gains]', '', '', '', ''],
      ['• [Benefit 3 - e.g., Customer experience improvement]', '', '', '', ''],
      ['• [Benefit 4 - e.g., Risk mitigation]', '', '', '', ''],
      ['', '', '', '', ''],
      ['CONSEQUENCES OF INACTION', '', '', '', ''],
      ['If No Action is Taken:', '', '', '', ''],
      ['• [Consequence 1 - e.g., Continued revenue loss]', '', '', '', ''],
      ['• [Consequence 2 - e.g., Competitive disadvantage]', '', '', '', ''],
      ['• [Consequence 3 - e.g., Regulatory compliance issues]', '', '', '', ''],
      ['• [Consequence 4 - e.g., Increased operational costs]', '', '', '', ''],
      ['', '', '', '', ''],
      ['URGENCY FACTORS', '', '', '', ''],
      ['Time-Sensitive Elements:', '', '', '', ''],
      ['• [Factor 1 - e.g., Regulatory deadline]', '', '', '', ''],
      ['• [Factor 2 - e.g., Competitive pressure]', '', '', '', ''],
      ['• [Factor 3 - e.g., Technology end-of-life]', '', '', '', '']
    ];

    const problemWs = XLSX.utils.aoa_to_sheet(problemOpportunityData);
    problemWs['!cols'] = [{ wch: 60 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 10 }];
    XLSX.utils.book_append_sheet(workbook, problemWs, 'Problem & Opportunity');

    // Financial Analysis Sheet
    const financialData = [
      ['FINANCIAL ANALYSIS & ROI CALCULATION', '', '', '', '', '', ''],
      ['', '', '', '', '', '', ''],
      ['PROJECT COSTS', '', '', '', '', '', ''],
      ['Cost Category', 'Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Total'],
      ['Capital Expenditure (CapEx)', '', '', '', '', '', ''],
      ['  Software Licenses', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B5:F5)'],
      ['  Hardware/Infrastructure', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B6:F6)'],
      ['  Implementation Services', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B7:F7)'],
      ['Operational Expenditure (OpEx)', '', '', '', '', '', ''],
      ['  Personnel Costs', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B9:F9)'],
      ['  Training & Development', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B10:F10)'],
      ['  Maintenance & Support', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B11:F11)'],
      ['  Other Operating Costs', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B12:F12)'],
      ['TOTAL COSTS', '=SUM(B5:B12)', '=SUM(C5:C12)', '=SUM(D5:D12)', '=SUM(E5:E12)', '=SUM(F5:F12)', '=SUM(B13:F13)'],
      ['', '', '', '', '', '', ''],
      ['PROJECT BENEFITS', '', '', '', '', '', ''],
      ['Benefit Category', 'Year 0', 'Year 1', 'Year 2', 'Year 3', 'Year 4', 'Total'],
      ['Revenue Benefits', '', '', '', '', '', ''],
      ['  Increased Sales', '$0', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B18:F18)'],
      ['  New Revenue Streams', '$0', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B19:F19)'],
      ['Cost Savings', '', '', '', '', '', ''],
      ['  Process Efficiency', '$0', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B21:F21)'],
      ['  Reduced Manual Labor', '$0', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B22:F22)'],
      ['  Operational Cost Reduction', '$0', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B23:F23)'],
      ['Risk Mitigation', '', '', '', '', '', ''],
      ['  Compliance Cost Avoidance', '$0', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B25:F25)'],
      ['  Error Reduction Savings', '$0', '$[Amount]', '$[Amount]', '$[Amount]', '$[Amount]', '=SUM(B26:F26)'],
      ['TOTAL BENEFITS', '=SUM(B18:B26)', '=SUM(C18:C26)', '=SUM(D18:D26)', '=SUM(E18:E26)', '=SUM(F18:F26)', '=SUM(B27:F27)'],
      ['', '', '', '', '', '', ''],
      ['NET CASH FLOW', '=B27-B13', '=C27-C13', '=D27-D13', '=E27-E13', '=F27-F13', '=SUM(B29:F29)'],
      ['CUMULATIVE CASH FLOW', '=B29', '=B30+C29', '=C30+D29', '=D30+E29', '=E30+F29', ''],
      ['', '', '', '', '', '', ''],
      ['FINANCIAL METRICS', '', '', '', '', '', ''],
      ['Discount Rate (WACC):', '[%]', '', '', '', '', ''],
      ['NPV (Net Present Value):', '[Calculate]', '', '', '', '', ''],
      ['IRR (Internal Rate of Return):', '[Calculate]', '', '', '', '', ''],
      ['Payback Period:', '[Calculate]', '', '', '', '', ''],
      ['ROI (Return on Investment):', '[Calculate]', '', '', '', '', ''],
      ['', '', '', '', '', '', ''],
      ['SENSITIVITY ANALYSIS', '', '', '', '', '', ''],
      ['Scenario', 'NPV', 'IRR', 'Payback', '', '', ''],
      ['Best Case (+20% benefits)', '[Calculate]', '[Calculate]', '[Calculate]', '', '', ''],
      ['Base Case', '[Calculate]', '[Calculate]', '[Calculate]', '', '', ''],
      ['Worst Case (-20% benefits)', '[Calculate]', '[Calculate]', '[Calculate]', '', '', '']
    ];

    const financialWs = XLSX.utils.aoa_to_sheet(financialData);
    financialWs['!cols'] = [
      { wch: 30 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 15 }
    ];
    XLSX.utils.book_append_sheet(workbook, financialWs, 'Financial Analysis');

    // Solution Analysis Sheet
    const solutionData = [
      ['SOLUTION ANALYSIS & ALTERNATIVES', '', '', ''],
      ['', '', '', ''],
      ['PROPOSED SOLUTION', '', '', ''],
      ['Solution Overview:', '', '', ''],
      ['[Provide a detailed description of the proposed solution,', '', '', ''],
      ['including key features, capabilities, and how it addresses', '', '', ''],
      ['the identified problems and opportunities.]', '', '', ''],
      ['', '', '', ''],
      ['Key Components:', '', '', ''],
      ['• [Component 1 - e.g., New software system]', '', '', ''],
      ['• [Component 2 - e.g., Process redesign]', '', '', ''],
      ['• [Component 3 - e.g., Staff training program]', '', '', ''],
      ['• [Component 4 - e.g., Infrastructure upgrades]', '', '', ''],
      ['', '', '', ''],
      ['Technical Requirements:', '', '', ''],
      ['• [Requirement 1]', '', '', ''],
      ['• [Requirement 2]', '', '', ''],
      ['• [Requirement 3]', '', '', ''],
      ['', '', '', ''],
      ['ALTERNATIVE SOLUTIONS CONSIDERED', '', '', ''],
      ['Alternative 1: [Name]', '', '', ''],
      ['Description:', '[Brief description]', '', ''],
      ['Pros:', '• [Pro 1] • [Pro 2] • [Pro 3]', '', ''],
      ['Cons:', '• [Con 1] • [Con 2] • [Con 3]', '', ''],
      ['Estimated Cost:', '$[Amount]', '', ''],
      ['', '', '', ''],
      ['Alternative 2: [Name]', '', '', ''],
      ['Description:', '[Brief description]', '', ''],
      ['Pros:', '• [Pro 1] • [Pro 2] • [Pro 3]', '', ''],
      ['Cons:', '• [Con 1] • [Con 2] • [Con 3]', '', ''],
      ['Estimated Cost:', '$[Amount]', '', ''],
      ['', '', '', ''],
      ['Alternative 3: Do Nothing', '', '', ''],
      ['Description:', 'Maintain current state and processes', '', ''],
      ['Pros:', '• No implementation cost • No change risk', '', ''],
      ['Cons:', '• Continued problems • Opportunity cost • Competitive disadvantage', '', ''],
      ['Estimated Cost:', '$0 (but opportunity cost of $[Amount])', '', ''],
      ['', '', '', ''],
      ['SOLUTION COMPARISON MATRIX', '', '', ''],
      ['Criteria', 'Proposed Solution', 'Alternative 1', 'Alternative 2'],
      ['Cost', '[Score 1-5]', '[Score 1-5]', '[Score 1-5]'],
      ['Implementation Speed', '[Score 1-5]', '[Score 1-5]', '[Score 1-5]'],
      ['Technical Feasibility', '[Score 1-5]', '[Score 1-5]', '[Score 1-5]'],
      ['Business Fit', '[Score 1-5]', '[Score 1-5]', '[Score 1-5]'],
      ['Risk Level', '[Score 1-5]', '[Score 1-5]', '[Score 1-5]'],
      ['Scalability', '[Score 1-5]', '[Score 1-5]', '[Score 1-5]'],
      ['TOTAL SCORE', '[Sum]', '[Sum]', '[Sum]'],
      ['', '', '', ''],
      ['RECOMMENDED SOLUTION', '', '', ''],
      ['Based on the analysis above, the recommended solution is:', '', '', ''],
      ['[Recommended Solution Name]', '', '', ''],
      ['', '', '', ''],
      ['Justification:', '', '', ''],
      ['[Explain why this solution is recommended over alternatives]', '', '', '']
    ];

    const solutionWs = XLSX.utils.aoa_to_sheet(solutionData);
    solutionWs['!cols'] = [{ wch: 30 }, { wch: 25 }, { wch: 25 }, { wch: 25 }];
    XLSX.utils.book_append_sheet(workbook, solutionWs, 'Solution Analysis');

    // Risk Assessment Sheet
    const riskData = [
      ['RISK ASSESSMENT & MITIGATION', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['PROJECT RISKS', '', '', '', '', ''],
      ['Risk ID', 'Risk Description', 'Probability', 'Impact', 'Risk Score', 'Mitigation Strategy'],
      ['R001', 'Budget overrun due to scope creep', 'Medium', 'High', 'High', 'Implement change control process'],
      ['R002', 'Timeline delays due to resource availability', 'High', 'Medium', 'High', 'Secure resource commitments early'],
      ['R003', 'Technology integration challenges', 'Medium', 'Medium', 'Medium', 'Conduct proof of concept'],
      ['R004', 'User adoption resistance', 'Medium', 'High', 'High', 'Comprehensive change management plan'],
      ['R005', 'Vendor delivery delays', 'Low', 'High', 'Medium', 'Include penalties in vendor contracts'],
      ['R006', 'Security vulnerabilities', 'Low', 'High', 'Medium', 'Conduct security audits'],
      ['R007', 'Regulatory compliance issues', 'Low', 'High', 'Medium', 'Engage compliance experts early'],
      ['R008', 'Key personnel turnover', 'Medium', 'Medium', 'Medium', 'Cross-training and documentation'],
      ['', '', '', '', '', ''],
      ['BUSINESS RISKS', '', '', '', '', ''],
      ['Risk ID', 'Risk Description', 'Probability', 'Impact', 'Risk Score', 'Mitigation Strategy'],
      ['B001', 'Market conditions change', 'Medium', 'High', 'High', 'Regular market analysis'],
      ['B002', 'Competitor launches similar solution', 'Medium', 'Medium', 'Medium', 'Accelerate timeline'],
      ['B003', 'Economic downturn affects funding', 'Low', 'High', 'Medium', 'Secure multi-year funding'],
      ['B004', 'Customer requirements change', 'Medium', 'Medium', 'Medium', 'Regular customer engagement'],
      ['B005', 'Regulatory changes impact solution', 'Low', 'High', 'Medium', 'Monitor regulatory environment'],
      ['', '', '', '', '', ''],
      ['RISK MITIGATION PLAN', '', '', '', '', ''],
      ['High Priority Risks (requiring immediate attention):', '', '', '', '', ''],
      ['• [Risk Description] - [Mitigation Action]', '', '', '', '', ''],
      ['• [Risk Description] - [Mitigation Action]', '', '', '', '', ''],
      ['• [Risk Description] - [Mitigation Action]', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['Medium Priority Risks (monitor and plan):', '', '', '', '', ''],
      ['• [Risk Description] - [Mitigation Action]', '', '', '', '', ''],
      ['• [Risk Description] - [Mitigation Action]', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['CONTINGENCY PLANNING', '', '', '', '', ''],
      ['Budget Contingency:', '[X]% of total budget ($[Amount])', '', '', '', ''],
      ['Schedule Contingency:', '[X]% of timeline ([X] weeks)', '', '', '', ''],
      ['Resource Contingency:', 'Backup resources identified', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['ASSUMPTIONS', '', '', '', '', ''],
      ['Key Assumptions:', '', '', '', '', ''],
      ['• [Assumption 1]', '', '', '', '', ''],
      ['• [Assumption 2]', '', '', '', '', ''],
      ['• [Assumption 3]', '', '', '', '', ''],
      ['• [Assumption 4]', '', '', '', '', '']
    ];

    const riskWs = XLSX.utils.aoa_to_sheet(riskData);
    riskWs['!cols'] = [
      { wch: 8 }, { wch: 35 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 35 }
    ];
    XLSX.utils.book_append_sheet(workbook, riskWs, 'Risk Assessment');

    // Implementation Plan Sheet
    const implementationData = [
      ['IMPLEMENTATION PLAN & SUCCESS METRICS', '', '', '', ''],
      ['', '', '', '', ''],
      ['HIGH-LEVEL IMPLEMENTATION APPROACH', '', '', '', ''],
      ['Phase 1: [Phase Name]', '', '', '', ''],
      ['Duration:', '[X] weeks', '', '', ''],
      ['Key Activities:', '', '', '', ''],
      ['• [Activity 1]', '', '', '', ''],
      ['• [Activity 2]', '', '', '', ''],
      ['• [Activity 3]', '', '', '', ''],
      ['Deliverables:', '[List key deliverables]', '', '', ''],
      ['', '', '', '', ''],
      ['Phase 2: [Phase Name]', '', '', '', ''],
      ['Duration:', '[X] weeks', '', '', ''],
      ['Key Activities:', '', '', '', ''],
      ['• [Activity 1]', '', '', '', ''],
      ['• [Activity 2]', '', '', '', ''],
      ['• [Activity 3]', '', '', '', ''],
      ['Deliverables:', '[List key deliverables]', '', '', ''],
      ['', '', '', '', ''],
      ['Phase 3: [Phase Name]', '', '', '', ''],
      ['Duration:', '[X] weeks', '', '', ''],
      ['Key Activities:', '', '', '', ''],
      ['• [Activity 1]', '', '', '', ''],
      ['• [Activity 2]', '', '', '', ''],
      ['• [Activity 3]', '', '', '', ''],
      ['Deliverables:', '[List key deliverables]', '', '', ''],
      ['', '', '', '', ''],
      ['KEY MILESTONES', '', '', '', ''],
      ['Milestone', 'Target Date', 'Success Criteria', '', ''],
      ['Project Kickoff', '[Date]', 'Team assembled, charter approved', '', ''],
      ['Requirements Complete', '[Date]', 'All requirements documented and approved', '', ''],
      ['Solution Design Approved', '[Date]', 'Technical and business design signed off', '', ''],
      ['System Testing Complete', '[Date]', 'All test cases passed, defects resolved', '', ''],
      ['User Training Complete', '[Date]', 'All users trained and certified', '', ''],
      ['Go-Live', '[Date]', 'System operational in production', '', ''],
      ['Project Closure', '[Date]', 'Benefits realized, project closed', '', ''],
      ['', '', '', '', ''],
      ['SUCCESS METRICS & KPIs', '', '', '', ''],
      ['Category', 'Metric', 'Baseline', 'Target', 'Measurement Method'],
      ['Financial', 'ROI', 'N/A', '[X]%', 'Annual financial review'],
      ['Financial', 'Cost Savings', '$0', '$[Amount]/year', 'Monthly cost reports'],
      ['Operational', 'Process Efficiency', '[Current %]', '[Target %]', 'Process time measurement'],
      ['Operational', 'Error Rate', '[Current %]', '[Target %]', 'Quality reports'],
      ['Customer', 'Satisfaction Score', '[Current score]', '[Target score]', 'Customer surveys'],
      ['Customer', 'Response Time', '[Current time]', '[Target time]', 'System metrics'],
      ['Employee', 'User Adoption Rate', '0%', '95%+', 'System usage reports'],
      ['Employee', 'Training Completion', '0%', '100%', 'Training records'],
      ['', '', '', '', ''],
      ['BENEFITS REALIZATION PLAN', '', '', '', ''],
      ['Benefit', 'Measurement', 'Frequency', 'Owner', 'Target Date'],
      ['[Benefit 1]', '[How measured]', '[How often]', '[Who responsible]', '[When realized]'],
      ['[Benefit 2]', '[How measured]', '[How often]', '[Who responsible]', '[When realized]'],
      ['[Benefit 3]', '[How measured]', '[How often]', '[Who responsible]', '[When realized]'],
      ['', '', '', '', ''],
      ['POST-IMPLEMENTATION REVIEW', '', '', '', ''],
      ['Review Schedule:', '', '', '', ''],
      ['• 30-day review: [Date]', '', '', '', ''],
      ['• 90-day review: [Date]', '', '', '', ''],
      ['• 6-month review: [Date]', '', '', '', ''],
      ['• Annual review: [Date]', '', '', '', '']
    ];

    const implementationWs = XLSX.utils.aoa_to_sheet(implementationData);
    implementationWs['!cols'] = [
      { wch: 25 }, { wch: 20 }, { wch: 20 }, { wch: 20 }, { wch: 20 }
    ];
    XLSX.utils.book_append_sheet(workbook, implementationWs, 'Implementation Plan');

    // Generate and download file
    const fileName = 'Business_Case_Template.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Analysis': return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'Financial': return 'bg-green-100 text-green-700 border border-green-200';
      case 'Strategic': return 'bg-purple-100 text-purple-700 border border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Analysis': return <BarChart className="h-5 w-5" />;
      case 'Financial': return <DollarSign className="h-5 w-5" />;
      case 'Strategic': return <TrendingUp className="h-5 w-5" />;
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
                  <DollarSign className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Financial Analysis</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Business Case
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Comprehensive business case template with ROI analysis, cost-benefit breakdown, 
                  strategic alignment, and financial projections for project approval.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Framework</div>
                    <div className="text-white">ROI & NPV Analysis</div>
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
                    <div className="text-white">Project Justification</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <DollarSign className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Business Case Components</h2>
                  <div className="flex gap-2">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {businessElements.filter(e => e.category === 'Analysis').length} Analysis
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      {businessElements.filter(e => e.category === 'Financial').length} Financial
                    </span>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      {businessElements.filter(e => e.category === 'Strategic').length} Strategic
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

            {/* Financial Metrics Showcase */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Key Financial Metrics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <div className="text-center">
                  <div className="bg-green-600 text-white rounded-xl p-4 shadow-md mb-3">
                    <div className="text-xl font-bold">ROI</div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Return on Investment</h4>
                  <p className="text-sm text-gray-600">Calculate investment returns over project lifecycle</p>
                </div>
                <div className="text-center">
                  <div className="bg-blue-600 text-white rounded-xl p-4 shadow-md mb-3">
                    <div className="text-xl font-bold">NPV</div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Net Present Value</h4>
                  <p className="text-sm text-gray-600">Present value of future cash flows minus initial investment</p>
                </div>
                <div className="text-center">
                  <div className="bg-purple-600 text-white rounded-xl p-4 shadow-md mb-3">
                    <div className="text-xl font-bold">IRR</div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Internal Rate of Return</h4>
                  <p className="text-sm text-gray-600">Annual rate of growth investment is expected to generate</p>
                </div>
                <div className="text-center">
                  <div className="bg-orange-600 text-white rounded-xl p-4 shadow-md mb-3">
                    <div className="text-xl font-bold">PBP</div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Payback Period</h4>
                  <p className="text-sm text-gray-600">Time required to recover initial investment</p>
                </div>
                <div className="text-center">
                  <div className="bg-red-600 text-white rounded-xl p-4 shadow-md mb-3">
                    <div className="text-xl font-bold">TCO</div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Total Cost of Ownership</h4>
                  <p className="text-sm text-gray-600">Complete cost analysis including hidden costs</p>
                </div>
              </div>
            </div>

            {/* Elements by Category */}
            {['Analysis', 'Financial', 'Strategic'].map((category) => (
              <div key={category} className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  {getCategoryIcon(category)}
                  <h3 className="text-xl font-bold text-gray-900">{category}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {businessElements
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
                    <FileText className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Executive Summary</h4>
                  <p className="text-sm text-gray-600">High-level overview with key metrics and recommendations</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <BarChart className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Problem & Opportunity</h4>
                  <p className="text-sm text-gray-600">Current state analysis and opportunity definition</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <DollarSign className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Financial Analysis</h4>
                  <p className="text-sm text-gray-600">Complete ROI, NPV, and cost-benefit analysis</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Solution Analysis</h4>
                  <p className="text-sm text-gray-600">Proposed solution and alternatives comparison</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <AlertCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Risk Assessment</h4>
                  <p className="text-sm text-gray-600">Risk identification and mitigation strategies</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <CheckCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Implementation Plan</h4>
                  <p className="text-sm text-gray-600">Execution approach and success metrics</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Build Your Business Case?</h3>
                  <p className="text-gray-600">
                    Professional business case with <span className="font-semibold text-primary-600">{businessElements.length} key components</span> across 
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

export default BusinessCaseTemplate; 