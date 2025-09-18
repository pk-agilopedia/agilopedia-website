import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle, Clock, Users, DollarSign, Calendar, Target, Zap, TrendingUp } from 'lucide-react';
import GetStartedModal from '../../components/ui/GetStartedModal';
import { trackServiceView, trackButtonClick } from '../../utils/analytics';

const DeliveryExcellenceProgram: React.FC = () => {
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

  useEffect(() => {
    window.scrollTo(0, 0);
    // Track service page view
    trackServiceView('Delivery Excellence Program');
  }, []);

  const roadmapData = [
    {
      phase: "1. Discovery & Readiness Check",
      activities: [
        "Stakeholder interviews",
        "Current-state maturity scan (Agile & ML Ops)",
        "Cost-of-delay + ROI baseline"
      ],
      outputs: "Readiness scorecard, priority backlog, high-level budget",
      duration: "1 week"
    },
    {
      phase: "2. Framework Design",
      activities: [
        "Select Agile framework (Scrum / Kanban / Dual-track) tuned for GenAI loops",
        "Define Definition-of-Done for models, prompts & evaluations",
        "Set governance for cost monitoring"
      ],
      outputs: "Tailored delivery handbook, working agreements, cost-tracking sheet",
      duration: "1 week"
    },
    {
      phase: "3. Pilot Sprint(s)",
      activities: [
        "Spin up project board & templates",
        "Run 2-3 sprints on a real use-case",
        "Embed model-eval metrics & guardrails"
      ],
      outputs: "Working model MVP, sprint review deck, lessons-learned log",
      duration: "3-4 weeks"
    },
    {
      phase: "4. Capability Uplift & Coaching",
      activities: [
        "1-on-1 PM coaching",
        "Live backlog refinement clinics",
        "Cost optimisation playbook"
      ],
      outputs: "PM skill-assessment delta, updated roadmap, metric dashboard",
      duration: "4 weeks"
    },
    {
      phase: "5. Scale & Handover",
      activities: [
        "Transition playbook to internal leads",
        "Final maturity re-assessment",
        "Continuous-improvement backlog"
      ],
      outputs: "Self-service toolkit, executive report, next-90-day action plan",
      duration: "1 week"
    }
  ];

  const engagementData = [
    {
      item: "Total Duration",
      range: "10–12 weeks",
      notes: "Compressed 6-week option available for smaller scopes"
    },
    {
      item: "Core Team Size",
      range: "2–3 Agilopedia consultants",
      notes: "— 1 GenAI Delivery Coach\n— 1 Technical PM / Scrum-Master\n— (Optional) GenAI SME on call"
    },
    {
      item: "Client Participants",
      range: "Delivery Heads, Project Managers, Scrum Masters, Product Owners, Development Team", 
      notes: "We coach your PMs; you retain full ownership"
    },
    {
      item: "Projects",
      range: "All",
      notes: "Excellence program covers all projects with special focus on GenAI / LLM project categories"
    },
    {
      item: "Approx. Investment",
      range: "Starting from USD 25k",
      notes: "Fixed-fee per phase or all-inclusive package.\nPlans customized based on project type and category."
    }
  ];

  const handleGetStartedClick = (location: string) => {
    trackButtonClick('get_started', `delivery_excellence_${location}`);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-600 text-white py-20 pt-32"
      >
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Zap className="h-5 w-5 mr-2 text-accent-400" />
              <span className="text-accent-400 font-medium">GenAI & LLM Projects</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Delivery Excellence Program
            </h1>
            <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              A service page blueprint for Agilopedia.com - Expert guidance for managing the unique 
              challenges of GenAI and LLM projects with structured Agile practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#program-details" 
                className="btn btn-primary bg-accent-600 hover:bg-accent-700 rounded-full px-8 py-3 text-lg"
              >
                Explore Program
              </a>
              <button 
                onClick={() => handleGetStartedClick('hero')}
                className="btn btn-accent rounded-full text-lg px-8 py-3"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why This Program Section */}
      <section id="program-details" className="section bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-12">Why This Program?</h2>
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Generative-AI projects move fast, iterate often, and carry unique risks (model drift, token costs, data privacy). 
                Traditional PM playbooks miss these nuances. Our Delivery Excellence Program equips project managers to steer 
                GenAI/LLM work with the same confidence they apply to web or mobile builds—only faster, leaner, and fully cost-controlled.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Fast Iteration</h3>
                  <p className="text-gray-600">Rapid development cycles with quick feedback loops</p>
                </div>
                <div className="text-center">
                  <div className="bg-secondary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Target className="h-8 w-8 text-secondary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Risk Management</h3>
                  <p className="text-gray-600">Handle model drift, token costs, and data privacy</p>
                </div>
                <div className="text-center">
                  <div className="bg-accent-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="h-8 w-8 text-accent-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Cost Control</h3>
                  <p className="text-gray-600">Fully controlled and optimized project costs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Roadmap Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title text-center mb-12">Program Roadmap (Major Milestones)</h2>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-primary-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Phase</th>
                      <th className="px-6 py-4 text-left font-semibold">Key Activities</th>
                      <th className="px-6 py-4 text-left font-semibold">Typical Outputs</th>
                      <th className="px-6 py-4 text-left font-semibold">Duration*</th>
                    </tr>
                  </thead>
                  <tbody>
                    {roadmapData.map((row, index) => (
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
              <div className="bg-gray-100 px-6 py-3">
                <p className="text-sm text-gray-600">
                  <strong>*</strong>Actual timelines flex with project size and model complexity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Snapshot Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="section-title text-center mb-12">Engagement Snapshot</h2>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-secondary-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Item</th>
                      <th className="px-6 py-4 text-left font-semibold">Typical Range</th>
                      <th className="px-6 py-4 text-left font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {engagementData.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-6 py-4 font-medium text-secondary-700 border-b border-gray-200">
                          <div className="flex items-center">
                            {index === 0 && <Clock className="h-5 w-5 mr-2 text-secondary-600" />}
                            {index === 1 && <Users className="h-5 w-5 mr-2 text-secondary-600" />}
                            {index === 2 && <Target className="h-5 w-5 mr-2 text-secondary-600" />}
                            {index === 3 && <DollarSign className="h-5 w-5 mr-2 text-secondary-600" />}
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
              <div className="bg-gradient-to-r from-secondary-600 to-primary-600 px-6 py-4">
                <p className="text-white text-sm">
                  Scales up for multi-workstream programs
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section bg-gradient-to-r from-primary-700 to-secondary-700 text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your GenAI Projects?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Join the growing number of organizations successfully delivering GenAI projects with our proven methodology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => handleGetStartedClick('call_to_action')}
                className="btn btn-accent rounded-full text-lg px-8 py-3"
              >
                Start Your Program
              </button>
              <a 
                href="/services" 
                className="btn btn-secondary bg-transparent border-white text-white hover:bg-white/10 rounded-full text-lg px-8 py-3"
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
        serviceName="Delivery Excellence Program"
      />
    </div>
  );
};

export default DeliveryExcellenceProgram; 