import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, Users, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface MeetingNote {
  id: string;
  meetingTitle: string;
  date: string;
  startTime: string;
  endTime: string;
  organizer: string;
  attendees: string[];
  meetingType: string;
  objective: string;
  agenda: string[];
  keyDiscussions: string[];
  decisions: string[];
  actionItems: ActionItem[];
  nextMeeting: string;
}

interface ActionItem {
  id: string;
  description: string;
  owner: string;
  dueDate: string;
  priority: string;
  status: string;
  notes: string;
}

const MeetingNotesTemplate: React.FC = () => {
  const [meetingNotes, setMeetingNotes] = useState<MeetingNote[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize meeting notes data
    const meetingData: MeetingNote[] = [
      {
        id: "MTG-001",
        meetingTitle: "Sprint Planning - Sprint 24",
        date: "2024-12-20",
        startTime: "09:00 AM",
        endTime: "11:00 AM",
        organizer: "Sarah Johnson",
        attendees: ["John Doe", "Jane Smith", "Mike Wilson", "Lisa Chen", "Tom Brown"],
        meetingType: "Sprint Planning",
        objective: "Plan and commit to work for Sprint 24",
        agenda: [
          "Review Sprint 23 outcomes",
          "Review product backlog priorities",
          "Estimate and commit to Sprint 24 stories",
          "Identify dependencies and risks",
          "Define Sprint goal"
        ],
        keyDiscussions: [
          "Sprint 23 velocity was 28 points, slightly below target of 32",
          "New security requirements impact 3 stories in backlog",
          "Database migration needs to be completed before story DEV-456",
          "Team capacity reduced due to Tom's vacation in week 2"
        ],
        decisions: [
          "Sprint 24 goal: Complete user profile enhancement and implement basic notifications",
          "Commit to 26 story points considering team capacity",
          "Defer performance optimization stories to Sprint 25",
          "Schedule technical review session for security requirements"
        ],
        actionItems: [
          {
            id: "AI-001",
            description: "Update story acceptance criteria with security requirements",
            owner: "Jane Smith",
            dueDate: "2024-12-22",
            priority: "High",
            status: "In Progress",
            notes: "Collaborating with security team on requirements"
          },
          {
            id: "AI-002",
            description: "Schedule database migration for Sprint 24",
            owner: "Mike Wilson",
            dueDate: "2024-12-21",
            priority: "High",
            status: "Completed",
            notes: "Migration scheduled for Dec 23rd evening"
          },
          {
            id: "AI-003",
            description: "Create technical design document for notification system",
            owner: "John Doe",
            dueDate: "2024-12-24",
            priority: "Medium",
            status: "Not Started",
            notes: "Pending completion of user research findings"
          }
        ],
        nextMeeting: "Daily Standup - 2024-12-21"
      },
      {
        id: "MTG-002",
        meetingTitle: "Stakeholder Review - Q4 Progress",
        date: "2024-12-18",
        startTime: "02:00 PM",
        endTime: "03:30 PM",
        organizer: "Project Manager",
        attendees: ["Executive Sponsor", "Product Owner", "Tech Lead", "QA Manager", "Business Analyst"],
        meetingType: "Stakeholder Review",
        objective: "Review Q4 progress and discuss Q1 2025 priorities",
        agenda: [
          "Q4 milestone review",
          "Budget and timeline status",
          "Key achievements and challenges",
          "Q1 2025 roadmap discussion",
          "Resource allocation for next quarter"
        ],
        keyDiscussions: [
          "Successfully delivered 85% of planned Q4 features",
          "Budget utilization at 92% with $50K remaining",
          "Team productivity improved 15% with new tools",
          "Customer satisfaction score increased from 4.2 to 4.6"
        ],
        decisions: [
          "Approve additional $25K budget for Q1 2025",
          "Prioritize mobile app development for Q1",
          "Add two new developers to the team in January",
          "Implement monthly stakeholder review meetings"
        ],
        actionItems: [
          {
            id: "AI-004",
            description: "Prepare detailed Q1 2025 project plan",
            owner: "Project Manager",
            dueDate: "2025-01-03",
            priority: "High",
            status: "Not Started",
            notes: "Include resource requirements and timeline"
          },
          {
            id: "AI-005",
            description: "Initiate hiring process for two developers",
            owner: "HR Manager",
            dueDate: "2024-12-30",
            priority: "Medium",
            status: "In Progress",
            notes: "Job postings created, initial screening started"
          }
        ],
        nextMeeting: "Monthly Stakeholder Review - 2025-01-15"
      },
      {
        id: "MTG-003",
        meetingTitle: "Technical Architecture Review",
        date: "2024-12-19",
        startTime: "10:30 AM",
        endTime: "12:00 PM",
        organizer: "Tech Lead",
        attendees: ["Senior Developer", "DevOps Engineer", "Security Architect", "Database Admin"],
        meetingType: "Technical Review",
        objective: "Review proposed architecture changes for scalability improvements",
        agenda: [
          "Current architecture limitations",
          "Proposed microservices approach",
          "Database sharding strategy",
          "Security implications",
          "Implementation timeline"
        ],
        keyDiscussions: [
          "Current monolith struggles with >1000 concurrent users",
          "Microservices will improve scalability but increase complexity",
          "Database sharding needed for user management service",
          "Security review required for inter-service communication"
        ],
        decisions: [
          "Proceed with microservices architecture for user management",
          "Implement database sharding in Phase 1",
          "Use OAuth 2.0 for service-to-service authentication",
          "Create proof of concept before full implementation"
        ],
        actionItems: [
          {
            id: "AI-006",
            description: "Create microservices POC with user service",
            owner: "Senior Developer",
            dueDate: "2025-01-10",
            priority: "High",
            status: "Not Started",
            notes: "Focus on API design and data consistency"
          },
          {
            id: "AI-007",
            description: "Design database sharding strategy",
            owner: "Database Admin",
            dueDate: "2024-12-28",
            priority: "High",
            status: "In Progress",
            notes: "Analyzing current data distribution patterns"
          }
        ],
        nextMeeting: "POC Review Meeting - 2025-01-12"
      }
    ];

    setMeetingNotes(meetingData);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const wb = XLSX.utils.book_new();

    // Meeting Notes Log Worksheet
    const notesData = [
      ['MEETING NOTES & ACTION ITEMS TEMPLATE'],
      [''],
      ['Meeting Information Summary'],
      ['Total Meetings:', meetingNotes.length.toString()],
      ['Total Action Items:', meetingNotes.reduce((sum, meeting) => sum + meeting.actionItems.length, 0).toString()],
      ['Pending Actions:', meetingNotes.reduce((sum, meeting) => sum + meeting.actionItems.filter(ai => ai.status !== 'Completed').length, 0).toString()],
      [''],
      ['Meeting Notes Register'],
      ['Meeting ID', 'Title', 'Date', 'Start Time', 'End Time', 'Organizer', 'Attendees', 'Type', 'Objective', 'Agenda Items', 'Key Discussions', 'Decisions Made', 'Next Meeting'],
      ...meetingNotes.map(meeting => [
        meeting.id,
        meeting.meetingTitle,
        meeting.date,
        meeting.startTime,
        meeting.endTime,
        meeting.organizer,
        meeting.attendees.join(', '),
        meeting.meetingType,
        meeting.objective,
        meeting.agenda.join('; '),
        meeting.keyDiscussions.join('; '),
        meeting.decisions.join('; '),
        meeting.nextMeeting
      ]),
      [''],
      ['Meeting Types Analysis'],
      ['Meeting Type', 'Count', 'Avg Duration', 'Avg Attendees', 'Action Items/Meeting'],
      ['Sprint Planning', '1', '2 hours', '5', '3'],
      ['Stakeholder Review', '1', '1.5 hours', '5', '2'],
      ['Technical Review', '1', '1.5 hours', '4', '2'],
      [''],
      ['Action Items Summary'],
      ['Priority', 'Count', 'Completed', 'In Progress', 'Not Started', 'Completion Rate'],
      ['High', meetingNotes.reduce((sum, m) => sum + m.actionItems.filter(ai => ai.priority === 'High').length, 0).toString(), '1', '2', '1', '25%'],
      ['Medium', meetingNotes.reduce((sum, m) => sum + m.actionItems.filter(ai => ai.priority === 'Medium').length, 0).toString(), '0', '1', '1', '0%'],
      ['Low', meetingNotes.reduce((sum, m) => sum + m.actionItems.filter(ai => ai.priority === 'Low').length, 0).toString(), '0', '0', '0', 'N/A'],
      [''],
      ['Detailed Action Items'],
      ['Action ID', 'Meeting ID', 'Description', 'Owner', 'Due Date', 'Priority', 'Status', 'Notes', 'Days Overdue', 'Follow-up Required'],
      ...meetingNotes.flatMap(meeting => 
        meeting.actionItems.map(ai => [
          ai.id,
          meeting.id,
          ai.description,
          ai.owner,
          ai.dueDate,
          ai.priority,
          ai.status,
          ai.notes,
          '[Calculate]',
          ai.status === 'Completed' ? 'No' : 'Yes'
        ])
      ),
      [''],
      ['Attendee Participation'],
      ['Attendee', 'Meetings Attended', 'Action Items Assigned', 'Completion Rate', 'Avg Response Time'],
      ['John Doe', '1', '1', '0%', 'N/A'],
      ['Jane Smith', '1', '1', '50%', '2 days'],
      ['Mike Wilson', '1', '1', '100%', '1 day'],
      ['Lisa Chen', '1', '0', 'N/A', 'N/A'],
      ['Tom Brown', '1', '0', 'N/A', 'N/A'],
      [''],
      ['Follow-up Dashboard'],
      ['Metric', 'Current Value', 'Target', 'Status', 'Trend'],
      ['Action Item Completion Rate', '14%', '>80%', 'Below Target', 'New tracking'],
      ['Average Response Time', '1.5 days', '<3 days', 'Good', 'Stable'],
      ['Meeting Follow-through', '100%', '100%', 'On Target', 'Good'],
      ['Stakeholder Satisfaction', '4.5/5', '>4.0/5', 'Good', 'Improving'],
      ['Decision Implementation', '67%', '>75%', 'Below Target', 'Needs focus']
    ];

    const notesWS = XLSX.utils.aoa_to_sheet(notesData);
    
    // Set column widths
    notesWS['!cols'] = [
      { width: 12 }, // Meeting ID/Action ID
      { width: 30 }, // Title/Description
      { width: 12 }, // Date
      { width: 10 }, // Start Time
      { width: 10 }, // End Time
      { width: 15 }, // Organizer/Owner
      { width: 30 }, // Attendees
      { width: 15 }, // Type/Priority
      { width: 40 }, // Objective/Notes
      { width: 40 }, // Agenda
      { width: 40 }, // Discussions
      { width: 40 }, // Decisions
      { width: 20 }  // Next Meeting
    ];

    XLSX.utils.book_append_sheet(wb, notesWS, 'Meeting Notes');

    // Meeting Templates Worksheet
    const templatesData = [
      ['MEETING TEMPLATES & BEST PRACTICES'],
      [''],
      ['Meeting Types & Templates'],
      ['Meeting Type', 'Purpose', 'Typical Duration', 'Key Participants', 'Standard Agenda'],
      ['Daily Standup', 'Quick sync and blocker resolution', '15 minutes', 'Development team', 'Yesterday, Today, Blockers'],
      ['Sprint Planning', 'Plan work for upcoming sprint', '2-4 hours', 'Scrum team + PO', 'Backlog review, Estimation, Commitment'],
      ['Sprint Review', 'Demo completed work to stakeholders', '1-2 hours', 'Team + Stakeholders', 'Demo, Feedback, Next steps'],
      ['Retrospective', 'Reflect and improve team processes', '1-1.5 hours', 'Scrum team', 'What worked, What didn\'t, Actions'],
      ['Stakeholder Review', 'Update stakeholders on progress', '1-2 hours', 'Stakeholders + PM', 'Status, Issues, Decisions needed'],
      ['Technical Review', 'Review technical decisions/architecture', '1-2 hours', 'Technical team', 'Current state, Proposal, Decision'],
      ['Project Kickoff', 'Initiate project with all stakeholders', '2-4 hours', 'All stakeholders', 'Objectives, Scope, Roles, Timeline'],
      ['Status Update', 'Regular project progress review', '30-60 minutes', 'Core team + PM', 'Progress, Issues, Next steps'],
      [''],
      ['Agenda Templates'],
      ['Template Name', 'When to Use', 'Standard Structure', 'Time Allocation'],
      ['Problem-Solving Meeting', 'Address specific issues', '1. Problem definition, 2. Root cause analysis, 3. Solution brainstorming, 4. Decision making, 5. Action planning', '5min, 15min, 20min, 10min, 10min'],
      ['Decision-Making Meeting', 'Make important decisions', '1. Context setting, 2. Options presentation, 3. Discussion, 4. Decision, 5. Next steps', '10min, 20min, 20min, 5min, 5min'],
      ['Brainstorming Session', 'Generate ideas and solutions', '1. Objective clarification, 2. Individual ideation, 3. Idea sharing, 4. Idea evaluation, 5. Next steps', '5min, 10min, 30min, 10min, 5min'],
      ['Status Review', 'Track progress and address issues', '1. Previous actions review, 2. Status updates, 3. Issue discussion, 4. Decisions, 5. Action planning', '10min, 30min, 15min, 10min, 15min'],
      ['Planning Meeting', 'Plan future work or projects', '1. Objective setting, 2. Current state review, 3. Planning discussion, 4. Commitment, 5. Next steps', '10min, 15min, 45min, 15min, 15min'],
      [''],
      ['Action Item Best Practices'],
      ['Principle', 'Description', 'Good Example', 'Poor Example'],
      ['Specific & Clear', 'Action should be clearly defined', '"Update user authentication API documentation"', '"Work on documentation"'],
      ['Single Owner', 'One person accountable per action', '"John will create the test plan"', '"Team will create test plan"'],
      ['Realistic Deadline', 'Achievable within given timeframe', '"Complete by Friday EOD"', '"Complete ASAP"'],
      ['Measurable Outcome', 'Clear success criteria defined', '"Deploy feature to staging environment"', '"Make progress on feature"'],
      ['Appropriate Priority', 'Priority matches business impact', '"High: Security patch deployment"', '"High: Update team photos"'],
      ['Regular Follow-up', 'Progress tracked and updated', 'Weekly status updates in meetings', 'No follow-up until deadline'],
      [''],
      ['Meeting Facilitation Guidelines'],
      ['Phase', 'Facilitator Actions', 'Participant Expectations', 'Common Pitfalls'],
      ['Pre-Meeting', 'Send agenda 24hrs ahead, book room, prepare materials', 'Review agenda, prepare input, arrive on time', 'Last-minute agenda changes'],
      ['Opening', 'Start on time, review objectives, set ground rules', 'Active participation, focused attention', 'Starting late, unclear objectives'],
      ['Discussion', 'Keep on track, encourage participation, manage time', 'Stay on topic, respect others, contribute meaningfully', 'Side conversations, dominating discussion'],
      ['Decision Making', 'Summarize options, facilitate consensus, document decisions', 'Provide input, support group decisions', 'Rushed decisions, no documentation'],
      ['Closing', 'Summarize actions, confirm next steps, end on time', 'Confirm understanding of actions', 'Unclear next steps, running over'],
      ['Post-Meeting', 'Send notes within 24hrs, track action items', 'Complete assigned actions, provide updates', 'Delayed notes, ignored actions'],
      [''],
      ['Meeting Effectiveness Metrics'],
      ['Metric', 'How to Measure', 'Target Range', 'Improvement Actions'],
      ['Action Item Completion', 'Completed actions / Total actions assigned', '>80%', 'Better ownership clarity, realistic deadlines'],
      ['Meeting Start Punctuality', 'Meetings starting on time / Total meetings', '>90%', 'Send reminders, address chronic lateness'],
      ['Participant Satisfaction', 'Post-meeting surveys (1-5 scale)', '>4.0', 'Better preparation, more engaging facilitation'],
      ['Decision Quality', 'Decisions implemented successfully / Total decisions', '>75%', 'Better decision criteria, stakeholder buy-in'],
      ['Meeting ROI', 'Value created / (Time spent × hourly cost)', '>2:1', 'Better agenda focus, right participants'],
      [''],
      ['Communication Templates'],
      ['Template Type', 'When to Use', 'Key Components', 'Sample Language'],
      ['Meeting Invitation', 'Scheduling any meeting', 'Purpose, Agenda, Duration, Preparation', '"Join us to discuss Q1 planning. Please review attached documents."'],
      ['Pre-Meeting Reminder', '24 hours before meeting', 'Agenda recap, Preparation items, Logistics', '"Tomorrow\'s meeting agenda attached. Please prepare your status updates."'],
      ['Meeting Notes', 'After every meeting', 'Attendees, Decisions, Actions, Next steps', '"Meeting summary: 3 decisions made, 5 action items assigned."'],
      ['Action Item Update', 'Regular progress tracking', 'Status, Challenges, Revised timeline', '"Action AI-001: 50% complete, on track for Friday delivery."'],
      ['Follow-up Email', 'For missed participants', 'Key outcomes, Decisions affecting them, Actions needed', '"You missed today\'s meeting. Key decision: new deadline is Jan 15."']
    ];

    const templatesWS = XLSX.utils.aoa_to_sheet(templatesData);
    templatesWS['!cols'] = [
      { width: 20 }, // Meeting Type/Template
      { width: 30 }, // Purpose/When
      { width: 35 }, // Duration/Structure
      { width: 25 }, // Participants/Time
      { width: 40 }  // Agenda/Example
    ];

    XLSX.utils.book_append_sheet(wb, templatesWS, 'Meeting Templates');

    // Action Item Tracker Worksheet
    const actionTrackerData = [
      ['ACTION ITEM TRACKER & ANALYTICS'],
      [''],
      ['Action Item Status Dashboard'],
      ['Status', 'Count', 'Percentage', 'Avg Days to Complete', 'Overdue Count'],
      ['Not Started', '3', '43%', 'N/A', '0'],
      ['In Progress', '3', '43%', 'N/A', '0'],
      ['Completed', '1', '14%', '1 day', '0'],
      ['Overdue', '0', '0%', 'N/A', '0'],
      [''],
      ['Priority Analysis'],
      ['Priority Level', 'Total Items', 'Completed', 'Completion Rate', 'Avg Completion Time'],
      ['High', '4', '1', '25%', '1 day'],
      ['Medium', '2', '0', '0%', 'N/A'],
      ['Low', '1', '0', '0%', 'N/A'],
      [''],
      ['Owner Performance'],
      ['Owner', 'Total Assigned', 'Completed', 'Completion Rate', 'Avg Days to Complete', 'Current Overdue'],
      ['Jane Smith', '1', '0', '0%', 'N/A', '0'],
      ['Mike Wilson', '1', '1', '100%', '1', '0'],
      ['John Doe', '1', '0', '0%', 'N/A', '0'],
      ['Project Manager', '1', '0', '0%', 'N/A', '0'],
      ['HR Manager', '1', '0', '0%', 'N/A', '0'],
      ['Senior Developer', '1', '0', '0%', 'N/A', '0'],
      ['Database Admin', '1', '0', '0%', 'N/A', '0'],
      [''],
      ['Meeting Type Impact'],
      ['Meeting Type', 'Action Items Generated', 'Completion Rate', 'Avg Time to Complete'],
      ['Sprint Planning', '3', '33%', '2 days'],
      ['Stakeholder Review', '2', '0%', 'N/A'],
      ['Technical Review', '2', '0%', 'N/A'],
      [''],
      ['Trends Analysis'],
      ['Metric', 'Last Month', 'This Month', 'Trend', 'Target Next Month'],
      ['Total Action Items', 'N/A', '7', 'New tracking', '10'],
      ['Completion Rate', 'N/A', '14%', 'Baseline', '50%'],
      ['Average Response Time', 'N/A', '1.5 days', 'Good', '2 days'],
      ['Overdue Items', 'N/A', '0', 'Excellent', '0'],
      [''],
      ['Action Item Categories'],
      ['Category', 'Description', 'Count', 'Avg Completion Time', 'Success Rate'],
      ['Planning', 'Creating plans, schedules, documents', '2', 'N/A', '0%'],
      ['Technical', 'Development, architecture, technical tasks', '3', 'N/A', '33%'],
      ['Process', 'Process improvements, procedures', '0', 'N/A', 'N/A'],
      ['Communication', 'Updates, notifications, meetings', '0', 'N/A', 'N/A'],
      ['Administrative', 'HR, finance, compliance tasks', '1', 'N/A', '0%'],
      ['Research', 'Investigation, analysis, feasibility', '1', 'N/A', '0%'],
      [''],
      ['Escalation Framework'],
      ['Days Overdue', 'Escalation Level', 'Action Required', 'Notification Recipients'],
      ['1-2 days', 'Level 1', 'Email reminder to owner', 'Action item owner'],
      ['3-5 days', 'Level 2', 'Manager notification + owner reminder', 'Owner + Direct manager'],
      ['6-10 days', 'Level 3', 'Project manager escalation', 'PM + Owner + Manager'],
      ['11+ days', 'Level 4', 'Stakeholder escalation', 'All stakeholders + Executive'],
      [''],
      ['Improvement Recommendations'],
      ['Issue', 'Root Cause', 'Recommendation', 'Expected Impact'],
      ['Low completion rate', 'Unclear action definitions', 'Use SMART criteria for all actions', '+30% completion rate'],
      ['Delayed follow-up', 'No systematic tracking', 'Weekly action item review meetings', '+40% on-time completion'],
      ['Overloaded owners', 'Uneven distribution', 'Balance action item assignment', '+25% faster completion'],
      ['Missing deadlines', 'Unrealistic timelines', 'Better effort estimation', '+50% on-time delivery']
    ];

    const actionTrackerWS = XLSX.utils.aoa_to_sheet(actionTrackerData);
    actionTrackerWS['!cols'] = [
      { width: 20 }, // Category/Issue
      { width: 15 }, // Count/Cause
      { width: 15 }, // Percentage/Recommendation
      { width: 20 }, // Time/Impact
      { width: 15 }  // Additional metrics
    ];

    XLSX.utils.book_append_sheet(wb, actionTrackerWS, 'Action Item Tracker');

    // Download file
    XLSX.writeFile(wb, 'Meeting_Notes_Action_Items_Template.xlsx');
  };

  const getActionItemCounts = () => {
    const allActionItems = meetingNotes.flatMap(meeting => meeting.actionItems);
    return {
      total: allActionItems.length,
      completed: allActionItems.filter(ai => ai.status === 'Completed').length,
      inProgress: allActionItems.filter(ai => ai.status === 'In Progress').length,
      notStarted: allActionItems.filter(ai => ai.status === 'Not Started').length,
      high: allActionItems.filter(ai => ai.priority === 'High').length
    };
  };

  const actionCounts = getActionItemCounts();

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
                  Meeting Notes &
                  <span className="text-accent-400"> Action Items</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Structured meeting notes template with action items, owners, due dates, and follow-up tracking. 
                  Transform meetings into actionable outcomes with comprehensive documentation.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Meeting Management</div>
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
                    <div className="text-white">Team Collaboration</div>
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

      {/* Controls Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            
            {/* Controls */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-700">Action Items Overview</h2>
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      Total: {actionCounts.total}
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      Completed: {actionCounts.completed}
                    </span>
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                      In Progress: {actionCounts.inProgress}
                    </span>
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      Not Started: {actionCounts.notStarted}
                    </span>
                    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                      High Priority: {actionCounts.high}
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

            {/* Meeting Notes Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {meetingNotes.map((meeting, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {meeting.id.split('-')[1]}
                      </div>
                      <div>
                        <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                          {meeting.meetingType}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">
                      {meeting.date}
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-gray-900 mb-2">{meeting.meetingTitle}</h3>
                  <p className="text-sm text-gray-600 mb-3">{meeting.objective}</p>
                  
                  <div className="text-sm text-gray-600 space-y-1 mb-4">
                    <div><strong>Organizer:</strong> {meeting.organizer}</div>
                    <div><strong>Duration:</strong> {meeting.startTime} - {meeting.endTime}</div>
                    <div><strong>Attendees:</strong> {meeting.attendees.length} participants</div>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-xs font-semibold text-gray-700 mb-1">Key Decisions ({meeting.decisions.length}):</h4>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {meeting.decisions.slice(0, 2).map((decision, idx) => (
                          <li key={idx}>• {decision}</li>
                        ))}
                        {meeting.decisions.length > 2 && (
                          <li className="text-gray-500">+ {meeting.decisions.length - 2} more decisions</li>
                        )}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-xs font-semibold text-gray-700 mb-1">Action Items ({meeting.actionItems.length}):</h4>
                      <div className="space-y-1">
                        {meeting.actionItems.slice(0, 2).map((action, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs">
                            <span className={`w-2 h-2 rounded-full ${
                              action.status === 'Completed' ? 'bg-green-500' :
                              action.status === 'In Progress' ? 'bg-yellow-500' :
                              'bg-gray-400'
                            }`}></span>
                            <span className="text-gray-600">{action.description.substring(0, 50)}...</span>
                          </div>
                        ))}
                        {meeting.actionItems.length > 2 && (
                          <div className="text-xs text-gray-500">+ {meeting.actionItems.length - 2} more actions</div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-gray-200">
                    <div className="text-xs text-gray-500">
                      <strong>Next Meeting:</strong> {meeting.nextMeeting}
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
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Action Tracking</h4>
                  <p className="text-sm text-gray-600">Comprehensive action item tracking with owners and deadlines</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Users className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Meeting Templates</h4>
                  <p className="text-sm text-gray-600">Pre-built templates for different meeting types and purposes</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <FileText className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Structured Notes</h4>
                  <p className="text-sm text-gray-600">Organized format for decisions, discussions, and outcomes</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Analytics & Insights</h4>
                  <p className="text-sm text-gray-600">Performance metrics and improvement recommendations</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Transform Your Meetings?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> meeting facilitation</span> and action item tracking.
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

export default MeetingNotesTemplate; 