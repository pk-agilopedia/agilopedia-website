import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, MessageSquare, TrendingUp, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface StandupEntry {
  date: string;
  teamMember: string;
  yesterday: string;
  today: string;
  blockers: string;
  notes: string;
  status: string;
}

const DailyStandupTemplate: React.FC = () => {
  const [standupEntries, setStandupEntries] = useState<StandupEntry[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize standup data
    const standupData: StandupEntry[] = [
      {
        date: "2024-12-23",
        teamMember: "John Doe",
        yesterday: "Completed user authentication module testing",
        today: "Start working on password reset functionality",
        blockers: "None",
        notes: "Authentication tests passed successfully",
        status: "On Track"
      },
      {
        date: "2024-12-23",
        teamMember: "Jane Smith",
        yesterday: "Reviewed database schema changes",
        today: "Implement new API endpoints for user management",
        blockers: "Waiting for security team approval",
        notes: "Schema changes approved by DBA",
        status: "Blocked"
      },
      {
        date: "2024-12-23",
        teamMember: "Mike Johnson",
        yesterday: "Fixed critical bug in payment processing",
        today: "Continue with integration testing",
        blockers: "Test environment unstable",
        notes: "Payment bug fix deployed to staging",
        status: "At Risk"
      },
      {
        date: "2024-12-23",
        teamMember: "Sarah Wilson",
        yesterday: "Designed new UI components for dashboard",
        today: "Implement responsive design for mobile",
        blockers: "None",
        notes: "UI designs approved by stakeholders",
        status: "On Track"
      },
      {
        date: "2024-12-23",
        teamMember: "Tom Brown",
        yesterday: "Created test cases for new features",
        today: "Execute automated test suite",
        blockers: "None",
        notes: "Test coverage increased to 85%",
        status: "On Track"
      },
      {
        date: "2024-12-23",
        teamMember: "Lisa Davis",
        yesterday: "Conducted user research interviews",
        today: "Analyze feedback and create improvement recommendations",
        blockers: "Need more participants for research",
        notes: "Initial feedback very positive",
        status: "At Risk"
      }
    ];

    setStandupEntries(standupData);
  }, []);

  const downloadExcel = () => {
    // Create workbook
    const wb = XLSX.utils.book_new();

    // Daily Standup Worksheet
    const standupData = [
      ['DAILY STANDUP NOTES TEMPLATE'],
      [''],
      ['Meeting Information'],
      ['Project Name:', '[Enter Project Name]'],
      ['Scrum Master:', '[Enter Scrum Master Name]'],
      ['Sprint Number:', '[Enter Sprint #]'],
      ['Meeting Date:', '[Enter Date]'],
      ['Meeting Time:', '[Enter Time]'],
      ['Duration:', '[Duration in minutes]'],
      [''],
      ['Daily Standup Log'],
      ['Date', 'Team Member', 'What I Did Yesterday', 'What I Will Do Today', 'Blockers/Impediments', 'Notes', 'Status', 'Action Items', 'Follow-up Required'],
      ...standupEntries.map(entry => [
        entry.date,
        entry.teamMember,
        entry.yesterday,
        entry.today,
        entry.blockers,
        entry.notes,
        entry.status,
        '[Action Items]',
        '[Follow-up Required]'
      ]),
      [''],
      ['Team Status Summary'],
      ['Status', 'Count', 'Percentage', 'Team Members'],
      ['On Track', standupEntries.filter(e => e.status === 'On Track').length.toString(), 
       `${Math.round((standupEntries.filter(e => e.status === 'On Track').length / standupEntries.length) * 100)}%`,
       standupEntries.filter(e => e.status === 'On Track').map(e => e.teamMember).join(', ')],
      ['At Risk', standupEntries.filter(e => e.status === 'At Risk').length.toString(), 
       `${Math.round((standupEntries.filter(e => e.status === 'At Risk').length / standupEntries.length) * 100)}%`,
       standupEntries.filter(e => e.status === 'At Risk').map(e => e.teamMember).join(', ')],
      ['Blocked', standupEntries.filter(e => e.status === 'Blocked').length.toString(), 
       `${Math.round((standupEntries.filter(e => e.status === 'Blocked').length / standupEntries.length) * 100)}%`,
       standupEntries.filter(e => e.status === 'Blocked').map(e => e.teamMember).join(', ')],
      [''],
      ['Blockers & Impediments'],
      ['Blocker', 'Affected Team Member', 'Impact', 'Priority', 'Owner', 'Target Resolution', 'Status'],
      ['Security team approval pending', 'Jane Smith', 'High', 'High', 'Security Manager', 'Tomorrow', 'Open'],
      ['Test environment unstable', 'Mike Johnson', 'Medium', 'Medium', 'DevOps Team', 'Today', 'In Progress'],
      ['Need more research participants', 'Lisa Davis', 'Low', 'Low', 'Product Manager', 'Next week', 'Open'],
      [''],
      ['Action Items'],
      ['Action Item', 'Owner', 'Due Date', 'Priority', 'Status', 'Notes'],
      ['Follow up with security team', 'Scrum Master', 'Today', 'High', 'Open', 'Escalate if no response by EOD'],
      ['Fix test environment issues', 'DevOps Team', 'Today', 'Medium', 'In Progress', 'Root cause identified'],
      ['Recruit additional research participants', 'Product Manager', 'This week', 'Low', 'Open', 'Use internal channels first'],
      ['Schedule architecture review', 'Tech Lead', 'Tomorrow', 'Medium', 'Open', 'For database changes'],
      [''],
      ['Sprint Progress'],
      ['Metric', 'Target', 'Current', 'Variance', 'Trend'],
      ['Stories Completed', '8', '5', '-3', 'Behind'],
      ['Story Points Burned', '40', '25', '-15', 'Behind'],
      ['Team Velocity', '35', '30', '-5', 'Stable'],
      ['Blocker Count', '<3', '3', '0', 'Stable'],
      ['Team Satisfaction', '>4/5', '4.2/5', '+0.2', 'Good'],
      [''],
      ['Weekly Trends'],
      ['Week', 'Stories Completed', 'Blockers', 'Team Mood', 'Velocity', 'Notes'],
      ['Week 1', '6', '2', '4.0/5', '32', 'Good start to sprint'],
      ['Week 2', '7', '1', '4.3/5', '35', 'Strong progress'],
      ['Week 3', '5', '3', '3.8/5', '28', 'Some challenges emerged'],
      ['Current Week', '5', '3', '4.2/5', '30', 'Recovering from blockers']
    ];

    const standupWS = XLSX.utils.aoa_to_sheet(standupData);
    
    // Set column widths
    standupWS['!cols'] = [
      { width: 12 }, // Date
      { width: 15 }, // Team Member
      { width: 35 }, // Yesterday
      { width: 35 }, // Today
      { width: 25 }, // Blockers
      { width: 25 }, // Notes
      { width: 12 }, // Status
      { width: 25 }, // Action Items
      { width: 15 }  // Follow-up
    ];

    XLSX.utils.book_append_sheet(wb, standupWS, 'Daily Standup');

    // Meeting Templates Worksheet
    const templatesData = [
      ['STANDUP MEETING TEMPLATES'],
      [''],
      ['Standard Standup Questions'],
      ['Question', 'Purpose', 'Time Limit', 'Focus Area'],
      ['What did you accomplish yesterday?', 'Track progress and share achievements', '1-2 minutes', 'Completed work'],
      ['What will you do today?', 'Plan and coordinate daily work', '1-2 minutes', 'Planned work'],
      ['Are there any blockers or impediments?', 'Identify and resolve obstacles', '1-2 minutes', 'Impediments'],
      [''],
      ['Standup Variations'],
      ['Variation', 'When to Use', 'Questions/Format', 'Benefits'],
      ['Standard 3-Question', 'Regular sprints', 'Yesterday, Today, Blockers', 'Simple and focused'],
      ['Walking the Board', 'Visual teams', 'Review each story/task', 'Story-centric view'],
      ['Yesterday\'s Goals', 'Goal-oriented teams', 'Goals achieved, Today\'s goals, Help needed', 'Goal alignment'],
      ['Plus/Delta', 'Retrospective focus', 'What went well, What to improve, Actions', 'Continuous improvement'],
      ['Round Robin', 'Equal participation', 'Each person shares in turn', 'Everyone contributes'],
      [''],
      ['Meeting Guidelines'],
      ['Guideline', 'Description', 'Benefit', 'Common Mistakes to Avoid'],
      ['Time-boxed to 15 minutes', 'Keep meeting short and focused', 'Maintains energy and attention', 'Going over time, detailed discussions'],
      ['Same time and place', 'Establish routine and habit', 'Reduces coordination overhead', 'Frequent schedule changes'],
      ['Stand while talking', 'Encourage brevity and focus', 'Keeps energy high', 'Sitting leads to longer meetings'],
      ['Focus on coordination', 'Share information for team coordination', 'Improves team synchronization', 'Problem-solving in detail'],
      ['Everyone participates', 'Ensure all voices are heard', 'Builds team accountability', 'Passive participation'],
      [''],
      ['Facilitation Tips'],
      ['Situation', 'Facilitation Technique', 'Example Response', 'Outcome'],
      ['Someone goes into too much detail', 'Politely redirect', '"Let\'s take this offline after standup"', 'Keeps meeting on track'],
      ['Team member is consistently late', 'Address privately', 'One-on-one conversation', 'Improves punctuality'],
      ['Blockers are not being resolved', 'Track and escalate', 'Create action items with owners', 'Faster resolution'],
      ['Low energy or participation', 'Change format or location', 'Try walking meetings or games', 'Increased engagement'],
      ['Same blockers every day', 'Dig deeper', 'Ask "What would help resolve this?"', 'Better problem-solving'],
      [''],
      ['Remote Standup Best Practices'],
      ['Practice', 'Tool/Method', 'Benefit', 'Implementation Tips'],
      ['Video cameras on', 'Video conferencing', 'Better connection and engagement', 'Lead by example, make it optional initially'],
      ['Use virtual boards', 'Digital kanban tools', 'Visual progress tracking', 'Share screen during updates'],
      ['Rotate speaking order', 'Random selection', 'Prevents routine, increases attention', 'Use online tools or simple rotation'],
      ['Record key points', 'Shared documents', 'Async team members can catch up', 'Assign rotating note-taker'],
      ['Time zone awareness', 'Scheduling tools', 'Inclusive for distributed teams', 'Find optimal times for majority'],
      [''],
      ['Metrics & Tracking'],
      ['Metric', 'How to Measure', 'Target Range', 'Red Flags'],
      ['Meeting Duration', 'Time tracking', '10-15 minutes', '>20 minutes consistently'],
      ['Attendance Rate', 'Attendance tracking', '>90%', '<80% attendance'],
      ['Blocker Resolution Time', 'Track from identification to resolution', '<2 days average', '>5 days average'],
      ['Action Item Completion', 'Track follow-through', '>85%', '<70% completion'],
      ['Team Satisfaction', 'Regular surveys', '>4/5 rating', '<3.5/5 rating'],
      [''],
      ['Common Challenges & Solutions'],
      ['Challenge', 'Root Cause', 'Solution', 'Prevention'],
      ['Meeting runs long', 'Too much detail or problem-solving', 'Strict timeboxing and parking lot', 'Clear agenda and expectations'],
      ['Poor attendance', 'Perceived low value', 'Make meetings more valuable and engaging', 'Regular feedback and adjustment'],
      ['Same updates every day', 'Lack of progress or variety', 'Investigate blockers and help team', 'Better sprint planning'],
      ['No collaboration', 'Individual focus only', 'Encourage cross-team discussions', 'Team building and shared goals'],
      ['Rushed or surface-level', 'Time pressure', 'Focus on quality over speed', 'Right-size team and scope']
    ];

    const templatesWS = XLSX.utils.aoa_to_sheet(templatesData);
    templatesWS['!cols'] = [
      { width: 25 }, // Question/Variation/Guideline
      { width: 30 }, // Purpose/When/Description
      { width: 25 }, // Time/Questions/Benefit
      { width: 25 }  // Focus/Benefits/Common Mistakes
    ];

    XLSX.utils.book_append_sheet(wb, templatesWS, 'Meeting Templates');

    // Team Insights Worksheet
    const insightsData = [
      ['TEAM INSIGHTS & ANALYTICS'],
      [''],
      ['Individual Performance Tracking'],
      ['Team Member', 'Avg Daily Stories', 'Blocker Frequency', 'Help Requests', 'Collaboration Score', 'Trends'],
      ['John Doe', '1.2', 'Low (0.2/day)', 'Medium (0.5/day)', '4.5/5', 'Consistent performer'],
      ['Jane Smith', '1.5', 'Medium (0.5/day)', 'Low (0.2/day)', '4.8/5', 'High contributor'],
      ['Mike Johnson', '1.0', 'High (0.8/day)', 'High (1.0/day)', '4.2/5', 'Needs support'],
      ['Sarah Wilson', '1.3', 'Low (0.1/day)', 'Medium (0.4/day)', '4.6/5', 'Reliable team player'],
      ['Tom Brown', '1.1', 'Medium (0.4/day)', 'Low (0.3/day)', '4.3/5', 'Steady progress'],
      ['Lisa Davis', '0.8', 'Medium (0.6/day)', 'Medium (0.6/day)', '4.4/5', 'Research focused'],
      [''],
      ['Blocker Analysis'],
      ['Blocker Category', 'Frequency', 'Avg Resolution Time', 'Impact Level', 'Common Sources'],
      ['Technical Issues', '35%', '2.5 days', 'High', 'Environment, Dependencies, Tools'],
      ['Resource Availability', '25%', '1.5 days', 'Medium', 'People, Equipment, Information'],
      ['External Dependencies', '20%', '4.0 days', 'High', 'Vendors, Other Teams, Approvals'],
      ['Process Issues', '15%', '3.0 days', 'Medium', 'Procedures, Guidelines, Workflows'],
      ['Scope/Requirements', '5%', '5.0 days', 'High', 'Unclear requirements, Changes'],
      [''],
      ['Sprint Health Indicators'],
      ['Indicator', 'Current Value', 'Target', 'Status', 'Trend (Last 3 Sprints)'],
      ['Daily Progress Rate', '75%', '>80%', 'Below Target', '72%, 78%, 75%'],
      ['Blocker Resolution Efficiency', '65%', '>70%', 'Below Target', '60%, 68%, 65%'],
      ['Team Collaboration Index', '4.3/5', '>4.0/5', 'Good', '4.1, 4.2, 4.3'],
      ['Story Completion Rate', '85%', '>90%', 'Below Target', '88%, 82%, 85%'],
      ['Sprint Goal Achievement', '80%', '100%', 'At Risk', '90%, 75%, 80%'],
      [''],
      ['Communication Patterns'],
      ['Pattern', 'Frequency', 'Effectiveness', 'Improvement Opportunities'],
      ['Cross-team collaboration', 'Daily', '4.2/5', 'More proactive communication'],
      ['Blocker escalation', 'As needed', '3.8/5', 'Faster escalation process'],
      ['Knowledge sharing', '2-3x/week', '4.5/5', 'Document learnings better'],
      ['Help requests', 'Daily', '4.3/5', 'Pair programming sessions'],
      ['Progress updates', 'Daily', '4.1/5', 'More specific metrics'],
      [''],
      ['Recommendations'],
      ['Area', 'Current Challenge', 'Recommended Action', 'Success Metric', 'Timeline'],
      ['Blocker Resolution', 'Slow resolution times', 'Implement escalation matrix', '<2 days avg resolution', '2 weeks'],
      ['Team Collaboration', 'Siloed work patterns', 'Increase pair programming', '>4.5 collaboration score', '1 month'],
      ['Progress Tracking', 'Inconsistent updates', 'Standardize reporting format', '>90% complete updates', '1 week'],
      ['External Dependencies', 'Long wait times', 'Proactive dependency management', '<3 days external resolution', '3 weeks'],
      ['Team Development', 'Skill gaps identified', 'Cross-training sessions', 'Reduced help requests', '6 weeks']
    ];

    const insightsWS = XLSX.utils.aoa_to_sheet(insightsData);
    insightsWS['!cols'] = [
      { width: 20 }, // Team Member/Category/Indicator
      { width: 15 }, // Avg/Frequency/Current
      { width: 15 }, // Frequency/Time/Target
      { width: 15 }, // Requests/Impact/Status
      { width: 25 }, // Score/Sources/Trend
      { width: 25 }  // Trends/additional info
    ];

    XLSX.utils.book_append_sheet(wb, insightsWS, 'Team Insights');

    // Download file
    XLSX.writeFile(wb, 'Daily_Standup_Notes_Template.xlsx');
  };

  const getStatusCounts = () => {
    return {
      onTrack: standupEntries.filter(e => e.status === 'On Track').length,
      atRisk: standupEntries.filter(e => e.status === 'At Risk').length,
      blocked: standupEntries.filter(e => e.status === 'Blocked').length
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
                  <MessageSquare className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Daily Standup
                  <span className="text-accent-400"> Notes</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Structured template for daily standup meetings and progress tracking with blockers and action items. 
                  Perfect for Scrum teams to maintain clear communication and track impediments.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Daily Standup</div>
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
                    <div className="text-white">Scrum & Agile</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <MessageSquare className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Team Status Overview</h2>
                  <div className="flex gap-2">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      On Track: {statusCounts.onTrack}
                    </span>
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                      At Risk: {statusCounts.atRisk}
                    </span>
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      Blocked: {statusCounts.blocked}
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

            {/* Standup Entries Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {standupEntries.map((entry, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {entry.teamMember.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{entry.teamMember}</h3>
                        <p className="text-xs text-gray-500">{entry.date}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      entry.status === 'On Track' ? 'bg-green-100 text-green-700' :
                      entry.status === 'At Risk' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {entry.status}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-1">Yesterday:</h4>
                      <p className="text-sm text-gray-600">{entry.yesterday}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-1">Today:</h4>
                      <p className="text-sm text-gray-600">{entry.today}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-700 mb-1">Blockers:</h4>
                      <p className={`text-sm ${entry.blockers === 'None' ? 'text-green-600' : 'text-red-600'}`}>
                        {entry.blockers}
                      </p>
                    </div>
                    {entry.notes && (
                      <div>
                        <h4 className="text-sm font-semibold text-gray-700 mb-1">Notes:</h4>
                        <p className="text-sm text-gray-500">{entry.notes}</p>
                      </div>
                    )}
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
                  <h4 className="font-semibold text-gray-900 mb-2">Progress Tracking</h4>
                  <p className="text-sm text-gray-600">Daily progress updates with yesterday/today format</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <AlertCircle className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Blocker Management</h4>
                  <p className="text-sm text-gray-600">Identify and track impediments with resolution plans</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <User className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Team Insights</h4>
                  <p className="text-sm text-gray-600">Individual performance and collaboration analytics</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TrendingUp className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Meeting Templates</h4>
                  <p className="text-sm text-gray-600">Various standup formats and facilitation guides</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Improve Your Standups?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> meeting facilitation</span> and team analytics.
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

export default DailyStandupTemplate; 