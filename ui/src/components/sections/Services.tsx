import React, { useRef, useEffect } from 'react';
import { 
  Lightbulb, 
  BarChart2, 
  PenTool, 
  Users, 
  Code, 
  Zap 
} from 'lucide-react';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, delay }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('opacity-100', 'translate-y-0');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, [delay]);

  return (
    <div
      ref={cardRef}
      className="bg-white rounded-lg shadow-lg p-8 transition-all duration-500 opacity-0 translate-y-8 hover:shadow-xl hover:border-primary-500 border border-gray-100"
    >
      <div className="bg-primary-50 rounded-full w-14 h-14 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const Services: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            observer.unobserve(entry.target);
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

  const services = [
    {
      icon: <BarChart2 className="h-7 w-7 text-primary-600" />,
      title: "Agile Consulting",
      description: "Expert guidance to implement and optimize Agile methodologies tailored to your organization's unique needs and challenges.",
      delay: 100
    },
    {
      icon: <Zap className="h-7 w-7 text-primary-600" />,
      title: "Gen AI Project Management",
      description: "Specialized frameworks and strategies for managing the unique challenges of Gen AI projects from conception to deployment.",
      delay: 200
    },
    {
      icon: <Code className="h-7 w-7 text-primary-600" />,
      title: "SDLC Optimization",
      description: "Comprehensive assessment and enhancement of your software development lifecycle to improve efficiency, quality, and delivery speed.",
      delay: 300
    },
    {
      icon: <Users className="h-7 w-7 text-primary-600" />,
      title: "Team Training & Workshops",
      description: "Immersive training programs designed to upskill your teams in Agile practices, Gen AI development, and modern project management.",
      delay: 400
    },
    {
      icon: <PenTool className="h-7 w-7 text-primary-600" />,
      title: "Custom Methodology Design",
      description: "Development of bespoke methodologies that blend Agile principles with your organization's culture, goals, and technical environment.",
      delay: 500
    },
    {
      icon: <Lightbulb className="h-7 w-7 text-primary-600" />,
      title: "Innovation Consulting",
      description: "Strategic guidance to foster innovation within your teams while maintaining project discipline and delivery excellence.",
      delay: 600
    }
  ];

  return (
    <section id="services" className="section bg-gray-50">
      <div className="container">
        <div 
          ref={sectionRef}
          className="text-center mb-16 transition-all duration-500 opacity-0 translate-y-8"
        >
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            We provide specialized consulting and resources to help organizations master Agile methodologies
            and successfully navigate the complexities of Gen AI project development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              delay={service.delay}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;