import React, { useRef, useEffect, useState } from 'react';
import { Calendar, User, Clock, ArrowLeft, ArrowRight, BookOpen, Bot, Users, Zap, Target, TrendingUp, CheckCircle, Lightbulb, MessageSquare, GitBranch, Activity, BarChart3, Timer, AlertTriangle, Workflow, Brain, Network, Settings } from 'lucide-react';
import GetStartedModal from '../../components/ui/GetStartedModal';
import ShareButton from '../../components/ui/ShareButton';

const AiAgentsProjectManagement: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const articleData = {
    title: "From Traditional PM to AI-Augmented Delivery: How AI Agents Are Transforming Project Management",
    url: "/blog/ai-agents-project-management",
    excerpt: "Discover how AI agents are revolutionizing project management, from automating status updates to enabling proactive risk detection and transforming the role of project managers."
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current);
      }
    };
  }, []);

  const aiAgentCapabilities = [
    {
      icon: <Activity className="h-6 w-6" />,
      title: "Project Tracking",
      description: [
        "Automated correlation of version control commit metadata with project story identifiers",
        "Continuous monitoring of repository activity and commit message parsing",
        "Real-time synchronization between development progress and project management workflows",
        "Extraction of ticket references (e.g., 'PROJ-123') from commit messages",
        "Elimination of manual status reconciliation",
        "Up-to-the-minute delivery insights for stakeholders"
      ],
      impact: "Real-time feature completion tracking, automatic project management synchronization, 90% reduction in manual status updates"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Sprint Management",
      description: [
        "Generation of comprehensive user stories with well-defined descriptions",
        "Creation of standardized acceptance criteria for all stories",
        "Analysis of team member expertise and skill sets",
        "Assessment of current workload distribution across team members",
        "Historical velocity pattern analysis for optimal planning",
        "Automated workflow state management and progression",
        "Consistent formatting and structure across sprint artifacts"
      ],
      impact: "Automated story creation, intelligent task assignment, seamless workflow transitions"
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Reporting",
      description: [
        "Aggregation of multi-source data streams (version control, issue tracking, collaboration)",
        "Generation of executive-ready weekly status reports",
        "Creation of monthly executive summaries for C-level presentations",
        "Optimization for steering committee governance requirements",
        "Elimination of manual data collection and synthesis overhead",
        "Automated compilation of team achievements and progress metrics"
      ],
      impact: "Zero-effort status reports, 80% time savings on stakeholder communications, comprehensive progress summaries"
    },
    {
      icon: <AlertTriangle className="h-6 w-6" />,
      title: "Risks and Blockers",
      description: [
        "Continuous monitoring of development velocity patterns",
        "Cross-referencing of ticket lifecycle data with repository commit frequency",
        "Detection of stagnant work items and potential delivery impediments",
        "Configurable threshold algorithms for identifying blocked tickets",
        "Automatic escalation of concerns to relevant stakeholders",
        "Intelligent notification workflows for timely issue resolution"
      ],
      impact: "Early blocker detection, proactive risk identification, 70% faster issue resolution"
    }
  ];

  const workflowComparison = [
    {
      traditional: "Periodic updates",
      aiAugmented: "Real-time status",
      description: "Continuous monitoring replaces weekly status meetings"
    },
    {
      traditional: "Manual data gathering",
      aiAugmented: "Automated insights from tools",
      description: "AI agents collect and analyze data from all integrated systems"
    },
    {
      traditional: "Static dashboards",
      aiAugmented: "Interactive, conversational UIs",
      description: "Natural language queries for instant project insights"
    },
    {
      traditional: "Reactive issue resolution",
      aiAugmented: "Proactive risk detection",
      description: "Predictive analytics identify problems before they occur"
    },
    {
      traditional: "Human bandwidth bottleneck",
      aiAugmented: "Scalable intelligence, 24×7 agents",
      description: "AI assistants work around the clock without fatigue"
    }
  ];

  const handleScheduleConsultation = () => {
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="bg-gradient-to-br from-primary-700 via-primary-600 to-accent-600 text-white py-20 pt-32"
      >
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center text-sm text-gray-200 mb-6">
              <a href="/blog" className="hover:text-white transition-colors">Blog</a>
              <span className="mx-2">/</span>
              <span className="text-accent-400">AI & Project Management</span>
            </div>

            {/* Category Badge */}
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <BookOpen className="h-4 w-4 mr-2 text-accent-400" />
              <span className="text-accent-400 font-medium">AI & Automation</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              From Traditional PM to 
              <span className="text-accent-400"> AI-Augmented Delivery</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-100 mb-8 leading-relaxed">
              How AI agents are transforming project management from reactive task coordination 
              to proactive, intelligent delivery orchestration that scales with your team.
            </p>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-200">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2" />
                <span>Priyanka K</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>June 20, 2025</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                <span>12 min read</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Bar */}
      <section className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container">
          <div className="flex items-center justify-between py-4">
            <a 
              href="/blog/all-articles" 
              className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Articles
            </a>
            <div className="flex items-center gap-4">
              <ShareButton 
                title={articleData.title}
                url={articleData.url}
                excerpt={articleData.excerpt}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="section bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                <strong className="text-primary-600">Project management has always required a balance of structure, clarity, and adaptability.</strong> 
                Yet even with modern tools, much of a project manager's time is still spent gathering data, creating reports, and following up on tasks. 
                These activities are essential — but they're also repetitive, manual, and ripe for disruption.
              </p>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                <strong className="text-primary-600">Enter AI agents: intelligent, always-on assistants that can interpret context, take action, and collaborate across systems like project management tools, documentation platforms, and team collaboration channels.</strong> 
                These agents are transforming how project teams work — not by replacing humans, but by automating the operational layers so that people can focus on what matters most: decisions, alignment, and delivery.
              </p>

              <p className="text-gray-700 leading-relaxed mb-8">
                This isn't about adding another tool to your stack. <strong className="text-primary-600">AI agents integrate directly into where your team already works—Microsoft Teams, Slack, or your preferred collaboration platform</strong>. 
                Simply ask "What's blocking the sprint?" or "Update the client on delivery status" and watch as intelligent systems handle the coordination in the background. 
                Imagine the freedom of managing projects from your phone during commutes or while traveling, without needing laptop access. 
                The teams mastering this conversational approach to project management aren't just delivering faster—they're building 
                a competitive advantage that compounds over time.
              </p>
            </div>

            {/* Traditional PM vs AI-Augmented */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                How Traditional Project Management Works
              </h2>
              
              <div className="bg-gray-50 rounded-2xl p-8 mb-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="text-center">
                    <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <Target className="h-8 w-8 text-primary-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Planning</h3>
                    <p className="text-sm text-gray-600">Structured phase-based approach with manual scope definition</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-accent-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <Activity className="h-8 w-8 text-accent-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Execution</h3>
                    <p className="text-sm text-gray-600">Task coordination through meetings and manual tracking</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <BarChart3 className="h-8 w-8 text-orange-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Monitoring</h3>
                    <p className="text-sm text-gray-600">Manual status tracking and time-consuming reporting</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Closure</h3>
                    <p className="text-sm text-gray-600">Reactive risk management and PM bandwidth dependency</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Traditional Tools & Key Challenges</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="font-medium text-gray-700 mb-2">Common Tools:</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Project management platforms, documentation tools, Excel</li>
                        <li>• Stand-up meetings and status calls</li>
                        <li>• Email-based coordination</li>
                        <li>• Manual dashboard updates</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700 mb-2">Key Challenges:</p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        <li>• Manual status tracking and updates</li>
                        <li>• Time-consuming reporting processes</li>
                        <li>• Siloed information across tools</li>
                        <li>• Reactive risk and blocker management</li>
                        <li>• Dependence on PM bandwidth for orchestration</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Agents Introduction */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                The Rise of AI Agents in Project Management
              </h2>
              
              <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">What are AI Agents?</h3>
                <p className="text-gray-700 leading-relaxed mb-6">
                  AI agents are autonomous software systems that combine large language models (LLMs), API integrations, and decision-making logic 
                  to perform complex tasks without constant human supervision. Unlike traditional automation that follows pre-programmed rules, 
                  AI agents can interpret context, make informed decisions, and adapt their behavior based on changing project conditions and user requirements.
                </p>

                <p className="text-gray-700 leading-relaxed mb-6">
                  <strong className="text-primary-600">Architecture & Implementation:</strong> Modern AI agents typically consist of three core components: 
                  a reasoning engine (powered by LLMs like GPT-4, Claude, or domain-specific models), a tool integration layer (connecting to APIs 
                  for project management platforms, version control, and communication tools), and a memory system (maintaining context across 
                  conversations and storing project state information).
                </p>

                <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
                  <h4 className="font-semibold text-gray-900 mb-4">How Project Management AI Agents Work:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-800 mb-3">Input Processing:</h5>
                      <ul className="text-gray-600 space-y-2 text-sm">
                        <li>• Natural language queries via chat interfaces (Slack, Teams, web)</li>
                        <li>• Scheduled triggers (daily standup reports, sprint reviews)</li>
                        <li>• Event-driven actions (code commits, ticket updates, deadline alerts)</li>
                        <li>• API webhooks from integrated project management tools</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-800 mb-3">Decision Making:</h5>
                      <ul className="text-gray-600 space-y-2 text-sm">
                        <li>• Context analysis using conversation history and project data</li>
                        <li>• Multi-step reasoning for complex workflow orchestration</li>
                        <li>• Risk assessment based on historical patterns and current metrics</li>
                        <li>• Priority evaluation considering business rules and team capacity</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
                  <h4 className="font-semibold text-gray-900 mb-4">Implementation Patterns:</h4>
                  <div className="space-y-4">
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h5 className="font-medium text-gray-800 mb-2">API-First Architecture</h5>
                      <p className="text-gray-600 text-sm">Agents connect to existing tools via REST/GraphQL APIs, enabling seamless integration 
                      without disrupting current workflows. Common integrations include project management platforms, version control systems, 
                      CI/CD pipelines, and communication channels.</p>
                    </div>
                    <div className="border-l-4 border-green-500 pl-4">
                      <h5 className="font-medium text-gray-800 mb-2">Conversational Interfaces</h5>
                      <p className="text-gray-600 text-sm">Teams interact through natural language in familiar environments (Slack bots, Teams apps, 
                      web dashboards). Agents understand context, maintain conversation state, and can clarify ambiguous requests through follow-up questions.</p>
                    </div>
                    <div className="border-l-4 border-purple-500 pl-4">
                      <h5 className="font-medium text-gray-800 mb-2">Event-Driven Automation</h5>
                      <p className="text-gray-600 text-sm">Agents monitor project events in real-time, automatically responding to code commits, 
                      ticket status changes, deadline approaches, and performance anomalies. They can escalate issues, update stakeholders, 
                      and trigger corrective actions autonomously.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">What Project Management AI Agents Can Do:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-medium text-gray-800 mb-3">Autonomous Operations:</h5>
                      <ul className="text-gray-600 space-y-2 text-sm">
                        <li>• Generate comprehensive project status reports from multi-source data</li>
                        <li>• Create and assign tasks based on conversation context and team capacity</li>
                        <li>• Detect and escalate blockers using pattern recognition algorithms</li>
                        <li>• Coordinate cross-team dependencies and schedule optimization</li>
                        <li>• Maintain project documentation and knowledge bases automatically</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-800 mb-3">Intelligent Analysis:</h5>
                      <ul className="text-gray-600 space-y-2 text-sm">
                        <li>• Predict delivery risks using historical velocity and current trends</li>
                        <li>• Recommend resource allocation based on skill matching and workload</li>
                        <li>• Identify process bottlenecks through workflow analysis</li>
                        <li>• Suggest scope adjustments to meet delivery commitments</li>
                        <li>• Generate insights from retrospective data for continuous improvement</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Types of AI Agents */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Types of AI Agents in Project Management
              </h2>
              
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-start mb-4">
                    <div className="bg-blue-100 rounded-lg p-3 mr-4 flex-shrink-0">
                      <Zap className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Reactive Agents</h3>
                      <p className="text-gray-600 mb-3"><strong>Behavior:</strong> Respond to current input with no memory of previous interactions</p>
                      <div className="bg-blue-50 rounded-lg p-3">
                        <p className="text-sm text-blue-800"><strong>Example:</strong> A Slack bot that answers "What's the sprint status?" by querying project management tools instantly</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-start mb-4">
                    <div className="bg-green-100 rounded-lg p-3 mr-4 flex-shrink-0">
                      <Brain className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Context-Aware (Stateful) Agents</h3>
                      <p className="text-gray-600 mb-3"><strong>Behavior:</strong> Retain short-term memory or session context to guide conversation</p>
                      <div className="bg-green-50 rounded-lg p-3">
                        <p className="text-sm text-green-800"><strong>Example:</strong> User asks about sprint velocity, then follows up with "What about blockers?" and the agent understands the context</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-start mb-4">
                    <div className="bg-purple-100 rounded-lg p-3 mr-4 flex-shrink-0">
                      <Target className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Goal-Oriented Agents</h3>
                      <p className="text-gray-600 mb-3"><strong>Behavior:</strong> Help users achieve defined outcomes through step-by-step tasks</p>
                      <div className="bg-purple-50 rounded-lg p-3">
                        <p className="text-sm text-purple-800"><strong>Example:</strong> Propose a sprint backlog based on past velocity and ongoing issues</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-start mb-4">
                    <div className="bg-orange-100 rounded-lg p-3 mr-4 flex-shrink-0">
                      <Settings className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Tool-Using (Action-Oriented) Agents</h3>
                      <p className="text-gray-600 mb-3"><strong>Behavior:</strong> Perform actions like calling APIs or updating databases</p>
                      <div className="bg-orange-50 rounded-lg p-3">
                        <p className="text-sm text-orange-800"><strong>Example:</strong> Create project stories, comment on code reviews, update documentation pages</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-start mb-4">
                    <div className="bg-indigo-100 rounded-lg p-3 mr-4 flex-shrink-0">
                      <Network className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Multi-Agent Systems</h3>
                      <p className="text-gray-600 mb-3"><strong>Behavior:</strong> A group of specialized agents collaborating toward a shared objective</p>
                      <div className="bg-indigo-50 rounded-lg p-3">
                        <p className="text-sm text-indigo-800"><strong>Example:</strong> One agent handles commits, another manages reporting, another handles planning, coordinated by central logic</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-6">
                  <div className="flex items-start mb-4">
                    <div className="bg-red-100 rounded-lg p-3 mr-4 flex-shrink-0">
                      <TrendingUp className="h-6 w-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Learning Agents</h3>
                      <p className="text-gray-600 mb-3"><strong>Behavior:</strong> Adapt over time based on data, outcomes, or feedback</p>
                      <div className="bg-red-50 rounded-lg p-3">
                        <p className="text-sm text-red-800"><strong>Example:</strong> Improve sprint forecasting or risk alerts based on previous sprints</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary Table */}
              <div className="mt-8 bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <div className="bg-gray-50 p-4">
                  <h4 className="text-lg font-semibold text-gray-900">Agent Types Summary</h4>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Type</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">Memory</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">Takes Action</th>
                        <th className="px-4 py-3 text-center text-sm font-semibold text-gray-900">Works with Others</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Use in PM</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Reactive</td>
                        <td className="px-4 py-3 text-center text-red-500">❌</td>
                        <td className="px-4 py-3 text-center text-green-500">✅</td>
                        <td className="px-4 py-3 text-center text-red-500">❌</td>
                        <td className="px-4 py-3 text-sm text-gray-600">Instant responses</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Context-Aware</td>
                        <td className="px-4 py-3 text-center text-green-500">✅</td>
                        <td className="px-4 py-3 text-center text-green-500">✅</td>
                        <td className="px-4 py-3 text-center text-red-500">❌</td>
                        <td className="px-4 py-3 text-sm text-gray-600">Multi-turn understanding</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Goal-Oriented</td>
                        <td className="px-4 py-3 text-center text-green-500">✅</td>
                        <td className="px-4 py-3 text-center text-green-500">✅</td>
                        <td className="px-4 py-3 text-center text-red-500">❌</td>
                        <td className="px-4 py-3 text-sm text-gray-600">Sprint planning, reporting</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Tool-Using</td>
                        <td className="px-4 py-3 text-center text-green-500">✅</td>
                        <td className="px-4 py-3 text-center text-green-500">✅</td>
                        <td className="px-4 py-3 text-center text-red-500">❌</td>
                        <td className="px-4 py-3 text-sm text-gray-600">Creates project tickets, etc.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Multi-Agent Systems</td>
                        <td className="px-4 py-3 text-center text-green-500">✅</td>
                        <td className="px-4 py-3 text-center text-green-500">✅</td>
                        <td className="px-4 py-3 text-center text-green-500">✅</td>
                        <td className="px-4 py-3 text-sm text-gray-600">End-to-end project automation</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-sm text-gray-900">Learning Agents</td>
                        <td className="px-4 py-3 text-center text-green-500">✅</td>
                        <td className="px-4 py-3 text-center text-green-500">✅</td>
                        <td className="px-4 py-3 text-center text-yellow-500">Maybe</td>
                        <td className="px-4 py-3 text-sm text-gray-600">Forecasting, process tuning</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* AI Agent Capabilities */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                AI Agent Capabilities
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {aiAgentCapabilities.map((capability, index) => (
                  <div key={index} className="bg-white rounded-xl border border-gray-200 p-8 hover:shadow-lg transition-shadow flex flex-col h-full">
                    <div className="flex items-start mb-6 flex-grow">
                      <div className="bg-accent-100 rounded-lg p-3 mr-4 flex-shrink-0">
                        {capability.icon}
                      </div>
                      <div className="flex-grow flex flex-col">
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">{capability.title}</h3>
                        <div className="space-y-3 mb-6 flex-grow">
                          {capability.description.map((item, idx) => (
                            <div key={idx} className="flex items-start text-gray-700">
                              <CheckCircle className="h-4 w-4 text-accent-600 mr-3 flex-shrink-0 mt-0.5" />
                              <span className="leading-relaxed">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="bg-accent-50 rounded-lg p-4 border border-accent-200 mt-auto">
                      <p className="text-sm font-medium text-accent-800">
                        <strong>Impact:</strong> {capability.impact}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Workflow Comparison */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Key Differences in Workflow
              </h2>
              
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200">
                  <div className="p-4 font-semibold text-gray-900">Traditional PM</div>
                  <div className="p-4 font-semibold text-gray-900 border-l border-gray-200">AI-Augmented PM</div>
                  <div className="p-4 font-semibold text-gray-900 border-l border-gray-200">Key Benefit</div>
                </div>
                {workflowComparison.map((comparison, index) => (
                  <div key={index} className="grid grid-cols-3 border-b border-gray-100 last:border-b-0">
                    <div className="p-4 text-gray-700">{comparison.traditional}</div>
                    <div className="p-4 text-primary-600 font-medium border-l border-gray-100">{comparison.aiAugmented}</div>
                    <div className="p-4 text-gray-600 text-sm border-l border-gray-100">{comparison.description}</div>
                  </div>
                ))}
              </div>

              {/* Example Section */}
              <div className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Real-World Examples</h3>
                
                {/* Example 1 */}
                <div className="bg-white rounded-xl p-6 border border-blue-200 mb-6">
                  <div className="mb-4">
                    <span className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      User Input in Teams/Slack
                    </span>
                    <p className="text-gray-800 italic">"What's the status of Sprint 26?"</p>
                  </div>
                  <div>
                    <span className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
                      <Bot className="h-4 w-4 mr-2" />
                      AI Assistant Response
                    </span>
                    <p className="text-gray-800">
                      "Sprint 26 is 68% complete. 5 stories are in progress, 3 are at risk due to pending reviews, 
                      and 12 have been completed. Estimated completion rate is 88% based on current velocity. 
                      Would you like to view the burndown chart or risks in detail?"
                    </p>
                  </div>
                </div>

                {/* Example 2 */}
                <div className="bg-white rounded-xl p-6 border border-blue-200">
                  <div className="mb-4">
                    <span className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      User Input in Teams/Slack
                    </span>
                    <p className="text-gray-800 italic">"Summarize what happened in last week - features completed, ongoing and not started, risks"</p>
                  </div>
                  <div>
                    <span className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
                      <Bot className="h-4 w-4 mr-2" />
                      AI Assistant Response
                    </span>
                    <div className="text-gray-800 space-y-3">
                      <p><strong>📋 Week of June 14-20 Summary:</strong></p>
                      
                      <div className="bg-green-50 rounded-lg p-3">
                        <p><strong>✅ Features Completed (4):</strong></p>
                        <ul className="text-sm mt-1 ml-4">
                          <li>• User authentication API (PROJ-156)</li>
                          <li>• Dashboard performance optimization (PROJ-142)</li>
                          <li>• Mobile responsive header (PROJ-189)</li>
                          <li>• Payment gateway integration testing (PROJ-134)</li>
                        </ul>
                      </div>

                      <div className="bg-yellow-50 rounded-lg p-3">
                        <p><strong>🔄 Ongoing (3):</strong></p>
                        <ul className="text-sm mt-1 ml-4">
                          <li>• Real-time notifications system (PROJ-167) - 75% complete</li>
                          <li>• Data export functionality (PROJ-178) - pending QA review</li>
                          <li>• Admin panel redesign (PROJ-145) - UI components in progress</li>
                        </ul>
                      </div>

                      <div className="bg-gray-50 rounded-lg p-3">
                        <p><strong>⏳ Not Started (2):</strong></p>
                        <ul className="text-sm mt-1 ml-4">
                          <li>• Email template system (PROJ-201) - waiting for design approval</li>
                          <li>• Analytics dashboard v2 (PROJ-156) - blocked by API dependencies</li>
                        </ul>
                      </div>

                      <div className="bg-red-50 rounded-lg p-3">
                        <p><strong>⚠️ Risks (2):</strong></p>
                        <ul className="text-sm mt-1 ml-4">
                          <li>• PROJ-178 may miss sprint deadline due to external API delays</li>
                          <li>• PROJ-201 design dependency could impact next sprint planning</li>
                        </ul>
                      </div>

                      <p className="text-sm text-gray-600 italic">
                        Team velocity: 32 story points completed (above 28-point average). 
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Benefits of AI-Augmented PM
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div className="text-center bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-6">
                  <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Timer className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Shorter Meetings</h3>
                  <p className="text-gray-600 text-sm">AI-generated summaries eliminate lengthy status discussions</p>
                </div>
                <div className="text-center bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-6">
                  <div className="bg-accent-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-8 w-8 text-accent-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Faster Execution</h3>
                  <p className="text-gray-600 text-sm">Automated workflows accelerate delivery timelines</p>
                </div>
                <div className="text-center bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-6">
                  <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="h-8 w-8 text-orange-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Proactive Risk Mitigation</h3>
                  <p className="text-gray-600 text-sm">Early detection prevents issues from escalating</p>
                </div>
                <div className="text-center bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-6">
                  <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Auto-Generated Updates</h3>
                  <p className="text-gray-600 text-sm">Real-time reports without manual data compilation</p>
                </div>
                <div className="text-center bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-6">
                  <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Strategic Focus</h3>
                  <p className="text-gray-600 text-sm">Frees PMs for strategy, coaching, and delivery leadership</p>
                </div>
              </div>
            </div>

            {/* Challenges and Considerations */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Challenges and Considerations
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-amber-50 rounded-xl border border-amber-200 p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Ensuring Data Accuracy and Source Integration</h3>
                  <p className="text-gray-700 mb-4">AI agents require reliable data connections across multiple systems to provide accurate insights and recommendations.</p>
                  <div className="bg-white rounded-lg p-4 border border-amber-200">
                    <h4 className="font-semibold text-amber-800 mb-2">Mitigation Strategy:</h4>
                    <p className="text-amber-700 text-sm">Implement robust API integrations, data validation checks, and regular system health monitoring.</p>
                  </div>
                </div>
                <div className="bg-amber-50 rounded-xl border border-amber-200 p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Keeping Human-in-the-Loop for Decisions</h3>
                  <p className="text-gray-700 mb-4">Critical project decisions still require human judgment, especially for strategic pivots and stakeholder management.</p>
                  <div className="bg-white rounded-lg p-4 border border-amber-200">
                    <h4 className="font-semibold text-amber-800 mb-2">Mitigation Strategy:</h4>
                    <p className="text-amber-700 text-sm">Design AI systems to recommend rather than decide, with clear escalation paths for human oversight.</p>
                  </div>
                </div>
                <div className="bg-amber-50 rounded-xl border border-amber-200 p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Managing Adoption Across Teams</h3>
                  <p className="text-gray-700 mb-4">Teams may resist AI integration due to change management challenges or skepticism about AI capabilities.</p>
                  <div className="bg-white rounded-lg p-4 border border-amber-200">
                    <h4 className="font-semibold text-amber-800 mb-2">Mitigation Strategy:</h4>
                    <p className="text-amber-700 text-sm">Start with pilot programs, provide comprehensive training, and demonstrate clear value through incremental adoption.</p>
                  </div>
                </div>
                <div className="bg-amber-50 rounded-xl border border-amber-200 p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Balancing Transparency with Control</h3>
                  <p className="text-gray-700 mb-4">Organizations need to balance automated insights with appropriate governance and oversight mechanisms.</p>
                  <div className="bg-white rounded-lg p-4 border border-amber-200">
                    <h4 className="font-semibold text-amber-800 mb-2">Mitigation Strategy:</h4>
                    <p className="text-amber-700 text-sm">Establish clear AI governance policies, audit trails, and configurable transparency levels for different stakeholders.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Conclusion */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Conclusion: The Future is Already Here
              </h2>
              
              <div className="bg-gradient-to-br from-primary-700 to-accent-600 rounded-2xl p-8 text-white">
                <p className="text-xl leading-relaxed mb-6">
                  <strong>AI agents won't replace project managers — but they are reshaping the role.</strong> 
                  Instead of being buried in operations, PMs are stepping into more strategic, facilitative, and decision-driven roles. 
                  With the help of intelligent assistants, delivery becomes faster, clearer, and more sustainable.
                </p>
                
                <p className="text-lg leading-relaxed mb-6">
                  The transformation is happening across organizations of all sizes. Teams that embrace AI-augmented project management early 
                  are discovering they can focus on what truly matters: strategic thinking, team coaching, stakeholder alignment, and driving innovation.
                </p>
                
                <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                  <p className="text-xl font-semibold mb-4 text-center">This isn't the future of project management. It's already here.</p>
                  <div className="text-center">
                    <p className="text-lg mb-4">Ready to evolve from operational coordinator to strategic delivery leader?</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Transform Your Project Management?
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Join the growing number of teams using AI agents to revolutionize their delivery processes. 
                Our experts can help you design and implement the perfect AI-augmented PM strategy for your organization.
              </p>
              <button
                onClick={handleScheduleConsultation}
                className="btn btn-primary rounded-md px-8 py-3 text-lg font-semibold"
              >
                Schedule AI Strategy Consultation
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Next Article */}
      <section className="bg-gray-50 py-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="text-center md:text-left mb-6 md:mb-0">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Continue Reading</h3>
                <p className="text-gray-600">Explore more insights on AI and project management</p>
              </div>
              <div className="flex gap-4">
                <a 
                  href="/blog/future-of-sdlc"
                  className="btn btn-outline border-gray-300 text-gray-700 hover:bg-gray-100 rounded-md"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous Article
                </a>
                <a 
                  href="/blog/all-articles"
                  className="btn btn-primary rounded-md"
                >
                  All Articles
                  <ArrowRight className="h-4 w-4 ml-2" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <GetStartedModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default AiAgentsProjectManagement;
