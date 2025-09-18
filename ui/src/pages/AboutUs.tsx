import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle, Users, Target, Lightbulb, Award, Globe, ArrowRight, Star, Zap, TrendingUp, FileText, Settings, FolderOpen } from 'lucide-react';
import GetStartedModal from '../components/ui/GetStartedModal';

const AboutUs: React.FC = () => {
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

  const values = [
    {
      icon: <Target className="h-8 w-8 text-primary-600" />,
      title: "Client-Centric Excellence",
      description: "We put our clients' success at the center of everything we do, delivering tailored solutions that drive real business outcomes."
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-secondary-600" />,
      title: "Innovation & Adaptation",
      description: "We stay ahead of industry trends, especially in GenAI and emerging technologies, to provide cutting-edge guidance."
    },
    {
      icon: <Users className="h-8 w-8 text-accent-600" />,
      title: "Collaborative Partnership",
      description: "We work alongside your teams as partners, not just consultants, building internal capabilities for long-term success."
    },
    {
      icon: <Award className="h-8 w-8 text-primary-600" />,
      title: "Proven Methodologies",
      description: "Our frameworks are battle-tested across industries, combining Agile best practices with real-world pragmatism."
    }
  ];

  const stats = [
    { number: "95%", label: "Client Satisfaction", icon: <TrendingUp className="h-6 w-6" /> },
    { number: "50+", label: "Project Templates", icon: <FileText className="h-6 w-6" /> },
    { number: "8+", label: "Tools Supported", icon: <Settings className="h-6 w-6" /> },
    { number: "10+", label: "Project Types", icon: <FolderOpen className="h-6 w-6" /> }
  ];

  const expertise = [
    "Agile & Scrum Methodologies",
    "GenAI & LLM Project Management",
    "Digital Transformation",
    "Software Development Lifecycle",
    "Team Coaching & Training",
    "Organizational Change Management",
    "Project Portfolio Optimization",
    "Technology Strategy & Planning"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="bg-gradient-to-br from-primary-700 via-primary-600 to-accent-600 text-white py-20 pt-32"
      >
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Users className="h-5 w-5 mr-2 text-accent-400" />
              <span className="text-accent-400 font-medium">About Agilopedia</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Transforming Organizations Through 
              <span className="text-accent-400"> Agile Excellence</span>
            </h1>
            <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              We are passionate experts in Agile methodologies and GenAI project management, 
              dedicated to helping organizations navigate complex transformations and deliver exceptional results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="btn btn-primary bg-accent-600 hover:bg-accent-700 rounded-full px-8 py-3 text-lg"
              >
                Work With Us
              </button>
              <a 
                href="#our-story" 
                className="btn btn-secondary bg-transparent border-white text-white hover:bg-white/10 rounded-full px-8 py-3 text-lg"
              >
                Learn Our Story
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow h-full">
                  <div className="text-primary-600 flex justify-center mb-3">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="our-story" className="section bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">Our Story</h2>
              <p className="section-subtitle">
                Born from the intersection of Agile expertise and emerging technology challenges
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-900">
                  Bridging Traditional PM with Modern Innovation
                </h3>
                <div className="space-y-4 text-gray-700">
                  <p>
                    Agilopedia was founded with a clear vision: to help organizations successfully navigate 
                    the complex landscape of modern software development, particularly in the rapidly evolving 
                    world of Generative AI and machine learning projects.
                  </p>
                  <p>
                    Our founders recognized that traditional project management approaches often fall short 
                    when dealing with the unique challenges of GenAI projects—rapid iteration cycles, 
                    model drift concerns, token cost management, and data privacy requirements.
                  </p>
                  <p>
                    Today, we combine deep Agile expertise with specialized knowledge of AI/ML project 
                    lifecycles to deliver transformative results for our clients across various industries.
                  </p>
                </div>
              </div>
              
              <div className="lg:order-first">
                <img 
                  src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Team collaboration" 
                  className="rounded-xl shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-md">
                <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To empower organizations with practical, proven Agile methodologies that accelerate 
                  innovation, improve delivery predictability, and unlock the full potential of their 
                  teams—especially in the complex world of GenAI and emerging technologies.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-8 shadow-md">
                <div className="bg-accent-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Lightbulb className="h-8 w-8 text-accent-600" />
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To be the leading consultancy where traditional Agile excellence meets cutting-edge 
                  technology innovation, creating a future where every organization can confidently 
                  navigate digital transformation and deliver breakthrough results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">Our Values</h2>
              <p className="section-subtitle">
                The principles that guide everything we do
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => (
                <div key={index} className="flex items-start">
                  <div className="bg-gray-100 rounded-full p-3 mr-4 flex-shrink-0">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-900">{value.title}</h3>
                    <p className="text-gray-700">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">Our Expertise</h2>
              <p className="section-subtitle">
                Comprehensive capabilities across the modern software development landscape
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {expertise.map((item, index) => (
                <div key={index} className="flex items-center bg-white rounded-lg p-4 shadow-sm">
                  <CheckCircle className="h-5 w-5 text-accent-600 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="section-title mb-8">Why Organizations Choose Agilopedia</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Star className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Proven Track Record</h3>
                <p className="text-gray-600">Successfully delivered 50+ projects across diverse industries with measurable results</p>
              </div>
              
              <div className="text-center">
                <div className="bg-secondary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-secondary-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">GenAI Specialization</h3>
                <p className="text-gray-600">Unique expertise in managing GenAI and LLM projects with specialized frameworks</p>
              </div>
              
              <div className="text-center">
                <div className="bg-accent-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-accent-600" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Hands-On Approach</h3>
                <p className="text-gray-600">We work alongside your teams, not from the sidelines, ensuring knowledge transfer</p>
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
              Ready to Transform Your Organization?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Let's discuss how Agilopedia can help you achieve your goals with proven Agile practices 
              and specialized expertise in modern technology projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsModalOpen(true)}
                className="btn btn-primary bg-accent-600 hover:bg-accent-700 rounded-full px-8 py-3 text-lg"
              >
                Start the Conversation
              </button>
              <a 
                href="/services/delivery-excellence-program" 
                className="btn btn-secondary bg-transparent border-white text-white hover:bg-white/10 rounded-full px-8 py-3 text-lg flex items-center justify-center"
              >
                Explore Our Services <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Get Started Modal */}
      <GetStartedModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        serviceName="our services"
      />
    </div>
  );
};

export default AboutUs; 