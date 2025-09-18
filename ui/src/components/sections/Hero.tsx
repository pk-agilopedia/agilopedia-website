import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, PenTool as ClipboardList, Rocket , Users as People, Star } from 'lucide-react';
import GetStartedModal from '../ui/GetStartedModal';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const scrollPosition = window.scrollY;
      const heroElement = heroRef.current;
      const offset = scrollPosition * 0.4;
      
      heroElement.style.backgroundPositionY = `${offset}px`;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      ref={heroRef}
      className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-600 bg-cover bg-center pt-20"
    >
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="container relative z-10 py-20">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-white mb-6 leading-tight animate-fade-in">
            Transform Your <span className="text-accent-400">Gen AI Projects</span> with Agile Excellence
          </h1>
          <p className="text-gray-100 text-xl mb-8 animate-slide-up">
            Expert guidance for navigating the complexities of Gen AI development through proven 
            Agile methodologies and innovative project management solutions.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <a
              href="/services"
              className="btn btn-primary bg-accent-600 hover:bg-accent-700 rounded-full text-lg px-8 py-3"
            >
              Explore Services
            </a>
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn btn-secondary bg-transparent text-white border-white hover:bg-white/10 rounded-full text-lg px-8 py-3 flex items-center justify-center"
            >
              Get Started <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 transform transition-all duration-300 hover:translate-y-[-8px] hover:shadow-xl animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="bg-accent-600 rounded-full w-12 h-12 flex items-center justify-center mb-4">
              <Star className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">GenAI Delivery Excellence Program </h3>
            <p className="text-gray-200">
            Equip project managers to confidently lead GenAI and LLM projects with structured Agile practices. This program builds practical skills to manage model development, deployment, cost control, and iterative experimentation.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 transform transition-all duration-300 hover:translate-y-[-8px] hover:shadow-xl animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="bg-accent-600 rounded-full w-12 h-12 flex items-center justify-center mb-4">
              <People className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Agile PM Enablement</h3>
            <p className="text-gray-200">
            Empower project managers with customized Agile practices, templates, and one-on-one coaching to improve existing project execution.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 transform transition-all duration-300 hover:translate-y-[-8px] hover:shadow-xl animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <div className="bg-accent-600 rounded-full w-12 h-12 flex items-center justify-center mb-4">
              <ClipboardList className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Agile Transformation Blueprint</h3>
            <p className="text-gray-200">
            Turn waterfall or unstructured projects into Agile-led success with a guided transformation strategy and pilot support.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20 transform transition-all duration-300 hover:translate-y-[-8px] hover:shadow-xl animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <div className="bg-accent-600 rounded-full w-12 h-12 flex items-center justify-center mb-4">
              <Rocket className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Agile Launch Setup</h3>
            <p className="text-gray-200">
            Get a complete Agile setup for any project - board configuration, backlog creation, templates, and team handover for quick launch.
            </p>
          </div>
        </div>
      </div>

      {/* Get Started Modal */}
      <GetStartedModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        serviceName="our services"
      />
    </div>
  );
};

export default Hero;