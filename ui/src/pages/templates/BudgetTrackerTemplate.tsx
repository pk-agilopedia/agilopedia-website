import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, DollarSign, TrendingUp, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface BudgetItem {
  category: string;
  budgeted: number;
  actual: number;
  remaining: number;
  variance: number;
  variancePercent: string;
  status: string;
  burnRate: string;
}

const BudgetTrackerTemplate: React.FC = () => {
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize budget tracking data
    const budgetData: BudgetItem[] = [
      {
        category: "Personnel Costs",
        budgeted: 150000,
        actual: 82500,
        remaining: 67500,
        variance: -7500,
        variancePercent: "-5.0%",
        status: "Over Budget",
        burnRate: "$11,785/week"
      },
      {
        category: "Software Licenses",
        budgeted: 25000,
        actual: 18000,
        remaining: 7000,
        variance: 7000,
        variancePercent: "+28.0%",
        status: "Under Budget",
        burnRate: "$2,571/week"
      },
      {
        category: "Hardware & Infrastructure",
        budgeted: 45000,
        actual: 38000,
        remaining: 7000,
        variance: 7000,
        variancePercent: "+15.6%",
        status: "Under Budget",
        burnRate: "$5,429/week"
      },
      {
        category: "Training & Development",
        budgeted: 15000,
        actual: 8500,
        remaining: 6500,
        variance: 6500,
        variancePercent: "+43.3%",
        status: "Under Budget",
        burnRate: "$1,214/week"
      },
      {
        category: "External Consultants",
        budgeted: 35000,
        actual: 28000,
        remaining: 7000,
        variance: 7000,
        variancePercent: "+20.0%",
        status: "Under Budget",
        burnRate: "$4,000/week"
      },
      {
        category: "Travel & Expenses",
        budgeted: 10000,
        actual: 3500,
        remaining: 6500,
        variance: 6500,
        variancePercent: "+65.0%",
        status: "Under Budget",
        burnRate: "$500/week"
      },
      {
        category: "Contingency",
        budgeted: 20000,
        actual: 5000,
        remaining: 15000,
        variance: 15000,
        variancePercent: "+75.0%",
        status: "Available",
        burnRate: "$714/week"
      }
    ];

    setBudgetItems(budgetData);
  }, []);

  const downloadExcel = () => {
    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    
    // Create Budget Tracker worksheet
    const wsData = [
      // Header
      ['PROJECT BUDGET TRACKER & BURN RATE ANALYSIS', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      
      // Project Information
      ['PROJECT INFORMATION', '', '', '', '', '', '', '', ''],
      ['Project Name:', 'Customer Portal Enhancement', '', '', '', '', '', '', ''],
      ['Project Manager:', 'Sarah Johnson', '', '', '', '', '', '', ''],
      ['Budget Period:', 'September 2024 - January 2025', '', '', '', '', '', '', ''],
      ['Total Project Budget:', '$300,000', '', '', '', '', '', '', ''],
      ['Current Date:', 'December 23, 2024', '', '', '', '', '', '', ''],
      ['Project Duration:', '20 weeks', '', '', '', '', '', '', ''],
      ['Weeks Completed:', '14 weeks (70%)', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      
      // Budget Summary
      ['BUDGET SUMMARY', '', '', '', '', '', '', '', ''],
      ['Total Budget:', '$300,000', '', '', '', '', '', '', ''],
      ['Total Spent to Date:', '$183,500', '', '', '', '', '', '', ''],
      ['Remaining Budget:', '$116,500', '', '', '', '', '', '', ''],
      ['Budget Utilization:', '61.2%', '', '', '', '', '', '', ''],
      ['Schedule Progress:', '70.0%', '', '', '', '', '', '', ''],
      ['Budget Performance Index (BPI):', '1.14', '(Under budget)', '', '', '', '', '', ''],
      ['Projected Total Cost:', '$262,143', '', '', '', '', '', '', ''],
      ['Projected Savings:', '$37,857', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      
      // Detailed Budget Breakdown
      ['DETAILED BUDGET BREAKDOWN', '', '', '', '', '', '', '', ''],
      ['Category', 'Budgeted Amount', 'Actual Spend', 'Remaining', 'Variance', 'Variance %', 'Status', 'Burn Rate', 'Projected Total'],
      ['Personnel Costs', '$150,000', '$82,500', '$67,500', '($7,500)', '-5.0%', 'Over Budget', '$11,785/week', '$165,000'],
      ['Software Licenses', '$25,000', '$18,000', '$7,000', '$7,000', '+28.0%', 'Under Budget', '$2,571/week', '$18,000'],
      ['Hardware & Infrastructure', '$45,000', '$38,000', '$7,000', '$7,000', '+15.6%', 'Under Budget', '$5,429/week', '$38,000'],
      ['Training & Development', '$15,000', '$8,500', '$6,500', '$6,500', '+43.3%', 'Under Budget', '$1,214/week', '$8,500'],
      ['External Consultants', '$35,000', '$28,000', '$7,000', '$7,000', '+20.0%', 'Under Budget', '$4,000/week', '$28,000'],
      ['Travel & Expenses', '$10,000', '$3,500', '$6,500', '$6,500', '+65.0%', 'Under Budget', '$500/week', '$4,000'],
      ['Contingency', '$20,000', '$5,000', '$15,000', '$15,000', '+75.0%', 'Available', '$714/week', '$5,000'],
      ['TOTAL', '$300,000', '$183,500', '$116,500', '$41,500', '+13.8%', 'Under Budget', '$26,213/week', '$262,143'],
      ['', '', '', '', '', '', '', '', ''],
      
      // Monthly Burn Rate Analysis
      ['MONTHLY BURN RATE ANALYSIS', '', '', '', '', '', '', '', ''],
      ['Month', 'Planned Spend', 'Actual Spend', 'Variance', 'Cumulative Planned', 'Cumulative Actual', 'Cumulative Variance', 'Burn Rate', 'Forecast'],
      ['Sep 2024', '$45,000', '$38,000', '$7,000', '$45,000', '$38,000', '$7,000', '$9,500/week', 'On Track'],
      ['Oct 2024', '$50,000', '$42,000', '$8,000', '$95,000', '$80,000', '$15,000', '$10,500/week', 'Under Budget'],
      ['Nov 2024', '$55,000', '$48,000', '$7,000', '$150,000', '$128,000', '$22,000', '$12,000/week', 'Under Budget'],
      ['Dec 2024', '$60,000', '$55,500', '$4,500', '$210,000', '$183,500', '$26,500', '$13,875/week', 'Under Budget'],
      ['Jan 2025 (Forecast)', '$60,000', '$52,000', '$8,000', '$270,000', '$235,500', '$34,500', '$13,000/week', 'Under Budget'],
      ['Feb 2025 (Forecast)', '$30,000', '$26,643', '$3,357', '$300,000', '$262,143', '$37,857', '$6,661/week', 'Under Budget'],
      ['', '', '', '', '', '', '', '', ''],
      
      // Cost Categories Deep Dive
      ['PERSONNEL COSTS BREAKDOWN', '', '', '', '', '', '', '', ''],
      ['Role', 'Budgeted Hours', 'Actual Hours', 'Hourly Rate', 'Budgeted Cost', 'Actual Cost', 'Variance', 'Remaining Hours', 'Projected Total'],
      ['Project Manager', '400', '280', '$125', '$50,000', '$35,000', '$15,000', '120', '$50,000'],
      ['Senior Developer', '600', '420', '$100', '$60,000', '$42,000', '$18,000', '180', '$60,000'],
      ['Junior Developer', '300', '250', '$75', '$22,500', '$18,750', '$3,750', '50', '$22,500'],
      ['QA Engineer', '200', '165', '$80', '$16,000', '$13,200', '$2,800', '35', '$16,000'],
      ['Business Analyst', '50', '30', '$90', '$4,500', '$2,700', '$1,800', '20', '$4,500'],
      ['TOTAL PERSONNEL', '1,550', '1,145', 'Avg $97', '$153,000', '$111,650', '$41,350', '405', '$153,000'],
      ['', '', '', '', '', '', '', '', ''],
      
      // Budget Controls & Alerts
      ['BUDGET CONTROLS & ALERTS', '', '', '', '', '', '', '', ''],
      ['Control Type', 'Threshold', 'Current Status', 'Alert Level', 'Action Required', 'Owner', 'Due Date', 'Notes'],
      ['Category Variance', '>10% over budget', 'Personnel: 5% over', 'Medium', 'Monitor closely', 'PM', 'Weekly', 'Still within tolerance'],
      ['Total Budget Variance', '>5% over budget', '13.8% under budget', 'Green', 'Continue monitoring', 'PM', 'Monthly', 'Excellent performance'],
      ['Burn Rate Acceleration', '>20% increase', '5% increase this month', 'Low', 'No action needed', 'PM', 'N/A', 'Normal variation'],
      ['Approval Threshold', '>$5,000 single expense', '3 pending approvals', 'Medium', 'Process approvals', 'Sponsor', 'Dec 24', 'Year-end purchases'],
      ['Cash Flow', '<30 days runway', '60 days remaining', 'Green', 'Monitor cash flow', 'Finance', 'Weekly', 'Adequate reserves'],
      ['', '', '', '', '', '', '', '', ''],
      
      // Forecasting & Projections
      ['FORECASTING & PROJECTIONS', '', '', '', '', '', '', '', ''],
      ['Scenario', 'Assumption', 'Projected Total Cost', 'Variance to Budget', 'Confidence Level', 'Risk Factors', 'Mitigation', 'Probability'],
      ['Best Case', 'No scope changes, efficient delivery', '$245,000', '$55,000 under', '70%', 'Early completion possible', 'Maintain current pace', '25%'],
      ['Most Likely', 'Current trends continue', '$262,143', '$37,857 under', '80%', 'Minor scope adjustments', 'Active management', '50%'],
      ['Worst Case', 'Scope creep, resource constraints', '$295,000', '$5,000 under', '60%', 'Late delivery, quality issues', 'Contingency planning', '25%'],
      ['', '', '', '', '', '', '', '', ''],
      
      // Cost Optimization Opportunities
      ['COST OPTIMIZATION OPPORTUNITIES', '', '', '', '', '', '', '', ''],
      ['Opportunity', 'Current Cost', 'Optimized Cost', 'Potential Savings', 'Implementation Effort', 'Risk Level', 'Timeline', 'Owner'],
      ['Software License Optimization', '$18,000', '$15,000', '$3,000', 'Low', 'Low', '2 weeks', 'IT Admin'],
      ['Remote Work Travel Reduction', '$3,500', '$2,000', '$1,500', 'Low', 'Low', 'Immediate', 'PM'],
      ['Consultant vs Internal Resource', '$28,000', '$22,000', '$6,000', 'Medium', 'Medium', '4 weeks', 'PM'],
      ['Training Delivery Method', '$8,500', '$6,000', '$2,500', 'Low', 'Low', '2 weeks', 'HR'],
      ['Infrastructure Right-sizing', '$38,000', '$32,000', '$6,000', 'Medium', 'Medium', '3 weeks', 'DevOps'],
      ['TOTAL OPTIMIZATION', '$96,000', '$77,000', '$19,000', 'Various', 'Mixed', '1-4 weeks', 'Various'],
      ['', '', '', '', '', '', '', '', ''],
      
      // Risk Assessment
      ['BUDGET RISK ASSESSMENT', '', '', '', '', '', '', '', ''],
      ['Risk Factor', 'Probability', 'Impact', 'Cost Impact', 'Current Mitigation', 'Additional Actions', 'Owner', 'Status'],
      ['Scope Creep', 'Medium', 'High', '$15,000 - $30,000', 'Change control process', 'Stakeholder education', 'PM', 'Monitoring'],
      ['Resource Availability', 'Low', 'Medium', '$5,000 - $15,000', 'Cross-training plan', 'Backup resources identified', 'PM', 'Prepared'],
      ['Technology Challenges', 'Medium', 'Medium', '$10,000 - $20,000', 'Technical spikes completed', 'Architecture review', 'Tech Lead', 'Mitigated'],
      ['Vendor Price Changes', 'Low', 'Low', '$2,000 - $5,000', 'Contract negotiations', 'Alternative vendors', 'Procurement', 'Monitored'],
      ['Holiday Season Impact', 'High', 'Low', '$3,000 - $8,000', 'Holiday schedule planning', 'Buffer time included', 'PM', 'Managed'],
      ['', '', '', '', '', '', '', '', '']
    ];

    // Create worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(wsData);
    
    // Set column widths
    worksheet['!cols'] = [
      { width: 25 }, // Category/Role
      { width: 15 }, // Budgeted/Hours
      { width: 15 }, // Actual/Rate
      { width: 15 }, // Remaining/Cost
      { width: 15 }, // Variance
      { width: 12 }, // Variance %
      { width: 15 }, // Status
      { width: 18 }, // Burn Rate
      { width: 15 }  // Projected
    ];
    
    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Budget Tracker');

    // Create Financial Analysis worksheet
    const analysisData = [
      ['FINANCIAL ANALYSIS & METRICS', ''],
      ['', ''],
      ['Key Financial Metrics', ''],
      ['Metric', 'Value', 'Interpretation', 'Target Range'],
      ['Budget Performance Index (BPI)', '1.14', 'Under budget by 14%', '0.95 - 1.05'],
      ['Cost Performance Index (CPI)', '1.14', 'Efficient cost management', '>1.0'],
      ['Budget Utilization Rate', '61.2%', 'Good pace of spending', '60-80% at 70% completion'],
      ['Burn Rate Variance', '-5.2%', 'Spending slower than planned', '±10%'],
      ['Cost per Week', '$13,107', 'Current spending rate', '$15,000 planned'],
      ['Projected Cost at Completion', '$262,143', 'Forecast total cost', '$300,000 budget'],
      ['', ''],
      ['Budget Health Indicators', ''],
      ['Indicator', 'Status', 'Details'],
      ['Overall Budget Health', 'Healthy', 'Well under budget with good control'],
      ['Spending Velocity', 'Controlled', 'Spending slightly behind schedule'],
      ['Category Distribution', 'Balanced', 'Personnel costs as expected'],
      ['Risk Exposure', 'Low', 'Adequate contingency remaining'],
      ['Forecast Accuracy', 'High', 'Consistent with planned trajectory'],
      ['', ''],
      ['Cost Management Best Practices', ''],
      ['Practice', 'Current Implementation', 'Effectiveness'],
      ['Regular Budget Reviews', 'Weekly PM review, monthly stakeholder', 'High'],
      ['Approval Thresholds', '$5,000 for major purchases', 'Medium'],
      ['Variance Analysis', 'Monthly category variance review', 'High'],
      ['Forecasting', 'Rolling 3-month projections', 'High'],
      ['Cost Optimization', 'Quarterly optimization reviews', 'Medium'],
      ['Risk Management', 'Risk register with cost impacts', 'High'],
      ['', ''],
      ['Benchmark Comparisons', ''],
      ['Category', 'Industry Average', 'Our Project', 'Performance'],
      ['Personnel % of Budget', '60-70%', '61%', 'Good'],
      ['Infrastructure % of Budget', '15-20%', '15%', 'Good'],
      ['Software % of Budget', '8-12%', '8.3%', 'Good'],
      ['Contingency % of Budget', '5-10%', '6.7%', 'Adequate'],
      ['External Services %', '10-15%', '11.7%', 'Good'],
      ['', ''],
      ['Cash Flow Analysis', ''],
      ['Month', 'Opening Balance', 'Inflows', 'Outflows', 'Closing Balance'],
      ['Dec 2024', '$150,000', '$0', '$55,500', '$94,500'],
      ['Jan 2025', '$94,500', '$100,000', '$52,000', '$142,500'],
      ['Feb 2025', '$142,500', '$0', '$26,643', '$115,857'],
      ['Mar 2025', '$115,857', '$50,000', '$5,000', '$160,857'],
      ['', ''],
      ['ROI Analysis', ''],
      ['Benefit Category', 'Annual Value', 'Investment', 'ROI %'],
      ['Process Efficiency Gains', '$180,000', '$262,143', '69%'],
      ['Cost Reduction', '$75,000', '', '29%'],
      ['Revenue Increase', '$120,000', '', '46%'],
      ['Risk Mitigation Value', '$45,000', '', '17%'],
      ['Total Annual Benefits', '$420,000', '$262,143', '160%'],
      ['', ''],
      ['Budget Lessons Learned', ''],
      ['Area', 'Lesson', 'Future Application'],
      ['Estimation', 'Software licenses overestimated', 'Better vendor research'],
      ['Resource Planning', 'Good personnel cost control', 'Maintain current practices'],
      ['Contingency Usage', 'Contingency barely needed', 'Can reduce to 5% in future'],
      ['Travel Planning', 'Remote work reduced travel costs', 'Plan for hybrid model'],
      ['Vendor Management', 'Early vendor engagement saved costs', 'Start vendor talks earlier'],
      ['', '']
    ];

    const analysisWs = XLSX.utils.aoa_to_sheet(analysisData);
    analysisWs['!cols'] = [{ wch: 30 }, { wch: 20 }, { wch: 40 }];
    
    XLSX.utils.book_append_sheet(workbook, analysisWs, 'Financial Analysis');

    // Create Budget Templates worksheet
    const templatesData = [
      ['BUDGET PLANNING TEMPLATES & GUIDELINES', ''],
      ['', ''],
      ['Budget Planning Framework', ''],
      ['Phase', 'Activities', 'Deliverables', 'Timeline'],
      ['Initial Estimation', 'Resource planning, vendor quotes, historical data analysis', 'Preliminary budget', '2 weeks'],
      ['Detailed Planning', 'Work breakdown, resource allocation, risk assessment', 'Detailed budget plan', '1 week'],
      ['Approval Process', 'Stakeholder review, adjustments, formal approval', 'Approved budget', '1 week'],
      ['Execution Monitoring', 'Weekly tracking, variance analysis, reporting', 'Budget reports', 'Ongoing'],
      ['Control & Adjustment', 'Change control, reforecasting, optimization', 'Updated forecasts', 'Monthly'],
      ['', ''],
      ['Budget Categories Template', ''],
      ['Category', 'Typical % of Budget', 'Key Components', 'Estimation Method'],
      ['Personnel Costs', '50-70%', 'Salaries, benefits, contractor fees', 'Hours × rates'],
      ['Technology/Software', '10-20%', 'Licenses, subscriptions, development tools', 'Vendor quotes'],
      ['Infrastructure', '10-15%', 'Hardware, cloud services, networking', 'Capacity planning'],
      ['Training & Development', '3-5%', 'Courses, certifications, conferences', 'Training catalog'],
      ['Travel & Expenses', '2-5%', 'Travel, accommodation, meals', 'Trip planning'],
      ['External Services', '5-15%', 'Consultants, vendors, professional services', 'Statement of work'],
      ['Contingency', '5-10%', 'Risk buffer, scope changes', '% of total budget'],
      ['', ''],
      ['Estimation Techniques', ''],
      ['Technique', 'Best Used For', 'Accuracy', 'Effort Required'],
      ['Analogous Estimating', 'Similar past projects', 'Medium', 'Low'],
      ['Parametric Estimating', 'Well-defined parameters', 'High', 'Medium'],
      ['Bottom-up Estimating', 'Detailed work breakdown', 'High', 'High'],
      ['Three-point Estimating', 'Uncertain requirements', 'Medium-High', 'Medium'],
      ['Vendor Bidding', 'External services', 'High', 'Medium'],
      ['', ''],
      ['Burn Rate Calculation Methods', ''],
      ['Method', 'Formula', 'Use Case', 'Frequency'],
      ['Simple Burn Rate', 'Total Spent ÷ Time Period', 'Basic tracking', 'Weekly'],
      ['Planned vs Actual', '(Actual - Planned) ÷ Planned', 'Variance analysis', 'Monthly'],
      ['Forecast Burn Rate', 'Remaining Budget ÷ Remaining Time', 'Projection', 'Monthly'],
      ['Category Burn Rate', 'Category Spent ÷ Time Period', 'Category analysis', 'Monthly'],
      ['Trend Analysis', 'Moving average of burn rates', 'Pattern identification', 'Quarterly'],
      ['', ''],
      ['Budget Control Mechanisms', ''],
      ['Control', 'Trigger', 'Action', 'Responsible'],
      ['Spending Approval', '>$5,000 single expense', 'Formal approval required', 'Project Sponsor'],
      ['Variance Alert', '>10% category variance', 'Investigation and report', 'Project Manager'],
      ['Reforecasting', '>5% total budget variance', 'Updated projections', 'Project Manager'],
      ['Change Control', 'Scope change request', 'Budget impact assessment', 'Change Control Board'],
      ['Emergency Spending', 'Critical issue resolution', 'Post-facto approval', 'Project Sponsor'],
      ['', ''],
      ['Cost Optimization Strategies', ''],
      ['Strategy', 'Implementation', 'Potential Savings', 'Risk Level'],
      ['Vendor Negotiation', 'Annual contracts, volume discounts', '5-15%', 'Low'],
      ['Resource Optimization', 'Right-sizing, skill matching', '10-20%', 'Medium'],
      ['Technology Efficiency', 'Tool consolidation, automation', '15-25%', 'Medium'],
      ['Process Improvement', 'Eliminate waste, streamline workflows', '5-15%', 'Low'],
      ['Make vs Buy Analysis', 'Internal vs external delivery', '10-30%', 'High'],
      ['', ''],
      ['Financial Reporting Framework', ''],
      ['Report Type', 'Frequency', 'Audience', 'Key Metrics'],
      ['Budget Status Report', 'Weekly', 'Project team', 'Spend, variance, burn rate'],
      ['Financial Dashboard', 'Daily', 'Project manager', 'Real-time spend, alerts'],
      ['Executive Summary', 'Monthly', 'Stakeholders', 'Budget health, forecasts'],
      ['Variance Analysis', 'Monthly', 'Finance team', 'Detailed variances, explanations'],
      ['Forecast Update', 'Quarterly', 'Sponsors', 'Revised projections, scenarios'],
      ['', ''],
      ['Risk Management', ''],
      ['Risk Category', 'Mitigation Strategy', 'Cost Impact', 'Monitoring'],
      ['Budget Overrun', 'Regular monitoring, early warning system', 'High', 'Weekly reviews'],
      ['Scope Creep', 'Change control process, stakeholder management', 'Medium-High', 'Change requests'],
      ['Resource Costs', 'Contract negotiations, alternative resources', 'Medium', 'Market rates'],
      ['Technology Costs', 'Vendor management, competitive bidding', 'Low-Medium', 'Vendor performance'],
      ['External Factors', 'Contingency planning, flexible contracts', 'Variable', 'Market conditions'],
      ['', '']
    ];

    const templatesWs = XLSX.utils.aoa_to_sheet(templatesData);
    templatesWs['!cols'] = [{ wch: 25 }, { wch: 35 }, { wch: 25 }, { wch: 15 }];
    
    XLSX.utils.book_append_sheet(workbook, templatesWs, 'Planning Framework');

    // Generate and download file
    const fileName = 'Budget_Tracker_Burn_Rate_Template.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  const getBudgetStats = () => {
    const totalBudget = budgetItems.reduce((sum, item) => sum + item.budgeted, 0);
    const totalActual = budgetItems.reduce((sum, item) => sum + item.actual, 0);
    const totalRemaining = budgetItems.reduce((sum, item) => sum + item.remaining, 0);
    
    return {
      overBudget: budgetItems.filter(item => item.variance < 0).length,
      underBudget: budgetItems.filter(item => item.variance > 0).length,
      onTrack: budgetItems.filter(item => item.variance === 0).length,
      totalUtilization: Math.round((totalActual / totalBudget) * 100)
    };
  };

  const stats = getBudgetStats();
  const totalBudget = budgetItems.reduce((sum, item) => sum + item.budgeted, 0);
  const totalActual = budgetItems.reduce((sum, item) => sum + item.actual, 0);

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
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Budget Tracker &
                  <span className="text-accent-400"> Burn Rate</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Financial tracking template with budget vs. actual spending, burn rate analysis, and cost forecasting. 
                  Monitor project finances, control costs, and optimize budget performance.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Financial Tracking</div>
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
                    <div className="text-white">Cost Management</div>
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

      {/* Template Preview */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            
            {/* Controls */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-700">Budget Overview</h2>
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      Total: ${totalBudget.toLocaleString()}
                    </span>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      Spent: ${totalActual.toLocaleString()}
                    </span>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      Utilization: {stats.totalUtilization}%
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

            {/* Budget Category Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {budgetItems.map((item, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        $
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{item.category}</h3>
                        <p className="text-sm text-gray-600">{item.burnRate}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      item.status === 'Over Budget' ? 'bg-red-100 text-red-700' :
                      item.status === 'Under Budget' ? 'bg-green-100 text-green-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  
                  {/* Budget Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Budget Utilization</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {Math.round((item.actual / item.budgeted) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          item.variance < 0 ? 'bg-red-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${Math.min((item.actual / item.budgeted) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Spent: ${item.actual.toLocaleString()}</span>
                      <span>Budget: ${item.budgeted.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  {/* Financial Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Remaining:</span>
                      <div className="font-semibold text-gray-900">${item.remaining.toLocaleString()}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Variance:</span>
                      <div className={`font-semibold ${item.variance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {item.variance >= 0 ? '+' : ''}${item.variance.toLocaleString()} ({item.variancePercent})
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
                    <DollarSign className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Budget vs Actual</h4>
                  <p className="text-sm text-gray-600">Real-time tracking of planned vs actual spending</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Burn Rate Analysis</h4>
                  <p className="text-sm text-gray-600">Weekly and monthly burn rate calculations and trends</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <BarChart3 className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Cost Forecasting</h4>
                  <p className="text-sm text-gray-600">Predictive analysis and scenario planning</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Cost Control</h4>
                  <p className="text-sm text-gray-600">Budget alerts, thresholds, and optimization opportunities</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Master Project Financial Management?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> burn rate analysis</span> and cost forecasting tools.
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

export default BudgetTrackerTemplate; 