import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, Columns, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface Task {
  id: string;
  title: string;
  status: string;
  priority: string;
  assignee: string;
  dueDate: string;
  category: string;
  effort: string;
  description: string;
}

const TaskTrackerTemplate: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize task data
    const taskData: Task[] = [
      {
        id: "TASK-001",
        title: "Setup Development Environment",
        status: "Done",
        priority: "High",
        assignee: "John Doe",
        dueDate: "2024-12-20",
        category: "Setup",
        effort: "4 hours",
        description: "Configure development tools and environment"
      },
      {
        id: "TASK-002",
        title: "Design Database Schema",
        status: "In Progress",
        priority: "High",
        assignee: "Jane Smith",
        dueDate: "2024-12-25",
        category: "Design",
        effort: "8 hours",
        description: "Create comprehensive database design"
      },
      {
        id: "TASK-003",
        title: "Create API Endpoints",
        status: "To Do",
        priority: "Medium",
        assignee: "Mike Johnson",
        dueDate: "2024-12-30",
        category: "Development",
        effort: "12 hours",
        description: "Develop REST API endpoints for core functionality"
      },
      {
        id: "TASK-004",
        title: "User Authentication Module",
        status: "To Do",
        priority: "High",
        assignee: "Sarah Wilson",
        dueDate: "2024-12-28",
        category: "Development",
        effort: "16 hours",
        description: "Implement secure user authentication system"
      },
      {
        id: "TASK-005",
        title: "Unit Test Coverage",
        status: "In Progress",
        priority: "Medium",
        assignee: "Tom Brown",
        dueDate: "2025-01-05",
        category: "Testing",
        effort: "6 hours",
        description: "Achieve 80% unit test coverage"
      },
      {
        id: "TASK-006",
        title: "UI/UX Design Review",
        status: "Done",
        priority: "Low",
        assignee: "Lisa Davis",
        dueDate: "2024-12-22",
        category: "Design",
        effort: "3 hours",
        description: "Review and approve UI/UX designs"
      }
    ];

    setTasks(taskData);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const wb = XLSX.utils.book_new();

    // Kanban Board Worksheet
    const kanbanData = [
      ['TASK TRACKER / KANBAN BOARD'],
      [''],
      ['Project Information'],
      ['Project Name:', '[Enter Project Name]'],
      ['Team Lead:', '[Enter Team Lead]'],
      ['Sprint/Iteration:', '[Enter Sprint Number]'],
      ['Start Date:', '[Enter Date]'],
      ['End Date:', '[Enter Date]'],
      ['Last Updated:', '[Enter Date]'],
      [''],
      ['Task Board'],
      ['Task ID', 'Title', 'Description', 'Status', 'Priority', 'Assignee', 'Due Date', 'Category', 'Effort (Hours)', 'Progress %', 'Blockers', 'Comments'],
      ...tasks.map(task => [
        task.id,
        task.title,
        task.description,
        task.status,
        task.priority,
        task.assignee,
        task.dueDate,
        task.category,
        task.effort,
        task.status === 'Done' ? '100%' : task.status === 'In Progress' ? '50%' : '0%',
        '[Blockers]',
        '[Comments]'
      ]),
      [''],
      ['Status Summary'],
      ['Status', 'Count', 'Percentage', 'Total Effort (Hours)'],
      ['To Do', tasks.filter(t => t.status === 'To Do').length.toString(), 
       `${Math.round((tasks.filter(t => t.status === 'To Do').length / tasks.length) * 100)}%`, 
       '28'],
      ['In Progress', tasks.filter(t => t.status === 'In Progress').length.toString(), 
       `${Math.round((tasks.filter(t => t.status === 'In Progress').length / tasks.length) * 100)}%`, 
       '14'],
      ['Done', tasks.filter(t => t.status === 'Done').length.toString(), 
       `${Math.round((tasks.filter(t => t.status === 'Done').length / tasks.length) * 100)}%`, 
       '7'],
      [''],
      ['Priority Breakdown'],
      ['Priority', 'Count', 'Percentage', 'Average Effort'],
      ['High', tasks.filter(t => t.priority === 'High').length.toString(), 
       `${Math.round((tasks.filter(t => t.priority === 'High').length / tasks.length) * 100)}%`, 
       '9.3 hours'],
      ['Medium', tasks.filter(t => t.priority === 'Medium').length.toString(), 
       `${Math.round((tasks.filter(t => t.priority === 'Medium').length / tasks.length) * 100)}%`, 
       '9 hours'],
      ['Low', tasks.filter(t => t.priority === 'Low').length.toString(), 
       `${Math.round((tasks.filter(t => t.priority === 'Low').length / tasks.length) * 100)}%`, 
       '3 hours'],
      [''],
      ['Team Workload'],
      ['Team Member', 'Assigned Tasks', 'Total Effort', 'Completed Tasks', 'Utilization %'],
      ['John Doe', '1', '4 hours', '1', '100%'],
      ['Jane Smith', '1', '8 hours', '0', '50%'],
      ['Mike Johnson', '1', '12 hours', '0', '0%'],
      ['Sarah Wilson', '1', '16 hours', '0', '0%'],
      ['Tom Brown', '1', '6 hours', '0', '50%'],
      ['Lisa Davis', '1', '3 hours', '1', '100%'],
      [''],
      ['Category Analysis'],
      ['Category', 'Task Count', 'Total Effort', 'Completed', 'Completion %'],
      ['Setup', '1', '4 hours', '1', '100%'],
      ['Design', '2', '11 hours', '1', '50%'],
      ['Development', '2', '28 hours', '0', '0%'],
      ['Testing', '1', '6 hours', '0', '0%']
    ];

    const kanbanWS = XLSX.utils.aoa_to_sheet(kanbanData);
    
    // Set column widths
    kanbanWS['!cols'] = [
      { width: 12 }, // Task ID
      { width: 25 }, // Title
      { width: 35 }, // Description
      { width: 12 }, // Status
      { width: 10 }, // Priority
      { width: 15 }, // Assignee
      { width: 12 }, // Due Date
      { width: 12 }, // Category
      { width: 12 }, // Effort
      { width: 10 }, // Progress
      { width: 20 }, // Blockers
      { width: 25 }  // Comments
    ];

    XLSX.utils.book_append_sheet(wb, kanbanWS, 'Kanban Board');

    // Sprint Planning Worksheet
    const sprintData = [
      ['SPRINT PLANNING & TRACKING'],
      [''],
      ['Sprint Information'],
      ['Sprint Number:', '[Sprint #]'],
      ['Sprint Goal:', '[Enter sprint goal and objectives]'],
      ['Duration:', '[X] weeks'],
      ['Start Date:', '[Date]'],
      ['End Date:', '[Date]'],
      ['Team Capacity:', '[X] person-hours'],
      [''],
      ['Sprint Backlog'],
      ['Priority', 'User Story', 'Task', 'Estimate (Hours)', 'Assignee', 'Status', 'Actual Hours', 'Notes'],
      ['1', 'As a user, I want to login', 'Create login form', '4', 'Sarah Wilson', 'To Do', '', 'UI design ready'],
      ['2', 'As a user, I want to login', 'Implement authentication', '8', 'Sarah Wilson', 'To Do', '', 'Backend API needed'],
      ['3', 'As a user, I want to login', 'Add validation', '4', 'Sarah Wilson', 'To Do', '', 'Client & server side'],
      ['4', 'As a developer, I need API', 'Design API endpoints', '6', 'Mike Johnson', 'To Do', '', 'RESTful design'],
      ['5', 'As a developer, I need API', 'Implement core APIs', '12', 'Mike Johnson', 'To Do', '', 'CRUD operations'],
      ['6', 'As a tester, I need tests', 'Write unit tests', '6', 'Tom Brown', 'In Progress', '2', '30% complete'],
      [''],
      ['Daily Standup Tracking'],
      ['Date', 'Team Member', 'Yesterday', 'Today', 'Blockers', 'Notes'],
      ['[Date]', 'John Doe', 'Completed environment setup', 'Start database design', 'None', 'Ready to proceed'],
      ['[Date]', 'Jane Smith', 'Database design 80% done', 'Finish DB design', 'Need schema review', 'Review scheduled'],
      ['[Date]', 'Mike Johnson', 'API planning', 'Start endpoint development', 'Waiting for DB schema', 'Blocked by design'],
      ['[Date]', 'Sarah Wilson', 'UI mockups completed', 'Start login implementation', 'None', 'Design approved'],
      ['[Date]', 'Tom Brown', 'Test plan created', 'Write unit tests', 'Need code to test', 'Waiting for dev'],
      ['[Date]', 'Lisa Davis', 'Design review done', 'UX improvements', 'None', 'Feedback incorporated'],
      [''],
      ['Sprint Metrics'],
      ['Metric', 'Target', 'Actual', 'Variance', 'Status'],
      ['Velocity (Story Points)', '25', 'TBD', 'TBD', 'In Progress'],
      ['Burn Down (Hours)', '120', '100', '+20', 'Behind'],
      ['Completion Rate', '100%', '33%', '-67%', 'On Track'],
      ['Defect Rate', '<5%', '2%', '+3%', 'Good'],
      ['Team Satisfaction', '>4.0/5', '4.2/5', '+0.2', 'Excellent'],
      [''],
      ['Retrospective Items'],
      ['Type', 'Item', 'Action Required', 'Owner', 'Due Date'],
      ['What Went Well', 'Good team collaboration', 'Continue current practices', 'Team', 'Ongoing'],
      ['What Went Well', 'Clear requirements', 'Maintain requirement quality', 'BA Team', 'Ongoing'],
      ['What Could Improve', 'Code review delays', 'Set SLA for reviews', 'Tech Lead', 'Next Sprint'],
      ['What Could Improve', 'Environment issues', 'Automate environment setup', 'DevOps', 'Next Sprint'],
      ['Action Item', 'Improve deployment process', 'Research CI/CD tools', 'DevOps Team', 'Week 2'],
      ['Action Item', 'Team training on new tech', 'Schedule training sessions', 'Team Lead', 'Week 3'],
      [''],
      ['Task Dependencies'],
      ['Task', 'Depends On', 'Type', 'Impact', 'Mitigation'],
      ['Implement authentication', 'Database schema', 'Technical', 'High', 'Parallel development possible'],
      ['API development', 'Database design', 'Sequential', 'High', 'Finalize design quickly'],
      ['Unit testing', 'Code implementation', 'Sequential', 'Medium', 'Test-driven development'],
      ['UI integration', 'API completion', 'Technical', 'Medium', 'Mock API for testing'],
      ['Performance testing', 'Feature completion', 'Sequential', 'Low', 'Load testing environment ready']
    ];

    const sprintWS = XLSX.utils.aoa_to_sheet(sprintData);
    sprintWS['!cols'] = [
      { width: 8 },  // Priority/Type
      { width: 25 }, // User Story/Item
      { width: 20 }, // Task/Action
      { width: 12 }, // Estimate/Owner
      { width: 15 }, // Assignee/Due Date
      { width: 12 }, // Status
      { width: 12 }, // Actual/additional
      { width: 25 }  // Notes
    ];

    XLSX.utils.book_append_sheet(wb, sprintWS, 'Sprint Planning');

    // Task Templates Worksheet
    const templatesData = [
      ['TASK TEMPLATES & WORKFLOWS'],
      [''],
      ['Task Templates'],
      ['Template Name', 'Category', 'Typical Effort', 'Checklist Items', 'Success Criteria'],
      ['User Story Implementation', 'Development', '8-16 hours', 'Requirements analysis, Design, Code, Test, Review', 'Acceptance criteria met, Code reviewed'],
      ['Bug Fix', 'Maintenance', '2-8 hours', 'Reproduce, Analyze, Fix, Test, Deploy', 'Bug resolved, No regression'],
      ['Code Review', 'Quality', '1-2 hours', 'Review code, Check standards, Test coverage, Documentation', 'Code approved, Standards met'],
      ['Database Migration', 'Infrastructure', '4-8 hours', 'Script creation, Testing, Backup, Execute, Verify', 'Migration successful, Data integrity'],
      ['Feature Testing', 'Testing', '4-12 hours', 'Test plan, Execute tests, Report bugs, Verify fixes', 'All tests pass, Quality criteria met'],
      ['Documentation Update', 'Documentation', '2-4 hours', 'Review current docs, Update content, Review, Publish', 'Documentation current and accurate'],
      [''],
      ['Workflow States'],
      ['Status', 'Description', 'Entry Criteria', 'Exit Criteria', 'Responsible Role'],
      ['Backlog', 'Task identified and documented', 'Requirements defined', 'Task prioritized and estimated', 'Product Owner'],
      ['To Do', 'Ready for development', 'Acceptance criteria clear', 'Development started', 'Developer'],
      ['In Progress', 'Work has started', 'Task assigned to developer', 'Development completed', 'Developer'],
      ['Code Review', 'Ready for peer review', 'Code completed and tested', 'Code approved', 'Senior Developer'],
      ['Testing', 'Ready for QA testing', 'Code review passed', 'Testing completed', 'QA Engineer'],
      ['Done', 'Task completed successfully', 'All criteria met', 'Task deployed/delivered', 'Product Owner'],
      ['Blocked', 'Cannot proceed', 'Blocker identified', 'Blocker resolved', 'Team Lead'],
      [''],
      ['Task Estimation Guidelines'],
      ['Size', 'Effort Range', 'Description', 'Examples'],
      ['XS', '1-2 hours', 'Very small changes', 'Text updates, minor config changes'],
      ['S', '2-4 hours', 'Small features or fixes', 'Simple UI changes, basic validations'],
      ['M', '4-8 hours', 'Medium complexity', 'API endpoints, database queries'],
      ['L', '8-16 hours', 'Large features', 'Complex business logic, integrations'],
      ['XL', '16-32 hours', 'Very large features', 'Major components, complex workflows'],
      ['XXL', '32+ hours', 'Epic-sized work', 'Should be broken down into smaller tasks'],
      [''],
      ['Quality Checklist'],
      ['Checkpoint', 'Criteria', 'Required For', 'Verification Method'],
      ['Code Standards', 'Follows coding conventions', 'All development tasks', 'Automated linting'],
      ['Test Coverage', 'Minimum 80% coverage', 'All development tasks', 'Coverage reports'],
      ['Performance', 'Meets performance criteria', 'Critical path features', 'Performance testing'],
      ['Security', 'Security best practices', 'All user-facing features', 'Security review'],
      ['Accessibility', 'WCAG compliance', 'All UI components', 'Accessibility audit'],
      ['Documentation', 'Code and user docs updated', 'All features', 'Documentation review'],
      [''],
      ['Team Capacity Planning'],
      ['Team Member', 'Role', 'Availability %', 'Skills', 'Current Capacity'],
      ['John Doe', 'Senior Developer', '100%', 'React, Node.js, AWS', '40 hours/week'],
      ['Jane Smith', 'Database Developer', '100%', 'SQL, MongoDB, Redis', '40 hours/week'],
      ['Mike Johnson', 'Full Stack Developer', '80%', 'React, Python, PostgreSQL', '32 hours/week'],
      ['Sarah Wilson', 'Frontend Developer', '100%', 'React, TypeScript, CSS', '40 hours/week'],
      ['Tom Brown', 'QA Engineer', '100%', 'Testing, Automation, Selenium', '40 hours/week'],
      ['Lisa Davis', 'UX Designer', '50%', 'Design, Prototyping, User Research', '20 hours/week'],
      [''],
      ['Performance Metrics'],
      ['Metric', 'Definition', 'Target', 'Current', 'Trend'],
      ['Cycle Time', 'Time from start to completion', '<5 days', '3.2 days', 'Improving'],
      ['Lead Time', 'Time from request to delivery', '<10 days', '7.5 days', 'Stable'],
      ['Throughput', 'Tasks completed per week', '>15 tasks', '18 tasks', 'Good'],
      ['WIP Limit', 'Work in progress items', '<8 items', '6 items', 'Good'],
      ['Defect Rate', 'Bugs per feature', '<5%', '3%', 'Good'],
      ['Rework Rate', 'Tasks requiring rework', '<10%', '8%', 'Improving']
    ];

    const templatesWS = XLSX.utils.aoa_to_sheet(templatesData);
    templatesWS['!cols'] = [
      { width: 20 }, // Template/Status/Size
      { width: 15 }, // Category/Description/Effort
      { width: 15 }, // Effort/Entry/Description
      { width: 30 }, // Checklist/Exit/Examples
      { width: 25 }  // Criteria/Role/additional
    ];

    XLSX.utils.book_append_sheet(wb, templatesWS, 'Templates & Workflows');

    // Download file
    XLSX.writeFile(wb, 'Task_Tracker_Kanban_Template.xlsx');
  };

  const getStatusCounts = () => {
    return {
      todo: tasks.filter(t => t.status === 'To Do').length,
      inProgress: tasks.filter(t => t.status === 'In Progress').length,
      done: tasks.filter(t => t.status === 'Done').length
    };
  };

  const statusCounts = getStatusCounts();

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
                  <Columns className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Task Tracker
                  <span className="text-accent-400"> Kanban Board</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Visual task management board with To Do, In Progress, and Done columns, including priority and assignment tracking. 
                  Perfect for agile teams and project workflow management.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Task Tracker</div>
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
                    <div className="text-white">Agile & Workflow</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Columns className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Task Board Status</h2>
                  <div className="flex gap-2">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      To Do: {statusCounts.todo}
                    </span>
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                      In Progress: {statusCounts.inProgress}
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      Done: {statusCounts.done}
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

            {/* Kanban Board Visual */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* To Do Column */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-200">
                <h3 className="font-bold text-blue-900 mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  To Do ({statusCounts.todo})
                </h3>
                <div className="space-y-3">
                  {tasks.filter(t => t.status === 'To Do').map((task, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 shadow-sm border">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-gray-900 text-sm">{task.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded ${
                          task.priority === 'High' ? 'bg-red-100 text-red-700' :
                          task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                      <div className="text-xs text-gray-600 space-y-1">
                        <div><strong>Assignee:</strong> {task.assignee}</div>
                        <div><strong>Due:</strong> {task.dueDate}</div>
                        <div><strong>Effort:</strong> {task.effort}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* In Progress Column */}
              <div className="bg-yellow-50 rounded-2xl p-6 border border-yellow-200">
                <h3 className="font-bold text-yellow-900 mb-4 flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  In Progress ({statusCounts.inProgress})
                </h3>
                <div className="space-y-3">
                  {tasks.filter(t => t.status === 'In Progress').map((task, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 shadow-sm border">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-gray-900 text-sm">{task.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded ${
                          task.priority === 'High' ? 'bg-red-100 text-red-700' :
                          task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                      <div className="text-xs text-gray-600 space-y-1">
                        <div><strong>Assignee:</strong> {task.assignee}</div>
                        <div><strong>Due:</strong> {task.dueDate}</div>
                        <div><strong>Effort:</strong> {task.effort}</div>
                      </div>
                      <div className="mt-2">
                        <div className="bg-gray-200 rounded-full h-2">
                          <div className="bg-yellow-500 h-2 rounded-full" style={{width: '50%'}}></div>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">50% Complete</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Done Column */}
              <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
                <h3 className="font-bold text-green-900 mb-4 flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Done ({statusCounts.done})
                </h3>
                <div className="space-y-3">
                  {tasks.filter(t => t.status === 'Done').map((task, index) => (
                    <div key={index} className="bg-white rounded-lg p-4 shadow-sm border">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-gray-900 text-sm">{task.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded ${
                          task.priority === 'High' ? 'bg-red-100 text-red-700' :
                          task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                      <div className="text-xs text-gray-600 space-y-1">
                        <div><strong>Assignee:</strong> {task.assignee}</div>
                        <div><strong>Completed:</strong> {task.dueDate}</div>
                        <div><strong>Effort:</strong> {task.effort}</div>
                      </div>
                      <div className="mt-2">
                        <div className="bg-green-500 rounded-full h-2"></div>
                        <div className="text-xs text-green-600 mt-1 font-medium">Completed</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Template Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Visual Workflow</h4>
                  <p className="text-sm text-gray-600">Kanban board with drag-and-drop task management</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <User className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Team Tracking</h4>
                  <p className="text-sm text-gray-600">Assignment tracking and workload distribution</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Calendar className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Sprint Planning</h4>
                  <p className="text-sm text-gray-600">Sprint planning and retrospective templates</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Performance Metrics</h4>
                  <p className="text-sm text-gray-600">Velocity tracking and team performance analytics</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Organize Your Tasks?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> sprint planning</span> and team analytics.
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

export default TaskTrackerTemplate; 