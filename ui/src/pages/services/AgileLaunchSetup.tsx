import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle, Clock, Users, DollarSign, Target, Rocket, Settings, Zap } from 'lucide-react';
import GetStartedModal from '../../components/ui/GetStartedModal';

const AgileLaunchSetup: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const setupData = [
    {
      phase: "1. Requirements & Context Analysis",
      activities: [
        "Project scope and timeline assessment",
        "Team composition & skill evaluation",
        "Technology stack & constraints review"
      ],
      outputs: "Project profile, team readiness assessment, technical requirements",
      duration: "2-3 days"
    },
    {
      phase: "2. Agile Framework Selection",
      activities: [
        "Choose optimal framework (Scrum, Kanban, or hybrid)",
        "Define sprint duration & team ceremonies",
        "Establish roles & responsibilities"
      ],
      outputs: "Framework recommendation, ceremony schedule, role definitions",
      duration: "1-2 days"
    },
    {
      phase: "3. Board & Backlog Setup",
      activities: [
        "Configure project management tool",
        "Create user story templates & workflow",
        "Build initial product backlog"
      ],
      outputs: "Configured project board, backlog with prioritized stories",
      duration: "2-3 days"
    },
    {
      phase: "4. Templates & Documentation",
      activities: [
        "Create sprint planning templates",
        "Design retrospective & review formats",
        "Develop reporting dashboards"
      ],
      outputs: "Complete template library, reporting templates, process guides",
      duration: "1-2 days"
    },
    {
      phase: "5. Team Handover & Training",
      activities: [
        "Conduct team orientation session",
        "Demonstrate tools & processes",
        "Plan first sprint with team"
      ],
      outputs: "Trained team, first sprint plan, ongoing support plan",
      duration: "1 day"
    }
  ];

  const engagementData = [
    {
      item: "Total Duration",
      range: "1–2 weeks",
      notes: "Fast-track option available in 3-5 days for urgent projects"
    },
    {
      item: "Core Team Size",
      range: "1-2 Agilopedia specialists",
      notes: "— 1 Agile Setup Expert\n— (Optional) Technical PM for complex projects"
    },
    {
      item: "Client Participants",
      range: "Project Managers, Scrum Masters and their teams",
      notes: "Minimal time commitment required from team"
    },
    {
      item: "Projects",
      range: "All",
      notes: "Setup applicable to all project types and categories"
    },
    {
      item: "Approx. Investment",
      range: "Starting from USD 5k",
      notes: "Cost depends on project complexity and tool integrations.\nPlans customized based on project type and category."
    }
  ];

  const toolsSupported = [
    "JIRA", "Azure DevOps", "Trello", "Asana", "Monday.com", "ClickUp",
    "Zoho", "Notion"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="bg-gradient-to-br from-primary-700 via-accent-600 to-secondary-600 text-white py-20 pt-32"
      >
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Rocket className="h-5 w-5 mr-2 text-primary-200" />
              <span className="text-primary-200 font-medium">Quick Project Launch</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Agile Launch Setup
            </h1>
            <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Get a complete Agile setup for any project - board configuration, backlog creation, 
              templates, and team handover for quick launch and immediate productivity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#program-details" 
                className="btn btn-primary bg-primary-800 hover:bg-primary-900 rounded-full px-8 py-3 text-lg"
              >
                Explore Setup
              </a>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="btn btn-secondary bg-transparent border-white text-white hover:bg-white/10 rounded-full px-8 py-3 text-lg"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Setup Section */}
      <section id="program-details" className="section bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-12">Why Choose Agile Launch Setup?</h2>
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Starting a new project can be overwhelming, especially when trying to implement Agile practices correctly from day one. 
                Our Agile Launch Setup service eliminates the guesswork and gets your team productive immediately with a fully configured 
                project environment, clear processes, and proven templates tailored to your specific needs.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Rapid Setup</h3>
                  <p className="text-gray-600">Get up and running with Agile practices in days, not weeks</p>
                </div>
                <div className="text-center">
                  <div className="bg-accent-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Settings className="h-8 w-8 text-accent-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Complete Configuration</h3>
                  <p className="text-gray-600">Fully configured tools, boards, and workflows ready to use</p>
                </div>
                <div className="text-center">
                  <div className="bg-secondary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Target className="h-8 w-8 text-secondary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Zero Learning Curve</h3>
                  <p className="text-gray-600">Teams can start delivering value from sprint one</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Setup Process Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title text-center mb-12">Setup Process</h2>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-primary-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Phase</th>
                      <th className="px-6 py-4 text-left font-semibold">Key Activities</th>
                      <th className="px-6 py-4 text-left font-semibold">Deliverables</th>
                      <th className="px-6 py-4 text-left font-semibold">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {setupData.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-6 py-4 font-medium text-primary-700 border-b border-gray-200">
                          {row.phase}
                        </td>
                        <td className="px-6 py-4 border-b border-gray-200">
                          <ul className="space-y-1">
                            {row.activities.map((activity, actIndex) => (
                              <li key={actIndex} className="flex items-start">
                                <span className="text-primary-500 mr-2">•</span>
                                <span className="text-gray-700">{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                        <td className="px-6 py-4 text-gray-700 border-b border-gray-200">
                          {row.outputs}
                        </td>
                        <td className="px-6 py-4 font-medium text-accent-600 border-b border-gray-200">
                          {row.duration}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-12">What You Get</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Configured Project Board</h3>
                <p className="text-gray-600">Fully set up with workflows, issue types, and custom fields for your project</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Prioritized Product Backlog</h3>
                <p className="text-gray-600">Ready-to-use backlog with well-defined user stories and acceptance criteria</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Template Library</h3>
                <p className="text-gray-600">Complete set of templates for planning, retrospectives, and reviews</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Reporting Dashboards</h3>
                <p className="text-gray-600">Custom dashboards for tracking progress, velocity, and team performance</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Process Documentation</h3>
                <p className="text-gray-600">Clear guides for ceremonies, roles, and team workflows</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-primary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Team Training Session</h3>
                <p className="text-gray-600">Hands-on orientation to get your team started confidently</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Tools Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="section-title mb-8">Supported Tools & Platforms</h2>
            <p className="text-lg text-gray-600 mb-12">
              We work with all major project management and collaboration tools to ensure seamless integration with your existing workflow.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {toolsSupported.map((tool, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4 text-center">
                  <span className="font-medium text-gray-700">{tool}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-8">
              Don't see your tool? We can adapt our setup to work with any project management platform.
            </p>
          </div>
        </div>
      </section>

      {/* Engagement Details Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="section-title text-center mb-12">Engagement Details</h2>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-accent-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Item</th>
                      <th className="px-6 py-4 text-left font-semibold">Typical Range</th>
                      <th className="px-6 py-4 text-left font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {engagementData.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-6 py-4 font-medium text-accent-700 border-b border-gray-200">
                          <div className="flex items-center">
                            {index === 0 && <Clock className="h-5 w-5 mr-2 text-accent-600" />}
                            {index === 1 && <Users className="h-5 w-5 mr-2 text-accent-600" />}
                            {index === 2 && <Target className="h-5 w-5 mr-2 text-accent-600" />}
                            {index === 3 && <DollarSign className="h-5 w-5 mr-2 text-accent-600" />}
                            {row.item}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-gray-700 border-b border-gray-200">
                          {row.range}
                        </td>
                        <td className="px-6 py-4 text-gray-600 border-b border-gray-200">
                          {row.notes.split('\n').map((line, lineIndex) => (
                            <div key={lineIndex}>{line}</div>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-gradient-to-r from-primary-600 to-accent-600 px-6 py-4">
                <p className="text-white text-sm">
                  Perfect for teams that need to start delivering value immediately
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section bg-gradient-to-r from-primary-700 to-accent-700 text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Launch Your Agile Project?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Get your team up and running with a complete Agile setup in just days.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="btn btn-primary bg-accent-600 hover:bg-accent-700 rounded-full px-8 py-3 text-lg"
              >
                Start Your Setup
              </button>
              <a 
                href="/services" 
                className="btn btn-secondary bg-transparent border-white text-white hover:bg-white/10 rounded-full px-8 py-3 text-lg"
              >
                View All Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Get Started Modal */}
      <GetStartedModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        serviceName="Agile Launch Setup"
      />
    </div>
  );
};

export default AgileLaunchSetup; 