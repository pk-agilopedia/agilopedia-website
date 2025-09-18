import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, Briefcase, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProposalSection {
  section: string;
  content: string;
  isRequired?: boolean;
}

const ProjectProposalTemplate: React.FC = () => {
  const [sections, setSections] = useState<ProposalSection[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize project proposal sections
    const proposalSections: ProposalSection[] = [
      {
        section: "Executive Summary",
        content: "High-level overview of the project proposal and key value proposition",
        isRequired: true
      },
      {
        section: "Business Problem & Opportunity",
        content: "Clear definition of the business problem and opportunity being addressed",
        isRequired: true
      },
      {
        section: "Proposed Solution",
        content: "Detailed description of the proposed solution and approach",
        isRequired: true
      },
      {
        section: "Business Case & ROI",
        content: "Financial justification, return on investment, and cost-benefit analysis",
        isRequired: true
      },
      {
        section: "Project Scope & Objectives",
        content: "Clear project boundaries, objectives, and success criteria",
        isRequired: true
      },
      {
        section: "Timeline & Milestones",
        content: "Project timeline, key milestones, and delivery schedule",
        isRequired: true
      },
      {
        section: "Resource Requirements",
        content: "Team structure, skills needed, and resource allocation",
        isRequired: false
      },
      {
        section: "Risk Assessment",
        content: "Identified risks, mitigation strategies, and contingency plans",
        isRequired: false
      },
      {
        section: "Implementation Approach",
        content: "Methodology, phases, and implementation strategy",
        isRequired: true
      },
      {
        section: "Budget & Cost Breakdown",
        content: "Detailed budget estimation and cost breakdown by category",
        isRequired: true
      },
      {
        section: "Success Metrics & KPIs",
        content: "Key performance indicators and success measurement criteria",
        isRequired: false
      },
      {
        section: "Approval & Next Steps",
        content: "Decision timeline, approval process, and immediate next steps",
        isRequired: true
      }
    ];

    setSections(proposalSections);
  }, []);

  const downloadWord = () => {
    // Create Word document content with website color scheme
    const wordContent = `
<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
    <meta charset="utf-8">
    <title>Project Proposal</title>
    <!--[if gte mso 9]>
    <xml>
        <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>90</w:Zoom>
            <w:DoNotOptimizeForBrowser/>
        </w:WordDocument>
    </xml>
    <![endif]-->
    <style>
    @page {
        margin: 1in;
        mso-header-margin: 0.5in;
        mso-footer-margin: 0.5in;
    }

    body {
        font-family: "Segoe UI", sans-serif;
        font-size: 11pt;
        color: #333;
        line-height: 1.5;
    }

    .cover-page {
        text-align: center;
        padding: 150px 40px;
        page-break-after: always;
        border: none;
        background: #fff;
    }

    .cover-title {
        font-size: 32pt;
        font-weight: 600;
        color: #111;
        margin-bottom: 20px;
    }

    .cover-project-name {
        font-size: 18pt;
        color: #555;
        margin-bottom: 20px;
    }

    .cover-subtitle {
        font-size: 14pt;
        color: #777;
        margin-bottom: 40px;
    }

    .cover-info {
        text-align: left;
        display: inline-block;
        margin-top: 30px;
        font-size: 10pt;
    }

    .cover-info strong {
        display: inline-block;
        width: 150px;
        color: #333;
    }

    .toc-page {
        page-break-before: always;
        page-break-after: always;
        padding: 0;
    }

    .toc-title {
        font-size: 16pt;
        font-weight: bold;
        margin-bottom: 20px;
        border-bottom: 1px solid #ccc;
        padding-bottom: 10px;
    }

    .toc-item {
        display: flex;
        justify-content: space-between;
        font-size: 11pt;
        padding: 2px 0;
    }

    .toc-section {
        color: #222;
    }

    .toc-page-num {
        color: #777;
    }

    .header {
        text-align: center;
        margin-bottom: 40px;
    }

    .title {
        font-size: 18pt;
        font-weight: bold;
        color: #111;
    }

    .subtitle {
        font-size: 11pt;
        color: #777;
        margin-top: 5px;
    }

    .proposal-info {
        margin-top: 20px;
        font-size: 10pt;
    }

    .section {
        margin-bottom: 30px;
    }

    .section-title {
        font-size: 14pt;
        font-weight: bold;
        color: #111;
        margin-top: 40px;
        margin-bottom: 10px;
        border-bottom: 1px solid #ccc;
        padding-bottom: 5px;
    }

    .subsection-title {
        font-size: 11pt;
        font-weight: bold;
        color: #444;
        margin-top: 20px;
        margin-bottom: 5px;
    }

    table {
        width: 100%;
        border-collapse: collapse;
        margin: 15px 0;
    }

    th, td {
        border: 1px solid #ccc;
        padding: 8px;
        text-align: left;
        font-size: 10pt;
    }

    th {
        background-color: #f5f5f5;
        font-weight: bold;
    }

    .info-box {
        border-left: 3px solid #999;
        background-color: #f9f9f9;
        padding: 10px 15px;
        margin: 15px 0;
        font-size: 10pt;
    }

    ul, ol {
        margin-top: 5px;
        margin-bottom: 5px;
        padding-left: 20px;
    }

    ul li, ol li {
        margin-bottom: 4px;
    }

    strong {
        color: #111;
    }

    .footer {
        border-top: 1px solid #ddd;
        margin-top: 50px;
        padding-top: 10px;
        text-align: center;
        font-size: 9pt;
        color: #777;
    }
</style>

</head>
<body>
    <div class="header">
        <div class="title">[Project Name] - Project Proposal</div>
        <div class="subtitle">Comprehensive Business Case and Implementation Plan</div>
        <div class="proposal-info">
            <strong>Proposal Number:</strong> <span class="proposal-number">[PROP-YYYY-###]</span> &nbsp;&nbsp;&nbsp;
            <strong>Prepared By:</strong> [Your Name/Team] &nbsp;&nbsp;&nbsp;
            <strong>Date:</strong> [Proposal Date] &nbsp;&nbsp;&nbsp;
            <strong>Review Date:</strong> [Review Due Date]
        </div>
    </div>

    <div class="section">
        <div class="section-title">📋 Executive Summary</div>
        <div class="executive-summary">
            <p><strong>Project Overview:</strong> [Provide a concise 2-3 sentence summary of what the project aims to achieve and why it's important to the organization.]</p>
            
            <div class="subsection-title">Key Value Proposition</div>
            <div class="key-benefit">
                <strong>Primary Benefit:</strong> [Main business value or competitive advantage this project will deliver]
            </div>
            <div class="key-benefit">
                <strong>Expected ROI:</strong> <span class="roi-badge">[X]% ROI</span> over [timeframe] with payback period of [X] months
            </div>
            <div class="key-benefit">
                <strong>Strategic Alignment:</strong> [How this project supports key business objectives and strategic initiatives]
            </div>

            <div class="subsection-title">Investment Summary</div>
            <ul>
                <li><strong>Total Investment:</strong> $[XXX,XXX] over [timeframe]</li>
                <li><strong>Expected Annual Savings:</strong> $[XXX,XXX]</li>
                <li><strong>Net Present Value (NPV):</strong> $[XXX,XXX]</li>
                <li><strong>Implementation Timeline:</strong> [X] months</li>
            </ul>

            <div class="info-box">
                <strong>Recommendation:</strong> We recommend [approval/conditional approval/further analysis] based on [key justification factors].
            </div>
        </div>
    </div>

    <div class="section">
        <div class="section-title">🎯 Business Problem & Opportunity</div>
        
        <div class="subsection-title">Current State Analysis</div>
        <p><strong>Problem Statement:</strong> [Clearly articulate the business problem or opportunity that needs to be addressed]</p>
        
        <div class="subsection-title">Pain Points & Challenges</div>
        <ul>
            <li><strong>Operational Challenges:</strong> [Describe current operational inefficiencies or bottlenecks]</li>
            <li><strong>Financial Impact:</strong> [Quantify the cost of inaction - lost revenue, increased costs, etc.]</li>
            <li><strong>Competitive Disadvantage:</strong> [How current state impacts competitive position]</li>
            <li><strong>Compliance/Risk Issues:</strong> [Any regulatory or risk concerns that need addressing]</li>
        </ul>

        <div class="subsection-title">Market Opportunity</div>
        <table>
            <tr>
                <th>Opportunity Area</th>
                <th>Current State</th>
                <th>Potential Impact</th>
                <th>Timeframe</th>
            </tr>
            <tr>
                <td>[Opportunity 1]</td>
                <td>[Current performance/metrics]</td>
                <td>[Expected improvement]</td>
                <td>[When benefits realized]</td>
            </tr>
            <tr>
                <td>[Opportunity 2]</td>
                <td>[Current performance/metrics]</td>
                <td>[Expected improvement]</td>
                <td>[When benefits realized]</td>
            </tr>
            <tr>
                <td>[Opportunity 3]</td>
                <td>[Current performance/metrics]</td>
                <td>[Expected improvement]</td>
                <td>[When benefits realized]</td>
            </tr>
        </table>

        <div class="highlight-box">
            <strong>Cost of Inaction:</strong> If no action is taken, the organization faces potential losses of $[XXX,XXX] annually and risks [specific business impacts].
        </div>
    </div>

    <div class="section">
        <div class="section-title">💡 Proposed Solution</div>
        
        <div class="subsection-title">Solution Overview</div>
        <p>[Provide a comprehensive description of the proposed solution, including key components, features, and capabilities]</p>

        <div class="subsection-title">Key Solution Components</div>
        <ul>
            <li><strong>Component 1:</strong> [Description and purpose]</li>
            <li><strong>Component 2:</strong> [Description and purpose]</li>
            <li><strong>Component 3:</strong> [Description and purpose]</li>
            <li><strong>Component 4:</strong> [Description and purpose]</li>
        </ul>

        <div class="subsection-title">Technology & Architecture</div>
        <p><strong>Technical Approach:</strong> [High-level technical architecture and approach]</p>
        <p><strong>Integration Requirements:</strong> [How solution integrates with existing systems]</p>
        <p><strong>Scalability & Performance:</strong> [How solution addresses scalability needs]</p>

        <div class="subsection-title">Alternative Solutions Considered</div>
        <table>
            <tr>
                <th>Alternative</th>
                <th>Pros</th>
                <th>Cons</th>
                <th>Cost</th>
                <th>Recommendation</th>
            </tr>
            <tr>
                <td>[Alternative 1]</td>
                <td>[Key advantages]</td>
                <td>[Key disadvantages]</td>
                <td>$[XXX,XXX]</td>
                <td><span class="status-pending">Not Recommended</span></td>
            </tr>
            <tr>
                <td>[Alternative 2]</td>
                <td>[Key advantages]</td>
                <td>[Key disadvantages]</td>
                <td>$[XXX,XXX]</td>
                <td><span class="status-pending">Consider for Phase 2</span></td>
            </tr>
            <tr>
                <td>[Proposed Solution]</td>
                <td>[Key advantages]</td>
                <td>[Key disadvantages]</td>
                <td>$[XXX,XXX]</td>
                <td><span class="status-approved">Recommended</span></td>
            </tr>
        </table>
    </div>

    <div class="section">
        <div class="section-title">💰 Business Case & ROI Analysis</div>
        
        <div class="subsection-title">Financial Summary</div>
        <table class="cost-table">
            <tr>
                <th>Financial Metric</th>
                <th>Year 1</th>
                <th>Year 2</th>
                <th>Year 3</th>
                <th>Total (3 Years)</th>
            </tr>
            <tr>
                <td><strong>Investment Costs</strong></td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
            </tr>
            <tr>
                <td><strong>Operational Savings</strong></td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
            </tr>
            <tr>
                <td><strong>Revenue Growth</strong></td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
            </tr>
            <tr>
                <td><strong>Net Benefit</strong></td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
            </tr>
        </table>

        <div class="subsection-title">Return on Investment (ROI) Metrics</div>
        <div class="highlight-box">
            <ul>
                <li><strong>ROI:</strong> <span class="roi-badge">[XXX]%</span> over 3 years</li>
                <li><strong>Payback Period:</strong> [X.X] months</li>
                <li><strong>Net Present Value (NPV):</strong> $[XXX,XXX] (at [X]% discount rate)</li>
                <li><strong>Internal Rate of Return (IRR):</strong> [XX]%</li>
            </ul>
        </div>

        <div class="subsection-title">Benefit Categories</div>
        <ul>
            <li><strong>Cost Reduction:</strong> $[XXX,XXX] annually through [specific areas of savings]</li>
            <li><strong>Revenue Generation:</strong> $[XXX,XXX] annually through [specific revenue opportunities]</li>
            <li><strong>Productivity Gains:</strong> [X]% improvement in [key processes/metrics]</li>
            <li><strong>Risk Mitigation:</strong> Avoided costs of $[XXX,XXX] through [risk reduction areas]</li>
        </ul>
    </div>

    <div class="section">
        <div class="section-title">🎯 Project Scope & Objectives</div>
        
        <div class="subsection-title">Project Objectives</div>
        <table>
            <tr>
                <th>Objective</th>
                <th>Success Criteria</th>
                <th>Measurement Method</th>
                <th>Target Date</th>
            </tr>
            <tr>
                <td>[Primary Objective 1]</td>
                <td>[Specific, measurable criteria]</td>
                <td>[How success will be measured]</td>
                <td>[Target completion date]</td>
            </tr>
            <tr>
                <td>[Primary Objective 2]</td>
                <td>[Specific, measurable criteria]</td>
                <td>[How success will be measured]</td>
                <td>[Target completion date]</td>
            </tr>
            <tr>
                <td>[Primary Objective 3]</td>
                <td>[Specific, measurable criteria]</td>
                <td>[How success will be measured]</td>
                <td>[Target completion date]</td>
            </tr>
        </table>

        <div class="subsection-title">Project Scope</div>
        <div class="info-box">
            <strong>In Scope:</strong>
            <ul>
                <li>[Specific deliverable or component included]</li>
                <li>[Specific deliverable or component included]</li>
                <li>[Specific deliverable or component included]</li>
                <li>[Specific deliverable or component included]</li>
            </ul>
        </div>

        <div class="info-box">
            <strong>Out of Scope:</strong>
            <ul>
                <li>[Specific item explicitly excluded]</li>
                <li>[Specific item explicitly excluded]</li>
                <li>[Specific item explicitly excluded]</li>
            </ul>
        </div>

        <div class="subsection-title">Success Metrics & KPIs</div>
        <ul>
            <li><strong>Performance Metrics:</strong> [Key performance indicators and targets]</li>
            <li><strong>Quality Metrics:</strong> [Quality measures and acceptance criteria]</li>
            <li><strong>User Adoption:</strong> [User adoption targets and measurements]</li>
            <li><strong>Financial Metrics:</strong> [Financial performance indicators]</li>
        </ul>
    </div>

    <div class="section">
        <div class="section-title">📅 Timeline & Milestones</div>
        
        <div class="subsection-title">Project Timeline Overview</div>
        <p><strong>Total Duration:</strong> [X] months from project initiation to go-live</p>
        <p><strong>Start Date:</strong> [Proposed start date]</p>
        <p><strong>Go-Live Date:</strong> [Target completion date]</p>

        <div class="subsection-title">Key Milestones</div>
        <table class="timeline-table">
            <tr>
                <th>Phase</th>
                <th>Milestone</th>
                <th>Duration</th>
                <th>Target Date</th>
                <th>Key Deliverables</th>
            </tr>
            <tr>
                <td>Phase 1</td>
                <td>[Milestone Name]</td>
                <td>[X] weeks</td>
                <td>[Date]</td>
                <td>[Key deliverables]</td>
            </tr>
            <tr>
                <td>Phase 2</td>
                <td>[Milestone Name]</td>
                <td>[X] weeks</td>
                <td>[Date]</td>
                <td>[Key deliverables]</td>
            </tr>
            <tr>
                <td>Phase 3</td>
                <td>[Milestone Name]</td>
                <td>[X] weeks</td>
                <td>[Date]</td>
                <td>[Key deliverables]</td>
            </tr>
            <tr>
                <td>Phase 4</td>
                <td>[Milestone Name]</td>
                <td>[X] weeks</td>
                <td>[Date]</td>
                <td>[Key deliverables]</td>
            </tr>
        </table>

        <div class="subsection-title">Critical Path Dependencies</div>
        <ul>
            <li><strong>Dependency 1:</strong> [Description and impact on timeline]</li>
            <li><strong>Dependency 2:</strong> [Description and impact on timeline]</li>
            <li><strong>Dependency 3:</strong> [Description and impact on timeline]</li>
        </ul>
    </div>

    <div class="section">
        <div class="section-title">⚠️ Risk Assessment</div>
        
        <div class="subsection-title">Risk Analysis</div>
        <table>
            <tr>
                <th>Risk</th>
                <th>Impact</th>
                <th>Probability</th>
                <th>Risk Level</th>
                <th>Mitigation Strategy</th>
            </tr>
            <tr>
                <td>[Risk Description 1]</td>
                <td>High</td>
                <td>Medium</td>
                <td><span class="priority-high">High</span></td>
                <td>[Mitigation approach]</td>
            </tr>
            <tr>
                <td>[Risk Description 2]</td>
                <td>Medium</td>
                <td>Medium</td>
                <td><span class="priority-medium">Medium</span></td>
                <td>[Mitigation approach]</td>
            </tr>
            <tr>
                <td>[Risk Description 3]</td>
                <td>Low</td>
                <td>High</td>
                <td><span class="priority-medium">Medium</span></td>
                <td>[Mitigation approach]</td>
            </tr>
            <tr>
                <td>[Risk Description 4]</td>
                <td>Low</td>
                <td>Low</td>
                <td><span class="priority-low">Low</span></td>
                <td>[Mitigation approach]</td>
            </tr>
        </table>

        <div class="subsection-title">Contingency Plans</div>
        <ul>
            <li><strong>Budget Contingency:</strong> [X]% additional budget allocated for risk mitigation</li>
            <li><strong>Schedule Buffer:</strong> [X] weeks buffer built into critical milestones</li>
            <li><strong>Alternative Approaches:</strong> [Backup plans for key components]</li>
        </ul>
    </div>

    <div class="section">
        <div class="section-title">📊 Budget & Cost Breakdown</div>
        
        <div class="subsection-title">Total Investment Summary</div>
        <table class="cost-table">
            <tr>
                <th>Cost Category</th>
                <th>One-Time Costs</th>
                <th>Annual Recurring</th>
                <th>3-Year Total</th>
                <th>% of Total</th>
            </tr>
            <tr>
                <td><strong>Personnel Costs</strong></td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>[XX]%</td>
            </tr>
            <tr>
                <td><strong>Technology/Software</strong></td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>[XX]%</td>
            </tr>
            <tr>
                <td><strong>External Services</strong></td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>[XX]%</td>
            </tr>
            <tr>
                <td><strong>Training & Change Mgmt</strong></td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>[XX]%</td>
            </tr>
            <tr>
                <td><strong>Contingency ([X]%)</strong></td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>$[XXX,XXX]</td>
                <td>[XX]%</td>
            </tr>
            <tr style="background-color: #0f766e; color: white;">
                <td><strong>TOTAL PROJECT COST</strong></td>
                <td><strong>$[XXX,XXX]</strong></td>
                <td><strong>$[XXX,XXX]</strong></td>
                <td><strong>$[XXX,XXX]</strong></td>
                <td><strong>100%</strong></td>
            </tr>
        </table>

        <div class="subsection-title">Funding Sources</div>
        <ul>
            <li><strong>Capital Budget:</strong> $[XXX,XXX] ([XX]% of total)</li>
            <li><strong>Operational Budget:</strong> $[XXX,XXX] ([XX]% of total)</li>
            <li><strong>Department Contribution:</strong> $[XXX,XXX] ([XX]% of total)</li>
        </ul>
    </div>

    <div class="section">
        <div class="section-title">✅ Approval & Next Steps</div>
        
        <div class="subsection-title">Decision Framework</div>
        <table>
            <tr>
                <th>Decision Criteria</th>
                <th>Weight</th>
                <th>Score (1-5)</th>
                <th>Weighted Score</th>
                <th>Comments</th>
            </tr>
            <tr>
                <td>Strategic Alignment</td>
                <td>25%</td>
                <td>[X]</td>
                <td>[X.X]</td>
                <td>[Assessment notes]</td>
            </tr>
            <tr>
                <td>Financial Return</td>
                <td>30%</td>
                <td>[X]</td>
                <td>[X.X]</td>
                <td>[Assessment notes]</td>
            </tr>
            <tr>
                <td>Risk Level</td>
                <td>20%</td>
                <td>[X]</td>
                <td>[X.X]</td>
                <td>[Assessment notes]</td>
            </tr>
            <tr>
                <td>Implementation Feasibility</td>
                <td>25%</td>
                <td>[X]</td>
                <td>[X.X]</td>
                <td>[Assessment notes]</td>
            </tr>
            <tr style="background-color: #14b8a6; color: white;">
                <td><strong>TOTAL SCORE</strong></td>
                <td><strong>100%</strong></td>
                <td><strong>-</strong></td>
                <td><strong>[X.X]</strong></td>
                <td><strong>Recommendation: [Approve/Reject/Modify]</strong></td>
            </tr>
        </table>

        <div class="subsection-title">Approval Process</div>
        <ol>
            <li><strong>Initial Review:</strong> [Date] - Department leadership review</li>
            <li><strong>Technical Review:</strong> [Date] - IT and technical stakeholder review</li>
            <li><strong>Financial Review:</strong> [Date] - Finance and budget committee review</li>
            <li><strong>Executive Approval:</strong> [Date] - Final executive decision</li>
        </ol>

        <div class="subsection-title">Immediate Next Steps</div>
        <div class="highlight-box">
            <strong>Upon Approval:</strong>
            <ul>
                <li><strong>Week 1:</strong> [Immediate action items]</li>
                <li><strong>Week 2-4:</strong> [Planning and setup activities]</li>
                <li><strong>Month 2:</strong> [Project initiation activities]</li>
            </ul>
        </div>

        <div class="info-box">
            <strong>Contact Information:</strong><br>
            <strong>Project Sponsor:</strong> [Name, Title, Email, Phone]<br>
            <strong>Project Manager:</strong> [Name, Title, Email, Phone]<br>
            <strong>Business Lead:</strong> [Name, Title, Email, Phone]
        </div>
    </div>

    <div class="footer">
        <p><strong>[Company Name]</strong> - [Department/Division]</p>
        <p>For questions or additional information, contact: [contact-email@company.com]</p>
        <p>Proposal prepared on [Date] | Document version [X.X]</p>
    </div>
</body>
</html>`;

    // Create and download as Word document
    const blob = new Blob([wordContent], { 
      type: 'application/msword' 
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Project_Proposal_Template.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
                  <Briefcase className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Word Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Project Proposal
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Comprehensive project proposal template with business justification, ROI analysis, and approval framework. 
                  Create compelling proposals that secure stakeholder buy-in and project approval.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Project Proposal</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Format</div>
                    <div className="text-white">Word (.doc)</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Sections</div>
                    <div className="text-white">{sections.length} Comprehensive</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Usage</div>
                    <div className="text-white">Business Case</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Briefcase className="h-32 w-32 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Template Sections */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            
            {/* Controls */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-700">Project Proposal Sections</h2>
                  <span className="bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-medium">
                    {sections.filter(s => s.isRequired).length} Required
                  </span>
                </div>
                <button 
                  onClick={downloadWord}
                  className="btn btn-accent rounded-xl px-6 py-3 font-semibold flex items-center gap-2 hover:shadow-lg transition-all"
                >
                  <Download className="h-4 w-4" />
                  Download Template
                </button>
              </div>
            </div>

            {/* Sections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {sections.map((section, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                        section.isRequired ? 'bg-accent-600' : 'bg-gray-400'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{section.section}</h3>
                        {section.isRequired && (
                          <span className="text-xs text-accent-600 font-medium">Required</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {section.content}
                  </p>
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
                  <h4 className="font-semibold text-gray-900 mb-2">Business Justification</h4>
                  <p className="text-sm text-gray-600">Complete ROI analysis and cost-benefit breakdown</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Financial Analysis</h4>
                  <p className="text-sm text-gray-600">NPV, IRR, payback period, and investment metrics</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Calendar className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Implementation Plan</h4>
                  <p className="text-sm text-gray-600">Timeline, milestones, and resource requirements</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Award className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Risk Assessment</h4>
                  <p className="text-sm text-gray-600">Risk analysis, mitigation strategies, and contingency planning</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Create Your Proposal?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">{sections.length} comprehensive sections</span> with 
                    <span className="font-semibold text-accent-600"> financial analysis</span> and approval framework.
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

export default ProjectProposalTemplate; 