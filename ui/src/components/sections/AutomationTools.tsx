import React, { useRef, useEffect, useState } from 'react';
import { BarChart3, Zap, Bot, Rocket, CheckCircle, ArrowRight } from 'lucide-react';
import EarlyAccessModal from '../ui/EarlyAccessModal';

const AutomationTools: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isEarlyAccessModalOpen, setIsEarlyAccessModalOpen] = useState(false);
  const [selectedTool, setSelectedTool] = useState('');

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const tools = [
    {
      icon: <BarChart3 className="h-12 w-12" />,
      title: "AI Project Tracking Agent",
      subtitle: "Real-time insights without the chase",
      description: "Autonomous AI that connects to Git and project tools for instant project visibility.",
      features: [
        "Live progress tracking from code commits",
        "Automated weekly status reports", 
        "Risk & blocker identification",
        "Cross-tool integration (JIRA, Azure DevOps)"
      ],
      gradient: "from-primary-600 to-secondary-600"
    },
    {
      icon: <Rocket className="h-12 w-12" />,
      title: "AI Project Planner",
      subtitle: "From requirements to ready-to-go plans",
      description: "Smart tool that transforms requirements into complete, actionable project plans.",
      features: [
        "Instant project plans from requirements",
        "Ready-to-import backlogs & stories",
        "Smart estimates & dependencies",
        "Agile-ready structure (Scrum/Kanban)"
      ],
      gradient: "from-accent-600 to-primary-600"
    }
  ];

  const handleEarlyAccessClick = (toolName: string) => {
    setSelectedTool(toolName);
    setIsEarlyAccessModalOpen(true);
  };

  return (
    <section ref={sectionRef} id="automation-tools" className="section bg-gray-50">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-gradient-to-r from-accent-600 to-secondary-600 text-white rounded-full px-6 py-3 mb-6">
            <Bot className="h-5 w-5 mr-2" />
            <span className="font-semibold">AI-Powered Automation</span>
          </div>
          
          <h2 className="section-title mb-4">
            The Future of Project Management
            <span className="text-accent-600"> is Here</span>
          </h2>
          
          <div className="inline-flex items-center bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full px-4 py-2 mb-6 animate-pulse">
            <Zap className="h-4 w-4 mr-2" />
            <span className="font-bold text-sm uppercase tracking-wide">Coming Soon</span>
          </div>
          
          <p className="section-subtitle max-w-3xl mx-auto">
            AI agents that work in the background, transforming how you track, plan, and deliver projects—so your team can focus on what matters most.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {tools.map((tool, index) => (
            <div 
              key={index} 
              className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
              {/* Gradient Header */}
              <div className={`bg-gradient-to-r ${tool.gradient} p-8 text-white relative`}>
                <div className="absolute top-4 right-4 opacity-20">
                  {tool.icon}
                </div>
                <div className="relative z-10">
                  <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                    {React.cloneElement(tool.icon, { className: "h-8 w-8 text-white" })}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{tool.title}</h3>
                  <p className="text-white/90 font-medium">{tool.subtitle}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                  {tool.description}
                </p>

                <div className="space-y-3">
                  {tool.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-accent-600 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <button 
                    onClick={() => handleEarlyAccessClick(tool.title)}
                    className="group flex items-center text-accent-600 hover:text-accent-700 font-semibold transition-colors"
                  >
                    <span>Get Early Access</span>
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary-700 to-accent-700 rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Transform Your Project Management?
            </h3>
            <p className="text-lg text-gray-100 mb-6 max-w-2xl mx-auto">
              Be among the first to experience AI-powered project automation. Join our early access program.
            </p>
            <button 
              onClick={() => handleEarlyAccessClick('Both Tools')}
              className="btn btn-accent bg-white text-primary-700 hover:bg-gray-100 rounded-full px-8 py-3 text-lg font-semibold"
            >
              Join Early Access Waitlist
            </button>
          </div>
        </div>

        {/* Early Access Modal */}
        <EarlyAccessModal 
          isOpen={isEarlyAccessModalOpen} 
          onClose={() => setIsEarlyAccessModalOpen(false)} 
          toolName={selectedTool}
        />
      </div>
    </section>
  );
};

export default AutomationTools; 