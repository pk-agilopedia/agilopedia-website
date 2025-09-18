import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle, Clock, Users, DollarSign, Target, GitBranch, Map, Compass } from 'lucide-react';
import GetStartedModal from '../../components/ui/GetStartedModal';

const AgileTransformationBlueprint: React.FC = () => {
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

  const transformationData = [
    {
      phase: "1. Current-State Analysis",
      activities: [
        "Organizational maturity assessment",
        "Identify waterfall bottlenecks & pain points",
        "Stakeholder readiness evaluation"
      ],
      outputs: "Transformation readiness report, gap analysis, stakeholder map",
      duration: "2 weeks"
    },
    {
      phase: "2. Future-State Design",
      activities: [
        "Define target Agile operating model",
        "Design new team structures & roles",
        "Create transformation roadmap"
      ],
      outputs: "Agile blueprint document, organizational design, change roadmap",
      duration: "2 weeks"
    },
    {
      phase: "3. Pilot Project Selection",
      activities: [
        "Identify ideal transformation pilot projects",
        "Assess pilot team readiness",
        "Design pilot success metrics"
      ],
      outputs: "Pilot project plan, team selection criteria, success KPIs",
      duration: "1 week"
    },
    {
      phase: "4. Pilot Implementation",
      activities: [
        "Launch Agile practices with pilot teams",
        "Provide hands-on coaching & support",
        "Monitor progress & adjust approach"
      ],
      outputs: "Working Agile teams, lessons learned, refined processes",
      duration: "6-8 weeks"
    },
    {
      phase: "5. Scale Strategy & Handover",
      activities: [
        "Develop scaling playbook",
        "Train internal change champions",
        "Create continuous improvement framework"
      ],
      outputs: "Scaling guide, trained champions, improvement backlog",
      duration: "2 weeks"
    }
  ];

  const engagementData = [
    {
      item: "Total Duration",
      range: "13–17 weeks",
      notes: "Timeline varies based on organization size and complexity"
    },
    {
      item: "Core Team Size",
      range: "2-3 Agilopedia experts",
      notes: "— 1 Transformation Lead\n— 1 Agile Coach\n— (Optional) Change Management Specialist"
    },
    {
      item: "Client Participants",
      range: "Executive Sponsor, Delivery Heads, Project Managers, Scrum Masters, Product Owners, Development Team",
      notes: "Change requires leadership commitment and team engagement"
    },
    {
      item: "Projects",
      range: "All",
      notes: "Transformation approach adaptable to all project portfolios"
    },
    {
      item: "Approx. Investment",
      range: "Starting from USD 40k",
      notes: "Investment scales with organizational scope and complexity.\nPlans customized based on project type and category."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="bg-gradient-to-br from-accent-700 via-accent-600 to-primary-600 text-white py-20 pt-32"
      >
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <GitBranch className="h-5 w-5 mr-2 text-secondary-400" />
              <span className="text-secondary-400 font-medium">Organizational Transformation</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Agile Transformation Blueprint
            </h1>
            <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Turn waterfall or unstructured projects into Agile-led success with a guided transformation 
              strategy, pilot implementation, and comprehensive scaling plan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#program-details" 
                className="btn btn-primary bg-secondary-600 hover:bg-secondary-700 rounded-full px-8 py-3 text-lg"
              >
                Explore Blueprint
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

      {/* Why This Blueprint Section */}
      <section id="program-details" className="section bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-12">Why This Blueprint?</h2>
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Many organizations struggle with lengthy release cycles, unclear priorities, and siloed teams using traditional waterfall approaches. 
                Our Agile Transformation Blueprint provides a structured path to adopt Agile practices organization-wide, with proven methodologies 
                that minimize disruption while maximizing the speed of change and business value delivery.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-accent-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Map className="h-8 w-8 text-accent-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Strategic Roadmap</h3>
                  <p className="text-gray-600">Clear path from current state to Agile excellence</p>
                </div>
                <div className="text-center">
                  <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Compass className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Guided Implementation</h3>
                  <p className="text-gray-600">Hands-on support through pilot projects and scaling</p>
                </div>
                <div className="text-center">
                  <div className="bg-secondary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Target className="h-8 w-8 text-secondary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Sustainable Change</h3>
                  <p className="text-gray-600">Long-term transformation with internal capability building</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transformation Roadmap Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title text-center mb-12">Transformation Roadmap</h2>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-accent-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Phase</th>
                      <th className="px-6 py-4 text-left font-semibold">Key Activities</th>
                      <th className="px-6 py-4 text-left font-semibold">Deliverables</th>
                      <th className="px-6 py-4 text-left font-semibold">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transformationData.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-6 py-4 font-medium text-accent-700 border-b border-gray-200">
                          {row.phase}
                        </td>
                        <td className="px-6 py-4 border-b border-gray-200">
                          <ul className="space-y-1">
                            {row.activities.map((activity, actIndex) => (
                              <li key={actIndex} className="flex items-start">
                                <span className="text-accent-500 mr-2">•</span>
                                <span className="text-gray-700">{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                        <td className="px-6 py-4 text-gray-700 border-b border-gray-200">
                          {row.outputs}
                        </td>
                        <td className="px-6 py-4 font-medium text-secondary-600 border-b border-gray-200">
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

      {/* Transformation Benefits Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-12">Transformation Outcomes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-secondary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Faster Time-to-Market</h3>
                <p className="text-gray-600">Reduce release cycles from months to weeks with iterative delivery</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-secondary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Improved Quality & Innovation</h3>
                <p className="text-gray-600">Better products through continuous feedback and adaptation</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-secondary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Enhanced Team Collaboration</h3>
                <p className="text-gray-600">Break down silos and improve cross-functional teamwork</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-secondary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Organizational Agility</h3>
                <p className="text-gray-600">Respond quickly to market changes and customer needs</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-secondary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Increased Employee Engagement</h3>
                <p className="text-gray-600">Empower teams with autonomy and clear purpose</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-secondary-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Sustainable Practices</h3>
                <p className="text-gray-600">Build internal capability for continuous improvement</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Details Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="section-title text-center mb-12">Engagement Overview</h2>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-primary-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Item</th>
                      <th className="px-6 py-4 text-left font-semibold">Typical Range</th>
                      <th className="px-6 py-4 text-left font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {engagementData.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-6 py-4 font-medium text-primary-700 border-b border-gray-200">
                          <div className="flex items-center">
                            {index === 0 && <Clock className="h-5 w-5 mr-2 text-primary-600" />}
                            {index === 1 && <Users className="h-5 w-5 mr-2 text-primary-600" />}
                            {index === 2 && <Target className="h-5 w-5 mr-2 text-primary-600" />}
                            {index === 3 && <DollarSign className="h-5 w-5 mr-2 text-primary-600" />}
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
              <div className="bg-gradient-to-r from-accent-600 to-primary-600 px-6 py-4">
                <p className="text-white text-sm">
                  ROI typically realized within 6-12 months of pilot completion
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section bg-gradient-to-r from-accent-700 to-primary-700 text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Organization?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Start your Agile transformation journey with a proven blueprint and expert guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="btn btn-primary bg-secondary-600 hover:bg-secondary-700 rounded-full px-8 py-3 text-lg"
              >
                Begin Transformation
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
        serviceName="Agile Transformation Blueprint"
      />
    </div>
  );
};

export default AgileTransformationBlueprint; 