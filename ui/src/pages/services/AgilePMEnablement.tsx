import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle, Clock, Users, DollarSign, Target, PenTool, Settings, BookOpen } from 'lucide-react';
import GetStartedModal from '../../components/ui/GetStartedModal';

const AgilePMEnablement: React.FC = () => {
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

  const programData = [
    {
      phase: "1. Current-State Assessment",
      activities: [
        "PM skills & confidence evaluation",
        "Project health review (scope, timeline, quality)",
        "Team dynamics assessment"
      ],
      outputs: "Skills gap analysis, quick-win recommendations",
      duration: "3-5 days"
    },
    {
      phase: "2. Custom Playbook Creation",
      activities: [
        "Design Agile templates (user stories, sprint planning)",
        "Customize dashboards & reporting formats",
        "Create team communication protocols"
      ],
      outputs: "Ready-to-use PM toolkit, process documentation",
      duration: "1 week"
    },
    {
      phase: "3. 1-on-1 PM Coaching",
      activities: [
        "Weekly coaching sessions with project managers",
        "Real-time guidance on backlog management",
        "Stakeholder communication training"
      ],
      outputs: "Enhanced PM confidence, improved project metrics",
      duration: "4-6 weeks"
    },
    {
      phase: "4. Team Integration Support",
      activities: [
        "Facilitate sprint ceremonies",
        "Coach team on new processes",
        "Address adoption challenges"
      ],
      outputs: "Smooth team transition, sustained practice adoption",
      duration: "2-3 weeks"
    }
  ];

  const engagementData = [
    {
      item: "Total Duration",
      range: "8–10 weeks",
      notes: "Flexible pacing based on project urgency"
    },
    {
      item: "Core Team Size",
      range: "1-2 Agilopedia coaches",
      notes: "— 1 Senior Agile Coach\n— (Optional) Specialist PM Trainer"
    },
    {
      item: "Client Participants",
      range: "Project Managers, Scrum Masters and their teams",
      notes: "Focus on high-impact projects first"
    },
    {
      item: "Projects",
      range: "All",
      notes: "PM enablement covers all project types and methodologies"
    },
    {
      item: "Approx. Investment",
      range: "Starting from USD 15k",
      notes: "Cost varies by number of PMs and team size.\nPlans customized based on project type and category."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="bg-gradient-to-br from-secondary-700 via-secondary-600 to-primary-600 text-white py-20 pt-32"
      >
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <PenTool className="h-5 w-5 mr-2 text-accent-400" />
              <span className="text-accent-400 font-medium">PM Skill Enhancement</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Agile PM Enablement
            </h1>
            <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Empower your project managers with customized Agile practices, templates, and one-on-one 
              coaching to improve existing project execution and team performance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#program-details" 
                className="btn btn-primary bg-accent-600 hover:bg-accent-700 rounded-full px-8 py-3 text-lg"
              >
                Explore Program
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

      {/* Why This Program Section */}
      <section id="program-details" className="section bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-12">Why This Program?</h2>
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Many project managers struggle with inconsistent processes, unclear priorities, and team coordination challenges. 
                Our Agile PM Enablement program provides practical, customized tools and coaching to transform how your PMs 
                lead projects—resulting in better delivery, happier teams, and measurable business outcomes.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-secondary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Settings className="h-8 w-8 text-secondary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Customized Tools</h3>
                  <p className="text-gray-600">Tailored templates and processes for your specific context</p>
                </div>
                <div className="text-center">
                  <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Personal Coaching</h3>
                  <p className="text-gray-600">One-on-one guidance to build PM confidence and skills</p>
                </div>
                <div className="text-center">
                  <div className="bg-accent-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                    <Target className="h-8 w-8 text-accent-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Immediate Impact</h3>
                  <p className="text-gray-600">See improvements in current projects within weeks</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Structure Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <h2 className="section-title text-center mb-12">Program Structure</h2>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-secondary-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Phase</th>
                      <th className="px-6 py-4 text-left font-semibold">Key Activities</th>
                      <th className="px-6 py-4 text-left font-semibold">Deliverables</th>
                      <th className="px-6 py-4 text-left font-semibold">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {programData.map((row, index) => (
                      <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-6 py-4 font-medium text-secondary-700 border-b border-gray-200">
                          {row.phase}
                        </td>
                        <td className="px-6 py-4 border-b border-gray-200">
                          <ul className="space-y-1">
                            {row.activities.map((activity, actIndex) => (
                              <li key={actIndex} className="flex items-start">
                                <span className="text-secondary-500 mr-2">•</span>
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

      {/* Benefits Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-title text-center mb-12">Expected Outcomes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-accent-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Improved Project Predictability</h3>
                <p className="text-gray-600">Better estimation, clearer milestones, and reduced scope creep</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-accent-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Enhanced Team Collaboration</h3>
                <p className="text-gray-600">Smoother communication and more effective sprint ceremonies</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-accent-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Confident Project Managers</h3>
                <p className="text-gray-600">PMs equipped with practical skills and proven frameworks</p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-md">
                <CheckCircle className="h-8 w-8 text-accent-600 mb-4" />
                <h3 className="text-xl font-semibold mb-3">Measurable Business Impact</h3>
                <p className="text-gray-600">Faster delivery cycles and improved quality metrics</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Details Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <h2 className="section-title text-center mb-12">Engagement Details</h2>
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
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="section bg-gradient-to-r from-secondary-700 to-primary-700 text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Empower Your Project Managers?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Transform your project execution with personalized coaching and proven Agile practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="btn btn-primary bg-accent-600 hover:bg-accent-700 rounded-full px-8 py-3 text-lg"
              >
                Start Your Enablement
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
        serviceName="Agile PM Enablement"
      />
    </div>
  );
};

export default AgilePMEnablement; 