import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Presentation, Users, Target, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PptxGenJS from 'pptxgenjs';

interface KickoffElement {
  element: string;
  description: string;
  category: 'Introduction' | 'Planning' | 'Execution';
}

const ProjectKickoffTemplate: React.FC = () => {
  const [kickoffElements, setKickoffElements] = useState<KickoffElement[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize project kickoff elements
    const elements: KickoffElement[] = [
      // Introduction Elements
      {
        element: "Project Overview",
        description: "High-level project summary including objectives, scope, and expected outcomes",
        category: "Introduction"
      },
      {
        element: "Business Justification",
        description: "Clear articulation of why the project is needed and its business value",
        category: "Introduction"
      },
      {
        element: "Stakeholder Introductions",
        description: "Introduction of key team members, sponsors, and stakeholders with their roles",
        category: "Introduction"
      },
      {
        element: "Project Vision & Goals",
        description: "Inspiring vision statement and SMART goals that drive project success",
        category: "Introduction"
      },
      {
        element: "Success Criteria",
        description: "Clear definition of what success looks like and how it will be measured",
        category: "Introduction"
      },
      // Planning Elements
      {
        element: "Project Scope",
        description: "Detailed scope definition including what's included and excluded from the project",
        category: "Planning"
      },
      {
        element: "Timeline & Milestones",
        description: "High-level project timeline with key milestones and delivery dates",
        category: "Planning"
      },
      {
        element: "Resource Requirements",
        description: "Overview of human resources, budget, and infrastructure needed",
        category: "Planning"
      },
      {
        element: "Roles & Responsibilities",
        description: "Clear definition of team roles, responsibilities, and accountability structure",
        category: "Planning"
      },
      {
        element: "Communication Plan",
        description: "How the team will communicate, meeting cadence, and reporting structure",
        category: "Planning"
      },
      // Execution Elements
      {
        element: "Risk Assessment",
        description: "Key risks identified and initial mitigation strategies",
        category: "Execution"
      },
      {
        element: "Project Methodology",
        description: "Approach and methodology that will be used to execute the project",
        category: "Execution"
      },
      {
        element: "Quality Standards",
        description: "Quality expectations, standards, and review processes",
        category: "Execution"
      },
      {
        element: "Change Management",
        description: "How changes will be managed and controlled throughout the project",
        category: "Execution"
      },
      {
        element: "Next Steps",
        description: "Immediate action items and next steps following the kickoff meeting",
        category: "Execution"
      }
    ];

    setKickoffElements(elements);
  }, []);

  const downloadPowerPoint = () => {
    // Create new presentation
    const pres = new PptxGenJS();
    
    // Set presentation properties
    pres.author = 'Agilopedia Team';
    pres.company = 'Agilopedia';
    pres.title = 'Project Kickoff Presentation Template';
    pres.subject = 'Project Management Template';

    // Define color scheme - Agilopedia Brand Colors
    const colors = {
      primary: '34495E',      // Dark slate (primary-700)
      primaryLight: '4F6D7A', // Steel blue (primary-600)
      accent: '95D5B2',       // Sage green (accent-600)
      accentDark: '52B788',   // Emerald sage (accent-800)
      secondary: 'D16277',    // Muted coral (secondary-700)
      success: '74C69D',      // Forest mint (accent-700)
      background: 'f0f7ff',   // Light blue (primary-50)
      backgroundGray: 'f8fafc', // Very light gray
      white: 'ffffff',
      textDark: '1C2833',     // Deep slate (primary-900)
      textMedium: '2C3E50'    // Midnight blue (primary-800)
    };

    // Slide 1: Title Slide
    const slide1 = pres.addSlide();
    slide1.background = { color: colors.primary };
    
    slide1.addText('PROJECT KICKOFF', {
      x: 1, y: 1.5, w: 8, h: 1.5,
      fontSize: 48, bold: true, color: colors.white,
      align: 'center', fontFace: 'Calibri'
    });
    
    slide1.addText('[PROJECT NAME]', {
      x: 1, y: 3, w: 8, h: 1,
      fontSize: 36, color: colors.accent,
      align: 'center', fontFace: 'Calibri'
    });
    
    slide1.addText('[DATE] | [PROJECT MANAGER NAME]', {
      x: 1, y: 4.5, w: 8, h: 0.5,
      fontSize: 18, color: colors.white,
      align: 'center', fontFace: 'Calibri'
    });

    // Slide 2: Agenda
    const slide2 = pres.addSlide();
    slide2.background = { color: colors.white };
    
    slide2.addText('Agenda', {
      x: 0.5, y: 0.3, w: 9, h: 0.8,
      fontSize: 36, bold: true, color: colors.primary,
      fontFace: 'Calibri'
    });
    
    const agendaItems = [
      '1. Welcome & Introductions',
      '2. Project Overview & Objectives',
      '3. Scope & Deliverables',
      '4. Timeline & Milestones',
      '5. Team Roles & Responsibilities',
      '6. Communication Plan',
      '7. Risk Assessment',
      '8. Next Steps & Q&A'
    ];
    
    agendaItems.forEach((item, index) => {
      slide2.addText(item, {
        x: 1, y: 1.3 + (index * 0.5), w: 8, h: 0.4,
        fontSize: 18, color: colors.textMedium,
        fontFace: 'Calibri'
      });
    });

    // Slide 3: Welcome & Introductions
    const slide3 = pres.addSlide();
    slide3.background = { color: colors.white };
    
    slide3.addText('Welcome & Introductions', {
      x: 0.5, y: 0.3, w: 9, h: 0.8,
      fontSize: 36, bold: true, color: colors.primary,
      fontFace: 'Calibri'
    });
    
    slide3.addText('Key Stakeholders & Team Members', {
      x: 0.5, y: 1.2, w: 9, h: 0.5,
      fontSize: 20, bold: true, color: colors.textMedium,
      fontFace: 'Calibri'
    });
    
    const teamRoles = [
      { role: 'Project Sponsor', name: '[Name]', responsibility: 'Executive oversight and decision making' },
      { role: 'Project Manager', name: '[Name]', responsibility: 'Day-to-day project management' },
      { role: 'Business Owner', name: '[Name]', responsibility: 'Business requirements and acceptance' },
      { role: 'Technical Lead', name: '[Name]', responsibility: 'Technical architecture and development' },
      { role: 'Quality Assurance', name: '[Name]', responsibility: 'Testing and quality validation' }
    ];
    
    teamRoles.forEach((member, index) => {
      const yPos = 1.8 + (index * 0.6);
      slide3.addText(`${member.role}:`, {
        x: 1, y: yPos, w: 2, h: 0.3,
        fontSize: 14, bold: true, color: colors.primary,
        fontFace: 'Calibri'
      });
      slide3.addText(`${member.name}`, {
        x: 3, y: yPos, w: 2, h: 0.3,
        fontSize: 14, color: colors.textMedium,
        fontFace: 'Calibri'
      });
      slide3.addText(`${member.responsibility}`, {
        x: 5, y: yPos, w: 4, h: 0.3,
        fontSize: 12, color: colors.textMedium,
        fontFace: 'Calibri'
      });
    });

    // Slide 4: Project Overview
    const slide4 = pres.addSlide();
    slide4.background = { color: colors.white };
    
    slide4.addText('Project Overview', {
      x: 0.5, y: 0.3, w: 9, h: 0.8,
      fontSize: 36, bold: true, color: colors.primary,
      fontFace: 'Calibri'
    });
    
    slide4.addText('What We\'re Building', {
      x: 0.5, y: 1.2, w: 4.25, h: 0.5,
      fontSize: 18, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    slide4.addText('[Insert project description here. Explain what the project will deliver, its main purpose, and how it fits into the broader organizational strategy.]', {
      x: 0.5, y: 1.7, w: 4.25, h: 1.5,
      fontSize: 12, color: colors.textMedium,
      fontFace: 'Calibri'
    });
    
    slide4.addText('Why It Matters', {
      x: 5.25, y: 1.2, w: 4.25, h: 0.5,
      fontSize: 18, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    slide4.addText('[Explain the business value, problems being solved, and benefits to the organization and users.]', {
      x: 5.25, y: 1.7, w: 4.25, h: 1.5,
      fontSize: 12, color: colors.textMedium,
      fontFace: 'Calibri'
    });
    
    slide4.addText('Success Looks Like', {
      x: 0.5, y: 3.5, w: 9, h: 0.5,
      fontSize: 18, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    const successCriteria = [
      '✓ [Success criterion 1]',
      '✓ [Success criterion 2]',
      '✓ [Success criterion 3]',
      '✓ [Success criterion 4]'
    ];
    
    successCriteria.forEach((criterion, index) => {
      slide4.addText(criterion, {
        x: 1, y: 4 + (index * 0.3), w: 8, h: 0.3,
        fontSize: 14, color: colors.success,
        fontFace: 'Calibri'
      });
    });

    // Slide 5: Project Scope
    const slide5 = pres.addSlide();
    slide5.background = { color: colors.white };
    
    slide5.addText('Project Scope', {
      x: 0.5, y: 0.3, w: 9, h: 0.8,
      fontSize: 36, bold: true, color: colors.primary,
      fontFace: 'Calibri'
    });
    
    slide5.addText('In Scope', {
      x: 0.5, y: 1.2, w: 4.25, h: 0.5,
      fontSize: 20, bold: true, color: colors.success,
      fontFace: 'Calibri'
    });
    
    const inScopeItems = [
      '• [Deliverable 1]',
      '• [Deliverable 2]',
      '• [Deliverable 3]',
      '• [Deliverable 4]',
      '• [Deliverable 5]'
    ];
    
    inScopeItems.forEach((item, index) => {
      slide5.addText(item, {
        x: 0.5, y: 1.7 + (index * 0.3), w: 4.25, h: 0.3,
        fontSize: 14, color: colors.textMedium,
        fontFace: 'Calibri'
      });
    });
    
    slide5.addText('Out of Scope', {
      x: 5.25, y: 1.2, w: 4.25, h: 0.5,
      fontSize: 20, bold: true, color: colors.secondary,
      fontFace: 'Calibri'
    });
    
    const outOfScopeItems = [
      '• [Exclusion 1]',
      '• [Exclusion 2]',
      '• [Exclusion 3]',
      '• [Future enhancement 1]',
      '• [Future enhancement 2]'
    ];
    
    outOfScopeItems.forEach((item, index) => {
      slide5.addText(item, {
        x: 5.25, y: 1.7 + (index * 0.3), w: 4.25, h: 0.3,
        fontSize: 14, color: colors.textMedium,
        fontFace: 'Calibri'
      });
    });
    
    slide5.addText('Key Assumptions', {
      x: 0.5, y: 3.5, w: 9, h: 0.5,
      fontSize: 18, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    const assumptions = [
      '• [Assumption 1]',
      '• [Assumption 2]',
      '• [Assumption 3]'
    ];
    
    assumptions.forEach((assumption, index) => {
      slide5.addText(assumption, {
        x: 1, y: 4 + (index * 0.3), w: 8, h: 0.3,
        fontSize: 14, color: colors.textMedium,
        fontFace: 'Calibri'
      });
    });

    // Slide 6: Timeline & Milestones
    const slide6 = pres.addSlide();
    slide6.background = { color: colors.white };
    
    slide6.addText('Timeline & Key Milestones', {
      x: 0.5, y: 0.3, w: 9, h: 0.8,
      fontSize: 36, bold: true, color: colors.primary,
      fontFace: 'Calibri'
    });
    
    slide6.addText('Project Duration: [X] months ([Start Date] - [End Date])', {
      x: 0.5, y: 1.2, w: 9, h: 0.5,
      fontSize: 16, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    const milestones = [
      { phase: 'Phase 1: Planning', milestone: 'Project Charter Approved', date: '[Date]', duration: 2 },
      { phase: 'Phase 2: Design', milestone: 'Requirements Finalized', date: '[Date]', duration: 3 },
      { phase: 'Phase 3: Development', milestone: 'Solution Design Complete', date: '[Date]', duration: 4 },
      { phase: 'Phase 4: Testing', milestone: 'Development Complete', date: '[Date]', duration: 2 },
      { phase: 'Phase 5: Deployment', milestone: 'Testing Complete', date: '[Date]', duration: 1 },
      { phase: 'Phase 6: Closure', milestone: 'Go-Live', date: '[Date]', duration: 1 }
    ];
    
    // Create table with borders using shapes
    // Table headers
    slide6.addShape(pres.ShapeType.rect, {
      x: 0.5, y: 1.8, w: 2.5, h: 0.3,
      fill: { color: colors.primary },
      line: { color: colors.textDark, width: 1 }
    });
    slide6.addText('Phase', {
      x: 0.5, y: 1.8, w: 2.5, h: 0.3,
      fontSize: 10, bold: true, color: colors.white,
      align: 'center', fontFace: 'Calibri'
    });
    
    slide6.addShape(pres.ShapeType.rect, {
      x: 3, y: 1.8, w: 3, h: 0.3,
      fill: { color: colors.primary },
      line: { color: colors.textDark, width: 1 }
    });
    slide6.addText('Milestone', {
      x: 3, y: 1.8, w: 3, h: 0.3,
      fontSize: 10, bold: true, color: colors.white,
      align: 'center', fontFace: 'Calibri'
    });
    
    slide6.addShape(pres.ShapeType.rect, {
      x: 6, y: 1.8, w: 1.5, h: 0.3,
      fill: { color: colors.primary },
      line: { color: colors.textDark, width: 1 }
    });
    slide6.addText('Date', {
      x: 6, y: 1.8, w: 1.5, h: 0.3,
      fontSize: 10, bold: true, color: colors.white,
      align: 'center', fontFace: 'Calibri'
    });
    
    slide6.addShape(pres.ShapeType.rect, {
      x: 7.5, y: 1.8, w: 2, h: 0.3,
      fill: { color: colors.primary },
      line: { color: colors.textDark, width: 1 }
    });
    slide6.addText('Gantt Chart', {
      x: 7.5, y: 1.8, w: 2, h: 0.3,
      fontSize: 10, bold: true, color: colors.white,
      align: 'center', fontFace: 'Calibri'
    });
    
    // Timeline data with Gantt chart bars and borders
    let currentStart = 0;
    milestones.forEach((milestone, index) => {
      const yPos = 2.1 + (index * 0.3);
      
      // Phase cell with border
      slide6.addShape(pres.ShapeType.rect, {
        x: 0.5, y: yPos, w: 2.5, h: 0.3,
        fill: { color: colors.white },
        line: { color: colors.textDark, width: 1 }
      });
      slide6.addText(milestone.phase, {
        x: 0.5, y: yPos, w: 2.5, h: 0.3,
        fontSize: 9, bold: true, color: colors.primary,
        fontFace: 'Calibri'
      });
      
      // Milestone cell with border
      slide6.addShape(pres.ShapeType.rect, {
        x: 3, y: yPos, w: 3, h: 0.3,
        fill: { color: colors.white },
        line: { color: colors.textDark, width: 1 }
      });
      slide6.addText(milestone.milestone, {
        x: 3, y: yPos, w: 3, h: 0.3,
        fontSize: 9, color: colors.textMedium,
        fontFace: 'Calibri'
      });
      
      // Date cell with border
      slide6.addShape(pres.ShapeType.rect, {
        x: 6, y: yPos, w: 1.5, h: 0.3,
        fill: { color: colors.white },
        line: { color: colors.textDark, width: 1 }
      });
      slide6.addText(milestone.date, {
        x: 6, y: yPos, w: 1.5, h: 0.3,
        fontSize: 9, bold: true, color: colors.accent,
        align: 'center', fontFace: 'Calibri'
      });
      
      // Gantt chart cell with border
      slide6.addShape(pres.ShapeType.rect, {
        x: 7.5, y: yPos, w: 2, h: 0.3,
        fill: { color: colors.backgroundGray },
        line: { color: colors.textDark, width: 1 }
      });
      
      // Gantt bar
      const barWidth = (milestone.duration / 13) * 1.8;
      const barX = 7.6 + (currentStart / 13) * 1.8;
      slide6.addShape(pres.ShapeType.rect, {
        x: barX, y: yPos + 0.05, w: barWidth, h: 0.2,
        fill: { color: colors.accent },
        line: { color: colors.accentDark, width: 1 }
      });
      
      currentStart += milestone.duration;
    });

    // Slide 7: Roles & Responsibilities (RACI)
    const slide7 = pres.addSlide();
    slide7.background = { color: colors.white };
    
    slide7.addText('Roles & Responsibilities', {
      x: 0.5, y: 0.3, w: 9, h: 0.8,
      fontSize: 36, bold: true, color: colors.primary,
      fontFace: 'Calibri'
    });
    
    slide7.addText('RACI Matrix - Key Activities', {
      x: 0.5, y: 1.2, w: 9, h: 0.5,
      fontSize: 16, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    // RACI Table with borders
    const raciHeaders = ['Activity', 'Sponsor', 'PM', 'Business', 'Technical', 'QA'];
    raciHeaders.forEach((header, index) => {
      // Header cell background
      slide7.addShape(pres.ShapeType.rect, {
        x: 0.5 + (index * 1.5), y: 1.8, w: 1.4, h: 0.3,
        fill: { color: colors.primary },
        line: { color: colors.textDark, width: 1 }
      });
      // Header text
      slide7.addText(header, {
        x: 0.5 + (index * 1.5), y: 1.8, w: 1.4, h: 0.3,
        fontSize: 10, bold: true, color: colors.white,
        align: 'center', fontFace: 'Calibri'
      });
    });
    
    const raciData = [
      ['Requirements Gathering', 'A', 'R', 'R', 'C', 'I'],
      ['Solution Design', 'A', 'R', 'C', 'R', 'C'],
      ['Development', 'I', 'A', 'I', 'R', 'C'],
      ['Testing', 'I', 'A', 'C', 'C', 'R'],
      ['Deployment', 'A', 'R', 'C', 'R', 'C'],
      ['Go-Live Decision', 'R', 'A', 'C', 'C', 'I']
    ];
    
    raciData.forEach((row, rowIndex) => {
      row.forEach((cell, cellIndex) => {
        const bgColor = cellIndex === 0 ? colors.background : colors.white;
        const textColor = cellIndex === 0 ? colors.textMedium : colors.primary;
        const bold = cellIndex === 0;
        const yPos = 2.1 + (rowIndex * 0.3);
        
        // Cell background with border
        slide7.addShape(pres.ShapeType.rect, {
          x: 0.5 + (cellIndex * 1.5), y: yPos, w: 1.4, h: 0.3,
          fill: { color: bgColor },
          line: { color: colors.textDark, width: 1 }
        });
        
        // Cell text
        slide7.addText(cell, {
          x: 0.5 + (cellIndex * 1.5), y: yPos, w: 1.4, h: 0.3,
          fontSize: 10, bold: bold, color: textColor,
          align: 'center', fontFace: 'Calibri'
        });
      });
    });
    
    slide7.addText('R = Responsible | A = Accountable | C = Consulted | I = Informed', {
      x: 0.5, y: 4, w: 9, h: 0.3,
      fontSize: 10, color: colors.textMedium,
      align: 'center', fontFace: 'Calibri'
    });

    // Slide 8: Communication Plan
    const slide8 = pres.addSlide();
    slide8.background = { color: colors.white };
    
    slide8.addText('Communication Plan', {
      x: 0.5, y: 0.3, w: 9, h: 0.8,
      fontSize: 36, bold: true, color: colors.primary,
      fontFace: 'Calibri'
    });
    
    slide8.addText('Meeting Cadence', {
      x: 0.5, y: 1.2, w: 4.25, h: 0.5,
      fontSize: 18, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    const meetings = [
      'Daily Standups: 15 mins',
      'Weekly Team Meetings: 1 hour',
      'Bi-weekly Stakeholder Updates',
      'Monthly Steering Committee',
      'Milestone Reviews: As needed'
    ];
    
    meetings.forEach((meeting, index) => {
      slide8.addText(`• ${meeting}`, {
        x: 0.5, y: 1.7 + (index * 0.3), w: 4.25, h: 0.3,
        fontSize: 12, color: colors.textMedium,
        fontFace: 'Calibri'
      });
    });
    
    slide8.addText('Communication Channels', {
      x: 5.25, y: 1.2, w: 4.25, h: 0.5,
      fontSize: 18, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    const channels = [
      'Email: [project-team@company.com]',
      'Slack/Teams: [#project-channel]',
      'Project Portal: [URL]',
      'Shared Drive: [Location]',
      'Issue Tracker: [Tool/URL]'
    ];
    
    channels.forEach((channel, index) => {
      slide8.addText(`• ${channel}`, {
        x: 5.25, y: 1.7 + (index * 0.3), w: 4.25, h: 0.3,
        fontSize: 12, color: colors.textMedium,
        fontFace: 'Calibri'
      });
    });
    
    slide8.addText('Escalation Path', {
      x: 0.5, y: 3.5, w: 9, h: 0.5,
      fontSize: 18, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    slide8.addText('Team Issues → Project Manager → Business Owner → Project Sponsor → Executive Committee', {
      x: 0.5, y: 4, w: 9, h: 0.6,
      fontSize: 14, color: colors.textMedium,
      align: 'center', fontFace: 'Calibri'
    });

    // Slide 9: Risk Assessment
    const slide9 = pres.addSlide();
    slide9.background = { color: colors.white };
    
    slide9.addText('Risk Assessment', {
      x: 0.5, y: 0.3, w: 9, h: 0.8,
      fontSize: 36, bold: true, color: colors.primary,
      fontFace: 'Calibri'
    });
    
    slide9.addText('Key Risks & Mitigation Strategies', {
      x: 0.5, y: 1.2, w: 9, h: 0.5,
      fontSize: 16, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    const risks = [
      { risk: 'Resource Availability', impact: 'High', mitigation: 'Early resource booking and backup plans' },
      { risk: 'Technical Complexity', impact: 'Medium', mitigation: 'Proof of concept and expert consultation' },
      { risk: 'Scope Creep', impact: 'High', mitigation: 'Change control process and regular reviews' },
      { risk: 'Stakeholder Buy-in', impact: 'Medium', mitigation: 'Regular communication and involvement' },
      { risk: 'External Dependencies', impact: 'Medium', mitigation: 'Early engagement and SLA agreements' }
    ];
    
    // Risk table headers with borders
    slide9.addShape(pres.ShapeType.rect, {
      x: 0.5, y: 1.8, w: 4, h: 0.3,
      fill: { color: colors.primary },
      line: { color: colors.textDark, width: 1 }
    });
    slide9.addText('Risk', {
      x: 0.5, y: 1.8, w: 4, h: 0.3,
      fontSize: 12, bold: true, color: colors.white,
      align: 'center', fontFace: 'Calibri'
    });
    
    slide9.addShape(pres.ShapeType.rect, {
      x: 4.5, y: 1.8, w: 1.5, h: 0.3,
      fill: { color: colors.primary },
      line: { color: colors.textDark, width: 1 }
    });
    slide9.addText('Impact', {
      x: 4.5, y: 1.8, w: 1.5, h: 0.3,
      fontSize: 12, bold: true, color: colors.white,
      align: 'center', fontFace: 'Calibri'
    });
    
    slide9.addShape(pres.ShapeType.rect, {
      x: 6, y: 1.8, w: 3.5, h: 0.3,
      fill: { color: colors.primary },
      line: { color: colors.textDark, width: 1 }
    });
    slide9.addText('Mitigation Strategy', {
      x: 6, y: 1.8, w: 3.5, h: 0.3,
      fontSize: 12, bold: true, color: colors.white,
      align: 'center', fontFace: 'Calibri'
    });
    
    risks.forEach((risk, index) => {
      const yPos = 2.1 + (index * 0.4);
      
      // Risk cell with border
      slide9.addShape(pres.ShapeType.rect, {
        x: 0.5, y: yPos, w: 4, h: 0.3,
        fill: { color: colors.white },
        line: { color: colors.textDark, width: 1 }
      });
      slide9.addText(risk.risk, {
        x: 0.5, y: yPos, w: 4, h: 0.3,
        fontSize: 10, color: colors.textMedium,
        fontFace: 'Calibri'
      });
      
      // Impact cell with border
      slide9.addShape(pres.ShapeType.rect, {
        x: 4.5, y: yPos, w: 1.5, h: 0.3,
        fill: { color: colors.white },
        line: { color: colors.textDark, width: 1 }
      });
      slide9.addText(risk.impact, {
        x: 4.5, y: yPos, w: 1.5, h: 0.3,
        fontSize: 10, color: colors.textMedium,
        align: 'center', fontFace: 'Calibri'
      });
      
      // Mitigation cell with border
      slide9.addShape(pres.ShapeType.rect, {
        x: 6, y: yPos, w: 3.5, h: 0.3,
        fill: { color: colors.white },
        line: { color: colors.textDark, width: 1 }
      });
      slide9.addText(risk.mitigation, {
        x: 6, y: yPos, w: 3.5, h: 0.3,
        fontSize: 10, color: colors.textMedium,
        fontFace: 'Calibri'
      });
    });

    // Slide 10: Next Steps
    const slide10 = pres.addSlide();
    slide10.background = { color: colors.white };
    
    slide10.addText('Next Steps & Action Items', {
      x: 0.5, y: 0.3, w: 9, h: 0.8,
      fontSize: 36, bold: true, color: colors.primary,
      fontFace: 'Calibri'
    });
    
    slide10.addText('Immediate Actions (Next 2 Weeks)', {
      x: 0.5, y: 1.2, w: 9, h: 0.5,
      fontSize: 18, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    const immediateActions = [
      '1. Finalize team member assignments and availability',
      '2. Set up project collaboration tools and access',
      '3. Schedule recurring project meetings',
      '4. Complete detailed requirements gathering',
      '5. Prepare project charter for approval',
      '6. Identify and engage key stakeholders'
    ];
    
    immediateActions.forEach((action, index) => {
      slide10.addText(action, {
        x: 0.5, y: 1.7 + (index * 0.3), w: 9, h: 0.3,
        fontSize: 14, color: colors.textMedium,
        fontFace: 'Calibri'
      });
    });
    
    slide10.addText('Key Upcoming Dates', {
      x: 0.5, y: 3.5, w: 9, h: 0.5,
      fontSize: 18, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    const upcomingDates = [
      'Next Team Meeting: [Date/Time]',
      'Requirements Workshop: [Date]',
      'First Milestone Review: [Date]',
      'Stakeholder Update: [Date]'
    ];
    
    upcomingDates.forEach((date, index) => {
      slide10.addText(`• ${date}`, {
        x: 1, y: 4 + (index * 0.3), w: 8, h: 0.3,
        fontSize: 14, color: colors.textMedium,
        fontFace: 'Calibri'
      });
    });

    // Slide 11: Q&A
    const slide11 = pres.addSlide();
    slide11.background = { color: colors.primary };
    
    slide11.addText('Questions & Discussion', {
      x: 1, y: 2, w: 8, h: 1.5,
      fontSize: 48, bold: true, color: colors.white,
      align: 'center', fontFace: 'Calibri'
    });
    
    slide11.addText('Thank you for your participation!', {
      x: 1, y: 3.8, w: 8, h: 0.8,
      fontSize: 24, color: colors.accent,
      align: 'center', fontFace: 'Calibri'
    });

    // Slide 12: Contact Information
    const slide12 = pres.addSlide();
    slide12.background = { color: colors.white };
    
    slide12.addText('Contact Information', {
      x: 0.5, y: 0.3, w: 9, h: 0.8,
      fontSize: 36, bold: true, color: colors.primary,
      fontFace: 'Calibri'
    });
    
    slide12.addText('Project Manager', {
      x: 1, y: 1.5, w: 8, h: 0.5,
      fontSize: 18, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    slide12.addText('[Project Manager Name]\n[Email]\n[Phone]\n[Office Location]', {
      x: 1, y: 2, w: 4, h: 1.2,
      fontSize: 14, color: colors.textMedium,
      fontFace: 'Calibri'
    });
    
    slide12.addText('Project Resources', {
      x: 1, y: 3.5, w: 8, h: 0.5,
      fontSize: 18, bold: true, color: colors.accent,
      fontFace: 'Calibri'
    });
    
    slide12.addText('Project Portal: [URL]\nShared Drive: [Location]\nProject Email: [Email]\nTeam Chat: [Channel]', {
      x: 1, y: 4, w: 8, h: 1.2,
      fontSize: 14, color: colors.textMedium,
      fontFace: 'Calibri'
    });

    // Generate and download the presentation
    pres.writeFile({ fileName: 'Project_Kickoff_Template.pptx' });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Introduction': return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'Planning': return 'bg-green-100 text-green-700 border border-green-200';
      case 'Execution': return 'bg-purple-100 text-purple-700 border border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Introduction': return <Presentation className="h-5 w-5" />;
      case 'Planning': return <Target className="h-5 w-5" />;
      case 'Execution': return <TrendingUp className="h-5 w-5" />;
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
                  <Presentation className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Project Kickoff</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Project Kickoff
                  <span className="text-accent-400"> Presentation</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Professional PowerPoint template for project kickoff meetings with comprehensive 
                  agenda, team introductions, and project planning overview.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Format</div>
                    <div className="text-white">PowerPoint (.pptx)</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Slides</div>
                    <div className="text-white">12 Professional</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Duration</div>
                    <div className="text-white">60-90 Minutes</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Usage</div>
                    <div className="text-white">Kickoff Meetings</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Presentation className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Kickoff Presentation Components</h2>
                  <div className="flex gap-2">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {kickoffElements.filter(e => e.category === 'Introduction').length} Introduction
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      {kickoffElements.filter(e => e.category === 'Planning').length} Planning
                    </span>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      {kickoffElements.filter(e => e.category === 'Execution').length} Execution
                    </span>
                  </div>
                </div>
                <button 
                  onClick={downloadPowerPoint}
                  className="btn btn-accent rounded-xl px-6 py-3 font-semibold flex items-center gap-2 hover:shadow-lg transition-all"
                >
                  <Download className="h-4 w-4" />
                  Download Presentation
                </button>
              </div>
            </div>

            {/* Slide Preview Showcase */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Presentation Slides Overview</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: 'Title Slide', desc: 'Project introduction and branding' },
                  { title: 'Agenda', desc: 'Meeting structure and topics' },
                  { title: 'Team Intro', desc: 'Stakeholder introductions' },
                  { title: 'Overview', desc: 'Project goals and vision' },
                  { title: 'Scope', desc: 'In/out of scope definition' },
                  { title: 'Timeline', desc: 'Milestones and phases' },
                  { title: 'RACI', desc: 'Roles and responsibilities' },
                  { title: 'Communication', desc: 'Meeting and channel plans' },
                  { title: 'Risks', desc: 'Risk assessment overview' },
                  { title: 'Next Steps', desc: 'Action items and dates' },
                  { title: 'Q&A', desc: 'Questions and discussion' },
                  { title: 'Contact', desc: 'Team contact information' }
                ].map((slide, index) => (
                  <div key={index} className="bg-white rounded-xl p-4 shadow-md text-center">
                    <div className="bg-primary-600 text-white rounded-lg p-3 mb-3 text-lg font-bold">
                      {index + 1}
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">{slide.title}</h4>
                    <p className="text-sm text-gray-600">{slide.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Elements by Category */}
            {['Introduction', 'Planning', 'Execution'].map((category) => (
              <div key={category} className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  {getCategoryIcon(category)}
                  <h3 className="text-xl font-bold text-gray-900">{category}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {kickoffElements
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
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Presentation Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Presentation className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Professional Design</h4>
                  <p className="text-sm text-gray-600">Clean, corporate design with consistent branding</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Users className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Team Introductions</h4>
                  <p className="text-sm text-gray-600">Structured stakeholder and team member presentations</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Clear Objectives</h4>
                  <p className="text-sm text-gray-600">Well-defined goals and success criteria</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Calendar className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Timeline Overview</h4>
                  <p className="text-sm text-gray-600">Visual timeline with key milestones and phases</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <CheckCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">RACI Matrix</h4>
                  <p className="text-sm text-gray-600">Clear roles and responsibilities definition</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <AlertCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Risk Overview</h4>
                  <p className="text-sm text-gray-600">Key risks and mitigation strategies</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready for Your Project Kickoff?</h3>
                  <p className="text-gray-600">
                    Professional presentation with <span className="font-semibold text-primary-600">{kickoffElements.length} key components</span> across 
                    <span className="font-semibold text-accent-600"> 12 comprehensive slides</span>.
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

export default ProjectKickoffTemplate; 