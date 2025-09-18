import React, { useRef, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';

const Features: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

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

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
      if (imageRef.current) {
        observer.unobserve(imageRef.current);
      }
    };
  }, []);

  const features = [
    "Custom Agile framework development",
    "Gen AI project risk assessment",
    "SDLC optimization for AI-driven projects",
    "Agile team coaching and mentoring",
    "Project management tools integration",
    "Data-driven progress tracking",
    "Continuous improvement strategies",
    "Scalable delivery pipelines"
  ];

  return (
    <section className="section bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div 
            ref={imageRef}
            className="transition-all duration-700 opacity-0 translate-x-[-50px]"
          >
            <img 
              src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Team collaboration" 
              className="rounded-lg shadow-xl w-full"
            />
          </div>
          
          <div 
            ref={sectionRef}
            className="transition-all duration-700 opacity-0 translate-x-[50px]"
          >
            <h2 className="text-3xl font-semibold mb-6">Why Choose Agilopedia?</h2>
            <p className="text-gray-600 mb-8">
              Our unique approach combines deep Agile expertise with specialized knowledge of Gen AI 
              development challenges. We don't just implement methodologies—we transform how your teams 
              work to deliver exceptional results.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-secondary-600 mr-2 flex-shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8">
              <a 
                href="/services" 
                className="btn btn-primary bg-primary-600 hover:bg-primary-700 rounded-md shadow-md hover:shadow-lg transition-all"
              >
                Learn More About Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;