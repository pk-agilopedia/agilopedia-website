import React, { useEffect, useRef, useState } from 'react';
import { Clock, DollarSign, Users, Target, ArrowRight, CheckCircle, Star, Zap, Lightbulb, TrendingUp, Bot, Calendar, Search, Filter, BookOpen, Tag, User } from 'lucide-react';
import GetStartedModal from '../components/ui/GetStartedModal';

const AllServices: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  
  // Blog filtering states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('newest');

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

  const services = [
    {
      name: 'Agile Launch Setup',
      tagline: 'Quick Start Solution',
      focus: 'Rapid Project Launch',
      duration: '4-6 weeks',
      investment: 'Starting from USD 5k',
      consultants: '1-2 consultants',
      projects: 'All',
      icon: <Zap className="h-8 w-8" />,
      color: 'primary',
      url: '/services/agile-launch-setup',
      keyFeatures: [
        'Rapid Team Setup',
        'Agile Process Implementation',
        'Tool Configuration',
        'Sprint 0 Facilitation',
        'Foundation Training'
      ],
      bestFor: 'Teams needing immediate agile project setup',
      outcomes: ['Faster time-to-market', 'Reduced setup time', 'Immediate productivity']
    },
    {
      name: 'Agile PM Enablement',
      tagline: 'PM Excellence & Leadership',
      focus: 'Project Manager Skill Enhancement',
      duration: '8-10 weeks',
      investment: 'Starting from USD 15k',
      consultants: '1-2 consultants',
      projects: 'All',
      icon: <TrendingUp className="h-8 w-8" />,
      color: 'secondary',
      url: '/services/agile-pm-enablement',
      keyFeatures: [
        'PM Competency Assessment',
        'Agile Leadership Training',
        'Hands-on Coaching',
        'Advanced PM Toolkit',
        'Performance Optimization'
      ],
      bestFor: 'Teams needing stronger PM capabilities',
      outcomes: ['Enhanced PM skills', 'Better team leadership', 'Improved delivery quality']
    },
    {
      name: 'Delivery Excellence Program',
      tagline: 'GenAI & LLM Project Mastery',
      focus: 'GenAI & LLM Projects',
      duration: '10-12 weeks',
      investment: 'Starting from USD 25k',
      consultants: '2-3 consultants',
      projects: 'All',
      icon: <Star className="h-8 w-8" />,
      color: 'primary',
      url: '/services/delivery-excellence-program',
      keyFeatures: [
        'Discovery & Readiness Assessment',
        'Specialized GenAI Framework Design',
        'Pilot Sprint Implementation',
        'Advanced Capability Coaching',
        'Scaled Deployment Strategy'
      ],
      bestFor: 'Organizations launching GenAI/LLM initiatives',
      outcomes: ['40% faster GenAI delivery', 'Reduced model drift risks', 'Optimized token costs']
    },
    {
      name: 'Agile Transformation Blueprint',
      tagline: 'Enterprise-Wide Agility',
      focus: 'Organizational Transformation',
      duration: '12-16 weeks',
      investment: 'Starting from USD 40k',
      consultants: '3-4 consultants',
      projects: 'All',
      icon: <Lightbulb className="h-8 w-8" />,
      color: 'accent',
      url: '/services/agile-transformation-blueprint',
      keyFeatures: [
        'Comprehensive Org Assessment',
        'Transformation Roadmap',
        'Change Management Strategy',
        'Cultural Enablement',
        'Scaled Agile Implementation'
      ],
      bestFor: 'Large organizations seeking agile transformation',
      outcomes: ['Enterprise agility', 'Cultural transformation', 'Sustainable change']
    }
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return {
          bg: 'bg-primary-50',
          border: 'border-primary-200',
          text: 'text-primary-600',
          button: 'btn-primary'
        };
      case 'secondary':
        return {
          bg: 'bg-secondary-50',
          border: 'border-secondary-200',
          text: 'text-secondary-600',
          button: 'btn-secondary'
        };
      case 'accent':
        return {
          bg: 'bg-accent-50',
          border: 'border-accent-200',
          text: 'text-accent-600',
          button: 'btn-accent'
        };
      default:
        return {
          bg: 'bg-gray-50',
          border: 'border-gray-200',
          text: 'text-gray-600',
          button: 'btn-primary'
        };
    }
  };

  const handleGetStarted = (serviceName: string) => {
    setSelectedService(serviceName);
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
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Target className="h-5 w-5 mr-2 text-accent-400" />
              <span className="text-accent-400 font-medium">All Services</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Compare Our 
              <span className="text-accent-400"> Agile Solutions</span>
            </h1>
            <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Choose the perfect engagement model for your organization's needs. From quick-start solutions 
              to comprehensive transformations, we have the expertise to drive your success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => handleGetStarted('our services')}
                className="btn btn-accent rounded-full text-lg px-8 py-3"
              >
                Get Recommendation
              </button>
              <a 
                href="#comparison" 
                className="btn btn-secondary bg-transparent border-white text-white hover:bg-white/10 rounded-full text-lg px-8 py-3"
              >
                Compare Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-3xl font-bold text-primary-600 mb-2">4</div>
                <div className="text-gray-600 text-sm">Service Options</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-3xl font-bold text-secondary-600 mb-2">4-16</div>
                <div className="text-gray-600 text-sm">Weeks Duration</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-3xl font-bold text-accent-600 mb-2">From $5k</div>
                <div className="text-gray-600 text-sm">Starting Investment</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="text-3xl font-bold text-primary-600 mb-2">1-4</div>
                <div className="text-gray-600 text-sm">Consultants</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Comparison */}
      <section id="comparison" className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">Service Comparison</h2>
              <p className="section-subtitle">
                Find the perfect fit for your organization's goals and timeline
              </p>
            </div>

            {/* Desktop Comparison Table */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full border-collapse bg-white rounded-xl shadow-lg overflow-hidden">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left p-6 border-b border-gray-200 font-semibold text-gray-900">Service Details</th>
                    {services.map((service, index) => (
                      <th key={index} className="text-center p-6 border-b border-gray-200 font-semibold text-gray-900 min-w-64">
                        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${getColorClasses(service.color).bg} ${getColorClasses(service.color).text} mb-3`}>
                          {service.icon}
                        </div>
                        <div className="font-bold text-lg">{service.name}</div>
                        <div className="text-sm text-gray-600 mt-1">{service.tagline}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="p-6 font-medium text-gray-900">Focus Area</td>
                    {services.map((service, index) => (
                      <td key={index} className="p-6 text-center text-gray-700">{service.focus}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-25">
                    <td className="p-6 font-medium text-gray-900">Duration</td>
                    {services.map((service, index) => (
                      <td key={index} className="p-6 text-center text-gray-700">
                        <div className="flex items-center justify-center">
                          <Clock className="h-4 w-4 mr-2 text-gray-500" />
                          {service.duration}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="p-6 font-medium text-gray-900">Investment</td>
                    {services.map((service, index) => (
                      <td key={index} className="p-6 text-center text-gray-700">
                        <div className="flex items-center justify-center">
                          <DollarSign className="h-4 w-4 mr-2 text-gray-500" />
                          {service.investment}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-100 bg-gray-25">
                    <td className="p-6 font-medium text-gray-900">Team Size</td>
                    {services.map((service, index) => (
                      <td key={index} className="p-6 text-center text-gray-700">
                        <div className="flex items-center justify-center">
                          <Users className="h-4 w-4 mr-2 text-gray-500" />
                          {service.consultants}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="p-6 font-medium text-gray-900">Projects</td>
                    {services.map((service, index) => (
                      <td key={index} className="p-6 text-center text-gray-700">
                        <div className="flex items-center justify-center">
                          <Users className="h-4 w-4 mr-2 text-gray-500" />
                          {service.projects}
                        </div>
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="p-6 font-medium text-gray-900">Best For</td>
                    {services.map((service, index) => (
                      <td key={index} className="p-6 text-center text-gray-700 text-sm">{service.bestFor}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-6 font-medium text-gray-900">Action</td>
                    {services.map((service, index) => (
                      <td key={index} className="p-6 text-center">
                        <div className="space-y-2">
                          <a 
                            href={service.url}
                            className="btn btn-secondary w-full rounded-full flex items-center justify-center"
                          >
                            Learn More <ArrowRight className="ml-2 h-4 w-4" />
                          </a>
                          <button 
                            onClick={() => handleGetStarted(service.name)}
                            className="btn btn-accent w-full rounded-full"
                          >
                            Get Started
                          </button>
                        </div>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Mobile Card Layout */}
            <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, index) => {
                const colors = getColorClasses(service.color);
                return (
                  <div key={index} className={`bg-white rounded-xl border-2 ${colors.border} shadow-lg overflow-hidden`}>
                    <div className={`${colors.bg} p-6 text-center`}>
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-white ${colors.text} mb-4`}>
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{service.name}</h3>
                      <p className="text-gray-600 text-sm">{service.tagline}</p>
                    </div>
                    
                    <div className="p-6">
                      <div className="space-y-4 mb-6">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Focus:</span>
                          <span className="font-medium text-gray-900">{service.focus}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Duration:</span>
                          <span className="font-medium text-gray-900 flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {service.duration}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Investment:</span>
                          <span className="font-medium text-gray-900 flex items-center">
                            <DollarSign className="h-4 w-4 mr-1" />
                            {service.investment}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Team:</span>
                          <span className="font-medium text-gray-900 flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {service.consultants}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Projects:</span>
                          <span className="font-medium text-gray-900 flex items-center">
                            <Target className="h-4 w-4 mr-1" />
                            {service.projects}
                          </span>
                        </div>
                      </div>
                      
                      <div className="mb-6">
                        <h4 className="font-medium text-gray-900 mb-3">Key Features:</h4>
                        <div className="space-y-2">
                          {service.keyFeatures.slice(0, 3).map((feature, idx) => (
                            <div key={idx} className="flex items-center text-sm text-gray-700">
                              <CheckCircle className="h-4 w-4 text-accent-600 mr-2 flex-shrink-0" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <a 
                          href={service.url}
                          className="btn btn-secondary w-full rounded-full flex items-center justify-center"
                        >
                          Learn More <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                        <button 
                          onClick={() => handleGetStarted(service.name)}
                          className="btn btn-accent w-full rounded-full"
                        >
                          Get Started
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">What's Included</h2>
              <p className="section-subtitle">
                Comprehensive features and outcomes for each service offering
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const colors = getColorClasses(service.color);
                return (
                  <div key={index} className="bg-white rounded-xl shadow-lg p-8 flex flex-col">
                    <div className="flex items-center mb-6">
                      <div className={`${colors.bg} ${colors.text} rounded-full p-3 mr-4`}>
                        {service.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{service.name}</h3>
                        <p className="text-gray-600">{service.tagline}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                        <div className="space-y-2">
                          {service.keyFeatures.map((feature, idx) => (
                            <div key={idx} className="flex items-center text-sm text-gray-700">
                              <CheckCircle className="h-4 w-4 text-accent-600 mr-2 flex-shrink-0" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Expected Outcomes:</h4>
                        <div className="space-y-2">
                          {service.outcomes.map((outcome, idx) => (
                            <div key={idx} className="flex items-center text-sm text-gray-700">
                              <Star className="h-4 w-4 text-accent-600 mr-2 flex-shrink-0" />
                              {outcome}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="flex flex-col sm:flex-row gap-3">
                        <a 
                          href={service.url}
                          className="btn btn-secondary flex-1 rounded-full text-center"
                        >
                          View Details
                        </a>
                        <button 
                          onClick={() => handleGetStarted(service.name)}
                          className="btn btn-accent flex-1 rounded-full"
                        >
                          Get Started
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="section-title">Related Insights</h2>
              <p className="section-subtitle">
                Deep-dive articles to help you understand the latest trends and best practices
              </p>
            </div>

            {/* Search and Filter Controls */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search articles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 transition-colors"
                  />
                </div>

                {/* Category Filter */}
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 appearance-none"
                  >
                    <option value="">All Categories</option>
                    <option value="AI & Automation">AI & Automation</option>
                    <option value="Agile Transformation">Agile Transformation</option>
                    <option value="Project Management">Project Management</option>
                  </select>
                </div>

                {/* Sort */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 appearance-none"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="title">A-Z</option>
                  </select>
                </div>
              </div>

              {/* Active Filters */}
              {(searchTerm || selectedCategory) && (
                <div className="mt-4 pt-4 border-t border-gray-200 flex flex-wrap items-center gap-3">
                  <span className="text-sm text-gray-600 font-medium">Active filters:</span>
                  {searchTerm && (
                    <span className="inline-flex items-center bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm">
                      Search: "{searchTerm}"
                    </span>
                  )}
                  {selectedCategory && (
                    <span className="inline-flex items-center bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">
                      {selectedCategory}
                    </span>
                  )}
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('');
                      setSortBy('newest');
                    }}
                    className="text-sm text-gray-500 hover:text-gray-700 underline ml-auto"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>

            {/* Articles Grid - Exact same structure as AllArticles.tsx */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {/* Article 1: LLM Project Management */}
              <article className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img 
                    src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Adapting Project Plans for LLM Projects: A Legal RAG Assistant Case Study" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      AI & Automation
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta Info */}
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <div className="flex items-center mr-4">
                      <User className="h-4 w-4 mr-1" />
                      Priyanka K
                    </div>
                    <div className="flex items-center mr-4">
                      <Calendar className="h-4 w-4 mr-1" />
                      Jun 17, 2025
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      15 min read
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-accent-600 transition-colors">
                    Adapting Project Plans for LLM Projects: A Legal RAG Assistant Case Study
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    Traditional software delivery frameworks assume deterministic systems, but building solutions with Large Language Models introduces probabilistic behavior and unpredictable edge cases.
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="inline-flex items-center bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      <Tag className="h-3 w-3 mr-1" />
                      LLM Projects
                    </span>
                    <span className="inline-flex items-center bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      <Tag className="h-3 w-3 mr-1" />
                      RAG Systems
                    </span>
                  </div>

                  {/* Read More */}
                  <a 
                    href="/blog/adapting-project-plans-llm"
                    className="group flex items-center text-accent-600 hover:text-accent-700 font-semibold transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </article>

              {/* Article 2: Future of SDLC */}
              <article className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img 
                    src="https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="The Future of SDLC: AI-Augmented Development" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      AI & Automation
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta Info */}
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <div className="flex items-center mr-4">
                      <User className="h-4 w-4 mr-1" />
                      Priyanka K
                    </div>
                    <div className="flex items-center mr-4">
                      <Calendar className="h-4 w-4 mr-1" />
                      Jan 15, 2025
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      11 min read
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-accent-600 transition-colors">
                    The Future of SDLC: AI-Augmented Development Processes
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    Discover how artificial intelligence is transforming the software development lifecycle and what it means for teams.
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="inline-flex items-center bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      <Tag className="h-3 w-3 mr-1" />
                      AI-Native Development
                    </span>
                    <span className="inline-flex items-center bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      <Tag className="h-3 w-3 mr-1" />
                      DevOps Automation
                    </span>
                  </div>

                  {/* Read More */}
                  <a 
                    href="/blog/future-of-sdlc"
                    className="group flex items-center text-accent-600 hover:text-accent-700 font-semibold transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </article>

              {/* Article 3: Implementing Agile */}
              <article className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img 
                    src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                    alt="Implementing Agile in Traditional Organizations" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-accent-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Agile Transformation
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Meta Info */}
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <div className="flex items-center mr-4">
                      <User className="h-4 w-4 mr-1" />
                      Priyanka K
                    </div>
                    <div className="flex items-center mr-4">
                      <Calendar className="h-4 w-4 mr-1" />
                      Jan 8, 2025
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      8 min read
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-accent-600 transition-colors">
                    Implementing Agile in Traditional Organizations: A Guide
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    Learn how to successfully introduce and scale Agile methodologies in organizations with established processes.
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="inline-flex items-center bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      <Tag className="h-3 w-3 mr-1" />
                      Getting Started
                    </span>
                    <span className="inline-flex items-center bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                      <Tag className="h-3 w-3 mr-1" />
                      Transformation
                    </span>
                  </div>

                  {/* Read More */}
                  <a 
                    href="/blog/implementing-agile"
                    className="group flex items-center text-accent-600 hover:text-accent-700 font-semibold transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </article>
            </div>

            <div className="text-center mt-8">
              <a 
                href="/blog/all-articles"
                className="btn btn-secondary rounded-full px-8 py-3 inline-flex items-center"
              >
                View All Articles <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section bg-gradient-to-r from-primary-700 to-accent-700 text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Not Sure Which Service is Right for You?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Let our experts help you choose the perfect engagement model based on your 
              specific goals, timeline, and organizational needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => handleGetStarted('consultation')}
                className="btn btn-accent rounded-full text-lg px-8 py-3"
              >
                Schedule Consultation
              </button>
              <a 
                href="/about" 
                className="btn btn-secondary bg-transparent border-white text-white hover:bg-white/10 rounded-full text-lg px-8 py-3 flex items-center justify-center"
              >
                Learn About Us <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Get Started Modal */}
      <GetStartedModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        serviceName={selectedService}
      />
    </div>
  );
};

export default AllServices; 