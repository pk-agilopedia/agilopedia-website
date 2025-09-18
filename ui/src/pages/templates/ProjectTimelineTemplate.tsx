import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, Clock, ArrowLeft, BarChart, Target, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import PptxGenJS from 'pptxgenjs';

interface TimelineElement {
  element: string;
  description: string;
  category: 'Planning' | 'Tracking' | 'Analysis';
}

const ProjectTimelineTemplate: React.FC = () => {
  const [timelineElements, setTimelineElements] = useState<TimelineElement[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize timeline elements
    const elements: TimelineElement[] = [
      // Planning Elements
      {
        element: "Task Scheduling",
        description: "Sequential and parallel task arrangement with optimal resource utilization",
        category: "Planning"
      },
      {
        element: "Dependency Mapping",
        description: "Identify and map task dependencies including finish-to-start and start-to-start",
        category: "Planning"
      },
      {
        element: "Critical Path Analysis",
        description: "Determine critical path and identify tasks that cannot be delayed",
        category: "Planning"
      },
      {
        element: "Resource Allocation",
        description: "Assign resources to tasks considering availability and skill requirements",
        category: "Planning"
      },
      {
        element: "Milestone Definition",
        description: "Define key project milestones and deliverable checkpoints",
        category: "Planning"
      },
      // Tracking Elements
      {
        element: "Progress Monitoring",
        description: "Track actual progress against planned timeline with visual indicators",
        category: "Tracking"
      },
      {
        element: "Schedule Variance",
        description: "Monitor schedule performance and identify deviations from plan",
        category: "Tracking"
      },
      {
        element: "Completion Tracking",
        description: "Track percentage completion for each task and overall project",
        category: "Tracking"
      },
      {
        element: "Baseline Comparison",
        description: "Compare current schedule against original baseline and approved changes",
        category: "Tracking"
      },
      {
        element: "Status Reporting",
        description: "Generate timeline-based status reports for stakeholders",
        category: "Tracking"
      },
      // Analysis Elements
      {
        element: "Schedule Optimization",
        description: "Optimize timeline for better resource utilization and faster delivery",
        category: "Analysis"
      },
      {
        element: "What-If Scenarios",
        description: "Model different scenarios to understand impact of changes",
        category: "Analysis"
      },
      {
        element: "Resource Leveling",
        description: "Balance resource demand to avoid over-allocation and conflicts",
        category: "Analysis"
      },
      {
        element: "Risk Impact Analysis",
        description: "Analyze timeline impact of identified risks and mitigation strategies",
        category: "Analysis"
      },
      {
        element: "Performance Metrics",
        description: "Calculate and analyze key performance indicators for schedule management",
        category: "Analysis"
      }
    ];

    setTimelineElements(elements);
  }, []);

  const downloadExcel = () => {
    const wb = XLSX.utils.book_new();
    
    // Project Timeline Worksheet
    const timelineData = [
      ['Project Timeline - Gantt Chart', '', '', '', '', '', '', '', '', '', '', ''],
      ['Project Name:', '[Enter Project Name]', '', '', '', '', '', '', '', '', '', ''],
      ['Start Date:', '[Project Start Date]', '', '', 'End Date:', '[Project End Date]', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', '', '', ''],
      ['Task ID', 'Task Name', 'Duration', 'Start Date', 'End Date', 'Predecessors', 'Resource', 'Progress', 'Week 1', 'Week 2', 'Week 3', 'Week 4'],
      ['1', 'Project Initiation', '5 days', '1/1/2024', '1/5/2024', '', 'PM', '100%', '█████', '', '', ''],
      ['1.1', 'Project Charter', '2 days', '1/1/2024', '1/2/2024', '', 'PM', '100%', '██', '', '', ''],
      ['1.2', 'Stakeholder Meeting', '1 day', '1/3/2024', '1/3/2024', '1.1', 'PM, Team', '100%', '█', '', '', ''],
      ['1.3', 'Initial Planning', '2 days', '1/4/2024', '1/5/2024', '1.2', 'PM', '100%', '██', '', '', ''],
      ['2', 'Requirements Phase', '10 days', '1/8/2024', '1/19/2024', '1', 'BA', '80%', '', '██████████', '', ''],
      ['2.1', 'Requirements Gathering', '5 days', '1/8/2024', '1/12/2024', '1', 'BA, SME', '100%', '', '█████', '', ''],
      ['2.2', 'Requirements Analysis', '3 days', '1/15/2024', '1/17/2024', '2.1', 'BA', '75%', '', '███', '', ''],
      ['2.3', 'Requirements Documentation', '2 days', '1/18/2024', '1/19/2024', '2.2', 'BA', '50%', '', '██', '', ''],
      ['3', 'Design Phase', '8 days', '1/22/2024', '1/31/2024', '2', 'Architect', '60%', '', '', '████████', ''],
      ['3.1', 'System Architecture', '4 days', '1/22/2024', '1/25/2024', '2', 'Architect', '100%', '', '', '████', ''],
      ['3.2', 'UI/UX Design', '4 days', '1/26/2024', '1/31/2024', '3.1', 'Designer', '25%', '', '', '████', ''],
      ['4', 'Development Phase', '15 days', '2/1/2024', '2/21/2024', '3', 'Dev Team', '0%', '', '', '', '███████████████'],
      ['4.1', 'Frontend Development', '8 days', '2/1/2024', '2/12/2024', '3', 'Frontend Dev', '0%', '', '', '', '████████'],
      ['4.2', 'Backend Development', '8 days', '2/1/2024', '2/12/2024', '3', 'Backend Dev', '0%', '', '', '', '████████'],
      ['4.3', 'Integration', '3 days', '2/13/2024', '2/15/2024', '4.1,4.2', 'Full Stack', '0%', '', '', '', '███'],
      ['4.4', 'Code Review', '2 days', '2/16/2024', '2/19/2024', '4.3', 'Tech Lead', '0%', '', '', '', '██'],
      ['5', 'Testing Phase', '8 days', '2/20/2024', '3/1/2024', '4', 'QA Team', '0%', '', '', '', '████████'],
      ['5.1', 'Unit Testing', '3 days', '2/20/2024', '2/22/2024', '4', 'Developers', '0%', '', '', '', '███'],
      ['5.2', 'Integration Testing', '3 days', '2/23/2024', '2/27/2024', '5.1', 'QA', '0%', '', '', '', '███'],
      ['5.3', 'User Acceptance Testing', '2 days', '2/28/2024', '3/1/2024', '5.2', 'Users', '0%', '', '', '', '██']
    ];

    const ws1 = XLSX.utils.aoa_to_sheet(timelineData);
    ws1['!cols'] = [
      { wch: 8 }, { wch: 25 }, { wch: 10 }, { wch: 12 }, { wch: 12 }, 
      { wch: 12 }, { wch: 15 }, { wch: 10 }, { wch: 8 }, { wch: 8 }, { wch: 8 }, { wch: 8 }
    ];

    // Critical Path Worksheet
    const criticalPathData = [
      ['Critical Path Analysis', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['Task', 'Duration', 'Early Start', 'Early Finish', 'Late Start', 'Late Finish', 'Float', 'Critical?'],
      ['Project Charter', '2 days', 'Day 1', 'Day 2', 'Day 1', 'Day 2', '0', 'Yes'],
      ['Stakeholder Meeting', '1 day', 'Day 3', 'Day 3', 'Day 3', 'Day 3', '0', 'Yes'],
      ['Initial Planning', '2 days', 'Day 4', 'Day 5', 'Day 4', 'Day 5', '0', 'Yes'],
      ['Requirements Gathering', '5 days', 'Day 8', 'Day 12', 'Day 8', 'Day 12', '0', 'Yes'],
      ['Requirements Analysis', '3 days', 'Day 15', 'Day 17', 'Day 15', 'Day 17', '0', 'Yes'],
      ['Requirements Documentation', '2 days', 'Day 18', 'Day 19', 'Day 18', 'Day 19', '0', 'Yes'],
      ['System Architecture', '4 days', 'Day 22', 'Day 25', 'Day 22', 'Day 25', '0', 'Yes'],
      ['UI/UX Design', '4 days', 'Day 26', 'Day 31', 'Day 28', 'Day 31', '2', 'No'],
      ['Frontend Development', '8 days', 'Day 32', 'Day 39', 'Day 32', 'Day 39', '0', 'Yes'],
      ['Backend Development', '8 days', 'Day 32', 'Day 39', 'Day 32', 'Day 39', '0', 'Yes'],
      ['Integration', '3 days', 'Day 40', 'Day 42', 'Day 40', 'Day 42', '0', 'Yes'],
      ['Code Review', '2 days', 'Day 43', 'Day 44', 'Day 43', 'Day 44', '0', 'Yes'],
      ['Unit Testing', '3 days', 'Day 45', 'Day 47', 'Day 45', 'Day 47', '0', 'Yes'],
      ['Integration Testing', '3 days', 'Day 48', 'Day 50', 'Day 48', 'Day 50', '0', 'Yes'],
      ['User Acceptance Testing', '2 days', 'Day 51', 'Day 52', 'Day 51', 'Day 52', '0', 'Yes'],
      ['', '', '', '', '', '', '', ''],
      ['Critical Path:', 'Charter → Planning → Requirements → Design → Development → Testing', '', '', '', '', '', ''],
      ['Project Duration:', '52 days', '', '', '', '', '', ''],
      ['Critical Tasks:', '15 out of 17 tasks', '', '', '', '', '', '']
    ];

    const ws2 = XLSX.utils.aoa_to_sheet(criticalPathData);
    ws2['!cols'] = [{ wch: 25 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 12 }, { wch: 8 }, { wch: 10 }];

    // Resource Timeline Worksheet
    const resourceData = [
      ['Resource Timeline', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['Resource', 'Role', 'Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
      ['John Doe', 'Project Manager', '100%', '100%', '50%', '25%', '25%', '50%'],
      ['Jane Smith', 'Business Analyst', '25%', '100%', '100%', '75%', '0%', '0%'],
      ['Mike Johnson', 'Solution Architect', '0%', '25%', '100%', '100%', '50%', '25%'],
      ['Sarah Wilson', 'UI/UX Designer', '0%', '0%', '50%', '100%', '75%', '25%'],
      ['Dev Team Lead', 'Development Lead', '0%', '0%', '25%', '50%', '100%', '100%'],
      ['Frontend Dev 1', 'Frontend Developer', '0%', '0%', '0%', '25%', '100%', '100%'],
      ['Frontend Dev 2', 'Frontend Developer', '0%', '0%', '0%', '25%', '100%', '100%'],
      ['Backend Dev 1', 'Backend Developer', '0%', '0%', '0%', '25%', '100%', '100%'],
      ['Backend Dev 2', 'Backend Developer', '0%', '0%', '0%', '25%', '100%', '100%'],
      ['QA Lead', 'Quality Assurance', '0%', '0%', '0%', '0%', '25%', '100%'],
      ['QA Tester 1', 'QA Tester', '0%', '0%', '0%', '0%', '25%', '100%'],
      ['QA Tester 2', 'QA Tester', '0%', '0%', '0%', '0%', '25%', '100%'],
      ['', '', '', '', '', '', '', ''],
      ['Resource Utilization Summary:', '', '', '', '', '', '', ''],
      ['Peak Utilization:', 'Week 5-6 (85% team capacity)', '', '', '', '', '', ''],
      ['Low Utilization:', 'Week 1-2 (25% team capacity)', '', '', '', '', '', ''],
      ['Average Utilization:', '55% across project duration', '', '', '', '', '', '']
    ];

    const ws3 = XLSX.utils.aoa_to_sheet(resourceData);
    ws3['!cols'] = [{ wch: 20 }, { wch: 20 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }, { wch: 10 }];

    XLSX.utils.book_append_sheet(wb, ws1, 'Project Timeline');
    XLSX.utils.book_append_sheet(wb, ws2, 'Critical Path');
    XLSX.utils.book_append_sheet(wb, ws3, 'Resource Timeline');

    XLSX.writeFile(wb, 'Project_Timeline_Gantt_Template.xlsx');
  };

  const downloadPowerPoint = () => {
    const pres = new PptxGenJS();
    
    pres.author = 'Agilopedia Team';
    pres.company = 'Agilopedia';
    pres.title = 'Project Timeline Gantt Template';
    pres.subject = 'Project Management Template';

    // Professional Color Scheme - Muted, non-clashing tones
    const colors = {
      primary: '2C3E50',      // Dark blue-gray
      primaryLight: '34495E',  // Medium blue-gray
      accent: '3498DB',       // Professional blue
      accentLight: '5DADE2',  // Light blue
      success: '27AE60',      // Professional green
      successLight: '58D68D', // Light green
      warning: 'F39C12',      // Professional orange
      warningLight: 'F7DC6F', // Light orange
      secondary: '8E44AD',    // Professional purple
      secondaryLight: 'BB8FCE', // Light purple
      background: 'F8F9FA',   // Very light gray
      backgroundMedium: 'E9ECEF', // Light gray
      white: 'FFFFFF',
      textDark: '212529',     // Almost black
      textMedium: '495057',   // Medium gray
      textLight: '6C757D',    // Light gray
      border: 'DEE2E6'        // Border gray
    };

    // Slide 1: Title Slide
    const slide1 = pres.addSlide();
    slide1.background = { color: colors.white };
    
    // Add subtle background rectangle
    slide1.addShape(pres.ShapeType.rect, {
      x: 0, y: 0, w: 10, h: 7.5,
      fill: { color: colors.background },
      line: { width: 0 }
    });
    
    slide1.addText('PROJECT TIMELINE', {
      x: 1, y: 1.5, w: 8, h: 1,
      fontSize: 44, bold: true, color: colors.primary,
      align: 'center', fontFace: 'Segoe UI'
    });
    
    slide1.addText('6-Month Development Project', {
      x: 1, y: 2.5, w: 8, h: 0.6,
      fontSize: 24, color: colors.accent,
      align: 'center', fontFace: 'Segoe UI'
    });
    
    slide1.addText('Professional Gantt Chart Template', {
      x: 1, y: 3.2, w: 8, h: 0.4,
      fontSize: 16, color: colors.textMedium,
      align: 'center', fontFace: 'Segoe UI'
    });
    
    slide1.addText('[PROJECT NAME] | [START DATE] - [END DATE]', {
      x: 1, y: 5.5, w: 8, h: 0.4,
      fontSize: 14, color: colors.textLight,
      align: 'center', fontFace: 'Segoe UI'
    });

    // Slide 2: Professional Gantt Chart
    const slide2 = pres.addSlide();
    slide2.background = { color: colors.white };
    
    // Title and subtitle
    slide2.addText('Project Timeline Overview', {
      x: 0.5, y: 0.2, w: 9, h: 0.6,
      fontSize: 28, bold: true, color: colors.primary,
      fontFace: 'Segoe UI'
    });
    
    slide2.addText('6-Month Software Development Project • Jan 2024 - Jun 2024', {
      x: 0.5, y: 0.7, w: 9, h: 0.3,
      fontSize: 14, color: colors.textMedium,
      fontFace: 'Segoe UI'
    });

    // Define project structure with phases and sub-tasks (reduced to fit slide)
    const projectPhases = [
      {
        name: 'Project Initiation',
        startWeek: 0,
        duration: 2,
        color: colors.accent,
        lightColor: colors.accentLight,
        subTasks: [
          { name: 'Project Charter & Approval', duration: 1, startWeek: 0 },
          { name: 'Team Formation & Kickoff', duration: 1, startWeek: 1 }
        ]
      },
      {
        name: 'Requirements & Analysis',
        startWeek: 2,
        duration: 4,
        color: colors.success,
        lightColor: colors.successLight,
        subTasks: [
          { name: 'Requirements Gathering', duration: 2, startWeek: 2 },
          { name: 'Analysis & Documentation', duration: 2, startWeek: 4 }
        ]
      },
      {
        name: 'System Design',
        startWeek: 6,
        duration: 3,
        color: colors.warning,
        lightColor: colors.warningLight,
        subTasks: [
          { name: 'Architecture Design', duration: 2, startWeek: 6 },
          { name: 'UI/UX Design', duration: 2, startWeek: 7 }
        ]
      },
      {
        name: 'Development',
        startWeek: 9,
        duration: 6,
        color: colors.secondary,
        lightColor: colors.secondaryLight,
        subTasks: [
          { name: 'Frontend Development', duration: 4, startWeek: 9 },
          { name: 'Backend Development', duration: 4, startWeek: 10 }
        ]
      },
      {
        name: 'Testing & Deployment',
        startWeek: 15,
        duration: 3,
        color: colors.success,
        lightColor: colors.successLight,
        subTasks: [
          { name: 'System Testing', duration: 2, startWeek: 15 },
          { name: 'Production Deployment', duration: 1, startWeek: 17 }
        ]
      }
    ];

    // Create timeline header with months (extended to 6+ months)
    const chartStartX = 2.4;
    const chartStartY = 1.1;
    const weekWidth = 0.24;  // Increased width to accommodate double-digit week numbers
    const rowHeight = 0.24;  // Slightly reduced to make more room
    
    // Month headers (show 6+ months)
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];
    const weeksPerMonth = 4;
    
    months.forEach((month, index) => {
      const monthX = chartStartX + (index * weeksPerMonth * weekWidth);
      
      // Month background
      slide2.addShape(pres.ShapeType.rect, {
        x: monthX, y: chartStartY, w: weeksPerMonth * weekWidth, h: 0.22,
        fill: { color: colors.backgroundMedium },
        line: { color: colors.border, width: 1 }
      });
      
      slide2.addText(month, {
        x: monthX, y: chartStartY, w: weeksPerMonth * weekWidth, h: 0.22,
        fontSize: 8, bold: true, color: colors.textDark,
        align: 'center', fontFace: 'Segoe UI'
      });
    });

    // Week numbers (show 28 weeks for 7 months) - fixed width and font for proper alignment
    for (let week = 1; week <= 28; week++) {
      const weekX = chartStartX + ((week - 1) * weekWidth);
      
      slide2.addShape(pres.ShapeType.rect, {
        x: weekX, y: chartStartY + 0.22, w: weekWidth, h: 0.18,
        fill: { color: colors.background },
        line: { color: colors.border, width: 0.5 }
      });
      
      slide2.addText(`W${week}`, {
        x: weekX, y: chartStartY + 0.22, w: weekWidth, h: 0.18,
        fontSize: 7, color: colors.textMedium,  // Increased font size slightly for better readability
        align: 'center', fontFace: 'Segoe UI'
      });
    }

    let currentY = chartStartY + 0.5;

    // Draw phases and sub-tasks
    projectPhases.forEach((phase, phaseIndex) => {
      // Phase background shading
      slide2.addShape(pres.ShapeType.rect, {
        x: 0.3, y: currentY - 0.02, w: 9.4, h: (phase.subTasks.length + 1) * rowHeight + 0.04,
        fill: { color: colors.background },
        line: { color: colors.border, width: 0.5 }
      });

      // Phase name
      slide2.addText(phase.name, {
        x: 0.4, y: currentY, w: 1.9, h: rowHeight,
        fontSize: 10, bold: true, color: colors.textDark,
        fontFace: 'Segoe UI'
      });

      // Phase Gantt bar
      const phaseBarX = chartStartX + (phase.startWeek * weekWidth);
      const phaseBarWidth = phase.duration * weekWidth;
      
      slide2.addShape(pres.ShapeType.rect, {
        x: phaseBarX, y: currentY + 0.03, w: phaseBarWidth, h: 0.18,
        fill: { color: phase.color },
        line: { color: colors.textDark, width: 1 }
      });

      // Phase milestone (diamond at end)
      const milestoneX = phaseBarX + phaseBarWidth;
      slide2.addShape(pres.ShapeType.diamond, {
        x: milestoneX - 0.03, y: currentY + 0.01, w: 0.06, h: 0.22,
        fill: { color: phase.color },
        line: { color: colors.textDark, width: 1 }
      });

      currentY += rowHeight;

      // Sub-tasks
      phase.subTasks.forEach((subTask, subIndex) => {
        // Sub-task name (indented)
        slide2.addText(`  • ${subTask.name}`, {
          x: 0.5, y: currentY, w: 1.8, h: rowHeight,
          fontSize: 8, color: colors.textMedium,
          fontFace: 'Segoe UI'
        });

        // Sub-task Gantt bar
        const subTaskBarX = chartStartX + (subTask.startWeek * weekWidth);
        const subTaskBarWidth = subTask.duration * weekWidth;
        
        slide2.addShape(pres.ShapeType.rect, {
          x: subTaskBarX, y: currentY + 0.05, w: subTaskBarWidth, h: 0.14,
          fill: { color: phase.lightColor },
          line: { color: phase.color, width: 1 }
        });

        // Add dependency arrow if not first sub-task
        if (subIndex > 0) {
          const prevSubTask = phase.subTasks[subIndex - 1];
          const arrowStartX = chartStartX + ((prevSubTask.startWeek + prevSubTask.duration) * weekWidth);
          const arrowEndX = subTaskBarX;
          
          if (arrowEndX > arrowStartX) {
            // Draw arrow line
            slide2.addShape(pres.ShapeType.line, {
              x: arrowStartX, y: currentY - rowHeight + 0.12,
              w: arrowEndX - arrowStartX, h: 0,
              line: { color: colors.textLight, width: 1, dashType: 'dash' }
            });
            
            // Arrow head
            slide2.addShape(pres.ShapeType.triangle, {
              x: arrowEndX - 0.015, y: currentY + 0.1, w: 0.03, h: 0.03,
              fill: { color: colors.textLight },
              line: { width: 0 }
            });
          }
        }

        currentY += rowHeight;
      });

      currentY += 0.03; // Minimal space between phases
    });

    // Add compact legend at bottom - moved higher and made more compact
    const legendY = currentY - 0.05;  // Moved up to prevent cutoff
    
    slide2.addText('Legend:', {
      x: 0.4, y: legendY, w: 1, h: 0.12,
      fontSize: 9, bold: true, color: colors.textDark,
      fontFace: 'Segoe UI'
    });

    const legendItems = [
      { label: 'Phase', color: colors.accent, type: 'rect' },
      { label: 'Sub-task', color: colors.accentLight, type: 'rect' },
      { label: 'Milestone', color: colors.accent, type: 'diamond' },
      { label: 'Dependency', color: colors.textLight, type: 'line' }
    ];

    legendItems.forEach((item, index) => {
      const legendX = 1.4 + (index * 1.35);  // Slightly more space between items
      
      if (item.type === 'rect') {
        slide2.addShape(pres.ShapeType.rect, {
          x: legendX, y: legendY + 0.01, w: 0.12, h: 0.06,
          fill: { color: item.color },
          line: { color: colors.textDark, width: 1 }
        });
      } else if (item.type === 'diamond') {
        slide2.addShape(pres.ShapeType.diamond, {
          x: legendX, y: legendY - 0.01, w: 0.08, h: 0.1,
          fill: { color: item.color },
          line: { color: colors.textDark, width: 1 }
        });
      } else if (item.type === 'line') {
        slide2.addShape(pres.ShapeType.line, {
          x: legendX, y: legendY + 0.04,
          w: 0.12, h: 0,
          line: { color: item.color, width: 2, dashType: 'dash' }
        });
        
        slide2.addShape(pres.ShapeType.triangle, {
          x: legendX + 0.1, y: legendY + 0.03, w: 0.03, h: 0.02,
          fill: { color: item.color },
          line: { width: 0 }
        });
      }
      
      slide2.addText(item.label, {
        x: legendX + 0.15, y: legendY, w: 0.8, h: 0.1,
        fontSize: 7, color: colors.textMedium,
        fontFace: 'Segoe UI'
      });
    });

    // Slide 3: Critical Path Analysis (Enhanced)
    const slide3 = pres.addSlide();
    slide3.background = { color: colors.white };
    
    slide3.addText('Critical Path Analysis', {
      x: 0.5, y: 0.15, w: 9, h: 0.5,
      fontSize: 24, bold: true, color: colors.primary,
      fontFace: 'Segoe UI'
    });

    slide3.addText('Understanding Project Dependencies & Risk Areas', {
      x: 0.5, y: 0.5, w: 9, h: 0.2,
      fontSize: 12, color: colors.textMedium,
      fontFace: 'Segoe UI'
    });

    slide3.addText('Critical Path Definition', {
      x: 0.5, y: 0.8, w: 9, h: 0.25,
      fontSize: 15, bold: true, color: colors.accent,
      fontFace: 'Segoe UI'
    });

    const criticalInfo = [
      '• Longest sequence of dependent tasks determining project duration',
      '• Tasks with zero float - any delay impacts project completion',
      '• Focus area for project managers to ensure on-time delivery',
      '• Approximately 70-80% of tasks typically on critical path'
    ];

    criticalInfo.forEach((info, index) => {
      slide3.addText(info, {
        x: 1, y: 1.1 + (index * 0.25), w: 8, h: 0.2,
        fontSize: 11, color: colors.textMedium,
        fontFace: 'Segoe UI'
      });
    });

    slide3.addText('Key Benefits', {
      x: 0.5, y: 2.2, w: 9, h: 0.25,
      fontSize: 15, bold: true, color: colors.accent,
      fontFace: 'Segoe UI'
    });

    const benefits = [
      '• Identify which tasks cannot be delayed without affecting timeline',
      '• Optimize resource allocation for maximum impact on delivery',
      '• Enable effective schedule compression techniques (fast-tracking, crashing)',
      '• Improve project delivery predictability and stakeholder confidence'
    ];

    benefits.forEach((benefit, index) => {
      slide3.addText(benefit, {
        x: 1, y: 2.5 + (index * 0.25), w: 8, h: 0.2,
        fontSize: 11, color: colors.textMedium,
        fontFace: 'Segoe UI'
      });
    });

    // Add a visual example section
    slide3.addText('Example Critical Path Sequence', {
      x: 0.5, y: 3.6, w: 9, h: 0.25,
      fontSize: 15, bold: true, color: colors.accent,
      fontFace: 'Segoe UI'
    });

    // Simple visual flow (more compact)
    const pathItems = ['Initiation', 'Requirements', 'Design', 'Development', 'Testing'];
    pathItems.forEach((item, index) => {
      const itemX = 1.2 + (index * 1.5);
      
      // Box
      slide3.addShape(pres.ShapeType.rect, {
        x: itemX, y: 4, w: 1.3, h: 0.35,
        fill: { color: colors.accent },
        line: { color: colors.textDark, width: 1 }
      });
      
      // Text
      slide3.addText(item, {
        x: itemX, y: 4, w: 1.3, h: 0.35,
        fontSize: 9, color: colors.white, bold: true,
        align: 'center', fontFace: 'Segoe UI'
      });
      
      // Arrow (except for last item)
      if (index < pathItems.length - 1) {
        slide3.addShape(pres.ShapeType.triangle, {
          x: itemX + 1.35, y: 4.15, w: 0.1, h: 0.05,
          fill: { color: colors.textDark },
          line: { width: 0 }
        });
      }
    });

    slide3.addText('Critical tasks shown above must complete on schedule to avoid project delays', {
      x: 0.5, y: 4.6, w: 9, h: 0.25,
      fontSize: 10, color: colors.textMedium, italic: true,
      align: 'center', fontFace: 'Segoe UI'
    });

    // Add a summary box
    slide3.addShape(pres.ShapeType.rect, {
      x: 1, y: 5.1, w: 8, h: 0.8,
      fill: { color: colors.background },
      line: { color: colors.border, width: 1 }
    });

    slide3.addText('Critical Path Impact Summary:', {
      x: 1.2, y: 5.2, w: 7.6, h: 0.2,
      fontSize: 12, bold: true, color: colors.primary,
      fontFace: 'Segoe UI'
    });

    slide3.addText('• Any delay in critical tasks directly extends project completion date\n• Non-critical tasks have float time and can be delayed without impact\n• Focus monitoring and resources on critical path activities', {
      x: 1.2, y: 5.45, w: 7.6, h: 0.4,
      fontSize: 10, color: colors.textMedium,
      fontFace: 'Segoe UI'
    });

    pres.writeFile({ fileName: 'Project_Timeline_Gantt_Template.pptx' });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Planning': return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'Tracking': return 'bg-green-100 text-green-700 border border-green-200';
      case 'Analysis': return 'bg-purple-100 text-purple-700 border border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Planning': return <Calendar className="h-5 w-5" />;
      case 'Tracking': return <Clock className="h-5 w-5" />;
      case 'Analysis': return <TrendingUp className="h-5 w-5" />;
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
                  <Calendar className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Project Scheduling</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Project Timeline
                  <span className="text-accent-400"> Gantt Chart</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Comprehensive Gantt chart template for visual project scheduling with dependencies, 
                  critical path analysis, and resource timeline management.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Formats</div>
                    <div className="text-white">Excel + PowerPoint</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Worksheets</div>
                    <div className="text-white">3 Detailed</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Elements</div>
                    <div className="text-white">15 Key Features</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Usage</div>
                    <div className="text-white">Schedule Management</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Calendar className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Timeline Template Downloads</h2>
                  <div className="flex gap-2">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {timelineElements.filter(e => e.category === 'Planning').length} Planning
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      {timelineElements.filter(e => e.category === 'Tracking').length} Tracking
                    </span>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      {timelineElements.filter(e => e.category === 'Analysis').length} Analysis
                    </span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={downloadExcel}
                    className="btn btn-primary rounded-xl px-6 py-3 font-semibold flex items-center gap-2 hover:shadow-lg transition-all"
                  >
                    <Download className="h-4 w-4" />
                    Download Excel
                  </button>
                  <button 
                    onClick={downloadPowerPoint}
                    className="btn btn-accent rounded-xl px-6 py-3 font-semibold flex items-center gap-2 hover:shadow-lg transition-all"
                  >
                    <Download className="h-4 w-4" />
                    Download PowerPoint
                  </button>
                </div>
              </div>
            </div>

            {/* Visual Gantt Preview */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Sample Gantt Chart Timeline</h3>
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4 text-center">
                {[
                  { phase: 'Initiation', color: 'bg-blue-500', weeks: '1 week' },
                  { phase: 'Requirements', color: 'bg-green-500', weeks: '2 weeks' },
                  { phase: 'Design', color: 'bg-purple-500', weeks: '2 weeks' },
                  { phase: 'Development', color: 'bg-orange-500', weeks: '4 weeks' },
                  { phase: 'Testing', color: 'bg-red-500', weeks: '2 weeks' },
                  { phase: 'Deployment', color: 'bg-gray-500', weeks: '1 week' }
                ].map((phase, index) => (
                  <div key={index} className="text-center">
                    <div className={`${phase.color} rounded-lg p-4 mb-3 text-white font-bold`}>
                      {phase.phase}
                    </div>
                    <p className="text-sm text-gray-600">{phase.weeks}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Elements by Category */}
            {['Planning', 'Tracking', 'Analysis'].map((category) => (
              <div key={category} className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  {getCategoryIcon(category)}
                  <h3 className="text-xl font-bold text-gray-900">{category}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {timelineElements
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
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Template Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Calendar className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Visual Timeline</h4>
                  <p className="text-sm text-gray-600">Interactive Gantt chart with visual task bars</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <BarChart className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Critical Path</h4>
                  <p className="text-sm text-gray-600">Automated critical path identification and analysis</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Dependency Mapping</h4>
                  <p className="text-sm text-gray-600">Task dependencies with predecessor relationships</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Clock className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Progress Tracking</h4>
                  <p className="text-sm text-gray-600">Real-time progress monitoring and reporting</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Resource Management</h4>
                  <p className="text-sm text-gray-600">Resource allocation and utilization tracking</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <FileText className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Multiple Formats</h4>
                  <p className="text-sm text-gray-600">Excel charts and PowerPoint presentations</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Plan Your Timeline?</h3>
                  <p className="text-gray-600">
                    Complete Gantt template with <span className="font-semibold text-primary-600">{timelineElements.length} essential features</span> across 
                    <span className="font-semibold text-accent-600"> 3 comprehensive worksheets</span>.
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

export default ProjectTimelineTemplate; 