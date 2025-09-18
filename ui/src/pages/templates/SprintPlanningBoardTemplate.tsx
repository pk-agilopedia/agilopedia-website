import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Zap, BarChart, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface SprintElement {
  element: string;
  description: string;
  category: 'Planning' | 'Tracking' | 'Metrics';
}

const SprintPlanningBoardTemplate: React.FC = () => {
  const [sprintElements, setSprintElements] = useState<SprintElement[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize sprint planning elements
    const elements: SprintElement[] = [
      // Planning Elements
      {
        element: "Sprint Information",
        description: "Sprint number, duration, start/end dates, and team details",
        category: "Planning"
      },
      {
        element: "Sprint Goal",
        description: "Clear, concise statement of what the sprint aims to achieve",
        category: "Planning"
      },
      {
        element: "Product Backlog Items",
        description: "Prioritized list of user stories and requirements for the sprint",
        category: "Planning"
      },
      {
        element: "User Story Breakdown",
        description: "Detailed user stories with acceptance criteria and story points",
        category: "Planning"
      },
      {
        element: "Task Decomposition",
        description: "Breaking down user stories into specific development tasks",
        category: "Planning"
      },
      {
        element: "Team Capacity",
        description: "Available team hours and individual capacity planning",
        category: "Planning"
      },
      // Tracking Elements
      {
        element: "Sprint Backlog",
        description: "Selected items committed to for the current sprint",
        category: "Tracking"
      },
      {
        element: "Task Board",
        description: "Visual Kanban board with To Do, In Progress, and Done columns",
        category: "Tracking"
      },
      {
        element: "Daily Progress",
        description: "Daily standup notes and progress tracking",
        category: "Tracking"
      },
      {
        element: "Impediments Log",
        description: "Tracking blockers and issues affecting sprint progress",
        category: "Tracking"
      },
      // Metrics Elements
      {
        element: "Burndown Chart",
        description: "Visual representation of work remaining vs. time",
        category: "Metrics"
      },
      {
        element: "Velocity Tracking",
        description: "Story points completed and team velocity metrics",
        category: "Metrics"
      },
      {
        element: "Sprint Retrospective",
        description: "What went well, what could improve, and action items",
        category: "Metrics"
      }
    ];

    setSprintElements(elements);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const workbook = XLSX.utils.book_new();
    
    // Sprint Planning Sheet
    const sprintPlanningData = [
      ['SPRINT PLANNING BOARD', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['SPRINT INFORMATION', '', '', '', '', '', '', ''],
      ['Sprint Number:', '[Enter sprint #]', '', 'Sprint Duration:', '[2 weeks]', '', '', ''],
      ['Start Date:', '[YYYY-MM-DD]', '', 'End Date:', '[YYYY-MM-DD]', '', '', ''],
      ['Scrum Master:', '[Name]', '', 'Product Owner:', '[Name]', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['SPRINT GOAL', '', '', '', '', '', '', ''],
      ['[Clear, concise statement of what this sprint aims to achieve]', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['TEAM CAPACITY', '', '', '', '', '', '', ''],
      ['Team Member', 'Role', 'Available Hours', 'Capacity %', 'Notes', '', '', ''],
      ['[Team Member 1]', '[Developer]', '[40]', '[100%]', '[Full availability]', '', '', ''],
      ['[Team Member 2]', '[Developer]', '[32]', '[80%]', '[Training on Friday]', '', '', ''],
      ['[Team Member 3]', '[Tester]', '[40]', '[100%]', '[Full availability]', '', '', ''],
      ['[Team Member 4]', '[Designer]', '[20]', '[50%]', '[Part-time]', '', '', ''],
      ['TOTAL CAPACITY:', '[132 hours]', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['PRODUCT BACKLOG - SPRINT CANDIDATES', '', '', '', '', '', '', ''],
      ['Priority', 'User Story', 'Story Points', 'Acceptance Criteria', 'Notes', 'Status', '', ''],
      ['1', 'As a user, I want to login so that I can access my account', '5', 'Login form, validation, authentication', 'High priority', 'Committed', '', ''],
      ['2', 'As a user, I want to view my profile so that I can see my info', '3', 'Profile page, edit functionality', '', 'Committed', '', ''],
      ['3', 'As a user, I want to reset password so that I can regain access', '8', 'Reset form, email integration, security', '', 'Committed', '', ''],
      ['4', 'As an admin, I want to manage users so that I can control access', '13', 'User management interface, CRUD operations', 'Nice to have', 'Candidate', '', ''],
      ['', '', '', '', '', '', '', ''],
      ['SPRINT BACKLOG - COMMITTED ITEMS', '', '', '', '', '', '', ''],
      ['User Story', 'Story Points', 'Tasks', 'Assigned To', 'Status', 'Hours Est.', 'Hours Act.', 'Notes'],
      ['Login functionality', '5', 'Design login form', '[Designer]', 'Done', '4', '3', 'Completed early'],
      ['', '', 'Implement authentication', '[Developer 1]', 'In Progress', '8', '6', 'Backend done'],
      ['', '', 'Add form validation', '[Developer 2]', 'To Do', '6', '0', 'Waiting for auth'],
      ['', '', 'Write unit tests', '[Developer 1]', 'To Do', '4', '0', ''],
      ['Profile page', '3', 'Create profile UI', '[Designer]', 'Done', '3', '4', 'Added extra features'],
      ['', '', 'Implement profile API', '[Developer 2]', 'In Progress', '5', '3', 'Good progress'],
      ['', '', 'Add edit functionality', '[Developer 1]', 'To Do', '4', '0', ''],
      ['Password reset', '8', 'Design reset flow', '[Designer]', 'To Do', '2', '0', ''],
      ['', '', 'Implement reset logic', '[Developer 2]', 'To Do', '8', '0', ''],
      ['', '', 'Email integration', '[Developer 1]', 'To Do', '6', '0', 'Check email service'],
      ['', '', 'Security validation', '[Developer 2]', 'To Do', '4', '0', '']
    ];

    const sprintWs = XLSX.utils.aoa_to_sheet(sprintPlanningData);
    sprintWs['!cols'] = [
      { wch: 20 }, { wch: 25 }, { wch: 15 }, { wch: 20 }, { wch: 15 }, { wch: 12 }, { wch: 12 }, { wch: 20 }
    ];
    XLSX.utils.book_append_sheet(workbook, sprintWs, 'Sprint Planning');

    // Task Board Sheet
    const taskBoardData = [
      ['SPRINT TASK BOARD - KANBAN VIEW', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['TO DO', '', 'IN PROGRESS', '', 'DONE', ''],
      ['Add form validation', '6 hrs', 'Implement authentication', '8 hrs', 'Design login form', '4 hrs'],
      ['Write unit tests', '4 hrs', 'Implement profile API', '5 hrs', 'Create profile UI', '3 hrs'],
      ['Design reset flow', '2 hrs', '', '', '', ''],
      ['Implement reset logic', '8 hrs', '', '', '', ''],
      ['Email integration', '6 hrs', '', '', '', ''],
      ['Security validation', '4 hrs', '', '', '', ''],
      ['Add edit functionality', '4 hrs', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['TOTAL: 34 hrs', '', 'TOTAL: 13 hrs', '', 'TOTAL: 7 hrs', ''],
      ['', '', '', '', '', ''],
      ['IMPEDIMENTS', '', '', '', '', ''],
      ['Issue', 'Impact', 'Owner', 'Status', 'Resolution', ''],
      ['Email service setup pending', 'High', 'DevOps', 'Open', 'Waiting for credentials', ''],
      ['Test environment unstable', 'Medium', 'Developer 2', 'In Progress', 'Working with IT team', '']
    ];

    const taskBoardWs = XLSX.utils.aoa_to_sheet(taskBoardData);
    taskBoardWs['!cols'] = [
      { wch: 25 }, { wch: 10 }, { wch: 25 }, { wch: 10 }, { wch: 25 }, { wch: 10 }
    ];
    XLSX.utils.book_append_sheet(workbook, taskBoardWs, 'Task Board');

    // Burndown Chart Sheet
    const burndownData = [
      ['SPRINT BURNDOWN CHART', '', '', ''],
      ['', '', '', ''],
      ['Day', 'Planned (hrs)', 'Actual (hrs)', 'Ideal Burndown'],
      ['Day 1', '54', '54', '54'],
      ['Day 2', '49', '51', '49'],
      ['Day 3', '44', '47', '44'],
      ['Day 4', '39', '43', '39'],
      ['Day 5', '34', '38', '34'],
      ['Day 6', '29', '32', '29'],
      ['Day 7', '24', '26', '24'],
      ['Day 8', '19', '20', '19'],
      ['Day 9', '14', '15', '14'],
      ['Day 10', '9', '10', '9'],
      ['', '', '', ''],
      ['VELOCITY TRACKING', '', '', ''],
      ['Sprint', 'Planned Points', 'Completed Points', 'Velocity'],
      ['Sprint 1', '21', '18', '18'],
      ['Sprint 2', '20', '22', '22'],
      ['Sprint 3', '23', '20', '20'],
      ['Current Sprint', '16', 'TBD', 'TBD'],
      ['Average Velocity:', '20', '', '']
    ];

    const burndownWs = XLSX.utils.aoa_to_sheet(burndownData);
    burndownWs['!cols'] = [
      { wch: 15 }, { wch: 15 }, { wch: 15 }, { wch: 15 }
    ];
    XLSX.utils.book_append_sheet(workbook, burndownWs, 'Burndown & Velocity');

    // Daily Standup Sheet
    const standupData = [
      ['DAILY STANDUP NOTES', '', '', '', ''],
      ['', '', '', '', ''],
      ['Date: [YYYY-MM-DD]', '', '', '', ''],
      ['', '', '', '', ''],
      ['Team Member', 'Yesterday', 'Today', 'Blockers', 'Notes'],
      ['[Team Member 1]', 'Completed login form design', 'Working on authentication backend', 'None', ''],
      ['[Team Member 2]', 'Started profile API implementation', 'Continue profile API work', 'Need test data', 'Will coordinate with team'],
      ['[Team Member 3]', 'Set up testing environment', 'Begin writing test cases', 'Environment still unstable', 'Working with IT'],
      ['[Team Member 4]', 'Reviewed user stories', 'Design password reset flow', 'None', ''],
      ['', '', '', '', ''],
      ['ACTION ITEMS', '', '', '', ''],
      ['Action', 'Owner', 'Due Date', 'Status', 'Notes'],
      ['Get test data for profile API', '[Team Member 1]', '[Today]', 'Open', ''],
      ['Resolve test environment issues', '[IT Team]', '[Tomorrow]', 'In Progress', ''],
      ['Review password reset designs', '[Product Owner]', '[End of week]', 'Pending', '']
    ];

    const standupWs = XLSX.utils.aoa_to_sheet(standupData);
    standupWs['!cols'] = [
      { wch: 20 }, { wch: 30 }, { wch: 30 }, { wch: 20 }, { wch: 20 }
    ];
    XLSX.utils.book_append_sheet(workbook, standupWs, 'Daily Standup');

    // Retrospective Sheet
    const retroData = [
      ['SPRINT RETROSPECTIVE', '', '', ''],
      ['Sprint Number: [X]', '', 'Date: [YYYY-MM-DD]', ''],
      ['', '', '', ''],
      ['WHAT WENT WELL', '', '', ''],
      ['• Team collaboration was excellent', '', '', ''],
      ['• Met most of our sprint commitments', '', '', ''],
      ['• Good progress on authentication features', '', '', ''],
      ['• Daily standups kept everyone aligned', '', '', ''],
      ['', '', '', ''],
      ['WHAT COULD BE IMPROVED', '', '', ''],
      ['• Test environment instability caused delays', '', '', ''],
      ['• Need better estimation for UI tasks', '', '', ''],
      ['• Communication with external teams needs improvement', '', '', ''],
      ['• More time needed for code reviews', '', '', ''],
      ['', '', '', ''],
      ['ACTION ITEMS FOR NEXT SPRINT', '', '', ''],
      ['Action Item', 'Owner', 'Due Date', 'Priority'],
      ['Set up stable test environment', '[DevOps]', '[Before next sprint]', 'High'],
      ['Create estimation guidelines for UI work', '[Team]', '[Next planning]', 'Medium'],
      ['Establish weekly sync with external teams', '[Scrum Master]', '[This week]', 'High'],
      ['Schedule dedicated code review time', '[Team]', '[Next sprint]', 'Medium'],
      ['', '', '', ''],
      ['TEAM METRICS', '', '', ''],
      ['Sprint Goal Achievement:', '80%', '', ''],
      ['Velocity (Story Points):', '13 out of 16 planned', '', ''],
      ['Team Satisfaction (1-5):', '4.2', '', ''],
      ['Code Quality Score:', '85%', '', '']
    ];

    const retroWs = XLSX.utils.aoa_to_sheet(retroData);
    retroWs['!cols'] = [
      { wch: 30 }, { wch: 20 }, { wch: 20 }, { wch: 15 }
    ];
    XLSX.utils.book_append_sheet(workbook, retroWs, 'Retrospective');

    // Generate and download file
    const fileName = 'Sprint_Planning_Board_Template.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Planning': return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'Tracking': return 'bg-green-100 text-green-700 border border-green-200';
      case 'Metrics': return 'bg-purple-100 text-purple-700 border border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Planning': return <Target className="h-5 w-5" />;
      case 'Tracking': return <BarChart className="h-5 w-5" />;
      case 'Metrics': return <Zap className="h-5 w-5" />;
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
                  <Zap className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Agile Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Sprint Planning Board
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Comprehensive Agile sprint planning template with user stories, task breakdown, 
                  capacity planning, and velocity tracking for Scrum teams.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Framework</div>
                    <div className="text-white">Scrum / Agile</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Format</div>
                    <div className="text-white">Excel (.xlsx)</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Worksheets</div>
                    <div className="text-white">5 Comprehensive</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Usage</div>
                    <div className="text-white">Sprint Planning</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Zap className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Sprint Planning Elements</h2>
                  <div className="flex gap-2">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {sprintElements.filter(e => e.category === 'Planning').length} Planning
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      {sprintElements.filter(e => e.category === 'Tracking').length} Tracking
                    </span>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      {sprintElements.filter(e => e.category === 'Metrics').length} Metrics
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

            {/* Elements by Category */}
            {['Planning', 'Tracking', 'Metrics'].map((category) => (
              <div key={category} className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  {getCategoryIcon(category)}
                  <h3 className="text-xl font-bold text-gray-900">{category}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {sprintElements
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
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Template Worksheets</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Sprint Planning</h4>
                  <p className="text-sm text-gray-600">Sprint setup, goals, and backlog items</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <BarChart className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Task Board</h4>
                  <p className="text-sm text-gray-600">Kanban-style task tracking board</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Zap className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Burndown</h4>
                  <p className="text-sm text-gray-600">Progress tracking and velocity metrics</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Clock className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Daily Standup</h4>
                  <p className="text-sm text-gray-600">Daily progress and impediment tracking</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <CheckCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Retrospective</h4>
                  <p className="text-sm text-gray-600">Sprint review and improvement planning</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready for Your Next Sprint?</h3>
                  <p className="text-gray-600">
                    Complete Agile template with <span className="font-semibold text-primary-600">{sprintElements.length} essential elements</span> across 
                    <span className="font-semibold text-accent-600"> 5 comprehensive worksheets</span>.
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

export default SprintPlanningBoardTemplate; 