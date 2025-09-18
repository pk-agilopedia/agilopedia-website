import React, { useRef, useEffect, useState } from 'react';
import { Calendar, User, Clock, ArrowLeft, ArrowRight, BookOpen, Bot, Code, Zap, Target, TrendingUp, CheckCircle, Lightbulb, Database, MessageSquare, Settings, Shield, GitBranch, Users, Brain, Layers } from 'lucide-react';
import GetStartedModal from '../../components/ui/GetStartedModal';
import ShareButton from '../../components/ui/ShareButton';

const TraditionalVsGenAI: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const articleData = {
    title: "Traditional Development vs Gen AI/LLM-Based Project Development: Architecture, SDLC & PM Responsibilities",
    url: "/blog/traditional-vs-genai",
    excerpt: "A comprehensive comparison of traditional and Gen AI development approaches using an e-commerce customer service system as a real-world example."
  };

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

  const comparisonAreas = [
    {
      icon: <Layers className="h-6 w-6" />,
      title: "System Architecture",
      traditional: "Monolithic or microservices with deterministic logic",
      genai: "Hybrid architecture with LLM integration and probabilistic components"
    },
    {
      icon: <GitBranch className="h-6 w-6" />,
      title: "SDLC Process",
      traditional: "Linear/Agile with predictable testing cycles",
      genai: "Iterative with continuous model evaluation and prompt engineering"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "PM Responsibilities",
      traditional: "Traditional project coordination and risk management",
      genai: "AI model performance oversight and cross-functional collaboration"
    }
  ];

  const architectureComparison = [
    {
      aspect: "Core Logic",
      traditional: "Rule-based decision trees, if-then logic, hardcoded business rules",
      genai: "Large Language Model inference, natural language understanding, contextual responses",
      impact: "Flexibility vs Predictability"
    },
    {
      aspect: "Data Flow",
      traditional: "Structured data → Business logic → Formatted response",
      genai: "Unstructured data → LLM processing → Generated response + confidence scoring",
      impact: "Deterministic vs Probabilistic"
    },
    {
      aspect: "Integration",
      traditional: "Direct API calls to CRM, inventory, and payment systems",
      genai: "Vector databases, embedding services, LLM APIs + traditional integrations",
      impact: "Simple vs Complex"
    },
    {
      aspect: "Scalability",
      traditional: "Horizontal scaling of application servers",
      genai: "GPU-based inference scaling + traditional scaling patterns",
      impact: "Cost Linear vs Exponential"
    }
  ];

  const sdlcComparison = [
    {
      phase: "Requirements",
      traditional: "Functional requirements, user stories, acceptance criteria",
      genai: "Prompt engineering requirements, model performance criteria, bias detection",
      pmFocus: "Stakeholder alignment vs AI behavior definition"
    },
    {
      phase: "Design",
      traditional: "System design, database schema, API specifications",
      genai: "Prompt architecture, model selection, RAG pipeline design",
      pmFocus: "Technical specs vs Model evaluation metrics"
    },
    {
      phase: "Development",
      traditional: "Code implementation, unit testing, integration",
      genai: "Prompt optimization, fine-tuning, evaluation datasets",
      pmFocus: "Feature delivery vs Model performance tracking"
    },
    {
      phase: "Testing",
      traditional: "Functional, integration, performance, security testing",
      genai: "Model evaluation, bias testing, prompt injection, hallucination detection",
      pmFocus: "Bug fixing vs Model reliability assurance"
    },
    {
      phase: "Deployment",
      traditional: "Production deployment, monitoring, maintenance",
      genai: "Model versioning, A/B testing, continuous evaluation",
      pmFocus: "System stability vs Model performance degradation"
    }
  ];

  const pmResponsibilities = [
    {
      category: "Traditional PM Tasks",
      tasks: [
        "Project scope and timeline management",
        "Resource allocation and team coordination",
        "Risk identification and mitigation",
        "Stakeholder communication and reporting",
        "Quality assurance and delivery"
      ]
    },
    {
      category: "Additional Gen AI PM Tasks",
      tasks: [
        "AI model performance monitoring and evaluation",
        "Cross-functional team coordination (ML engineers, data scientists)",
        "Ethical AI and bias monitoring oversight",
        "Model versioning and experiment tracking",
        "AI-specific risk management (hallucinations, data privacy)"
      ]
    },
    {
      category: "Transformed PM Skills",
      tasks: [
        "Understanding of ML concepts and evaluation metrics",
        "Prompt engineering collaboration and optimization",
        "Data governance and AI compliance management",
        "Continuous experimentation and A/B testing",
        "AI vendor management and model selection"
      ]
    }
  ];

  const handleScheduleConsultation = () => {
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
          <div className="max-w-5xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center text-sm text-gray-200 mb-6">
              <a href="/blog" className="hover:text-white transition-colors">Blog</a>
              <span className="mx-2">/</span>
              <span className="text-accent-400">Development Approaches</span>
            </div>

            {/* Category Badge */}
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Brain className="h-4 w-4 mr-2 text-accent-400" />
              <span className="text-accent-400 font-medium">AI & Development</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              Traditional Development vs 
              <span className="text-accent-400"> Gen AI/LLM-Based</span> Projects
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-100 mb-8 leading-relaxed">
              A comprehensive comparison of architecture, SDLC processes, and project management responsibilities 
              using an e-commerce customer service system as a real-world example.
            </p>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-200">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2" />
                <span>Priyanka K</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>June 30, 2025</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                <span>15 min read</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Bar */}
      <section className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="container">
          <div className="flex items-center justify-between py-4">
            <a 
              href="/blog/all-articles" 
              className="flex items-center text-gray-600 hover:text-primary-600 transition-colors"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Articles
            </a>
            <div className="flex items-center gap-4">
              <ShareButton 
                title={articleData.title}
                url={articleData.url}
                excerpt={articleData.excerpt}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="section bg-white">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            {/* Introduction */}
            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                <strong className="text-primary-600">The rise of Large Language Models (LLMs) and Generative AI is fundamentally reshaping how we approach software development.</strong> 
                What once required months of hardcoded business rules and deterministic logic can now be achieved through intelligent, context-aware AI systems. 
                But this transformation brings new challenges in architecture design, development processes, and project management approaches.
              </p>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                To illustrate these differences, let's examine a common use case: <strong className="text-primary-600">building a customer service system for an e-commerce platform.</strong> 
                This system needs to handle customer inquiries, provide product information, process returns, and escalate complex issues to human agents. 
                We'll compare how this system would be architected and managed using traditional development versus Gen AI/LLM-based approaches.
              </p>

              <p className="text-gray-700 leading-relaxed mb-8">
                The implications extend far beyond technology choices. <strong className="text-primary-600">Project managers now need to navigate probabilistic systems, 
                coordinate with new roles like ML engineers and prompt engineers,</strong> and develop frameworks for evaluating AI performance. 
                Let's dive deep into these transformations across three critical dimensions: architecture, SDLC processes, and PM responsibilities.
              </p>
            </div>

            {/* Use Case Overview */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Use Case: E-Commerce Customer Service System
              </h2>
              
              <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-primary-700 mb-4">System Requirements</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        Handle 10,000+ daily customer inquiries
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        Provide product information and recommendations
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        Process order status and return requests
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        Escalate complex issues to human agents
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        Support multiple languages and channels
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary-700 mb-4">Success Metrics</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start">
                        <Target className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                        90% customer satisfaction score
                      </li>
                      <li className="flex items-start">
                        <Target className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                        &lt;30 second average response time
                      </li>
                      <li className="flex items-start">
                        <Target className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                        80% first-contact resolution rate
                      </li>
                      <li className="flex items-start">
                        <Target className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                        24/7 availability with 99.9% uptime
                      </li>
                      <li className="flex items-start">
                        <Target className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                        50% reduction in human agent workload
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison Overview */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Key Comparison Areas
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {comparisonAreas.map((area, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                    <div className="flex items-center justify-center w-12 h-12 bg-accent-100 rounded-xl mb-4">
                      <div className="text-accent-600">
                        {area.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">{area.title}</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-gray-500 mb-1">Traditional</p>
                        <p className="text-sm text-gray-700">{area.traditional}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500 mb-1">Gen AI/LLM</p>
                        <p className="text-sm text-gray-700">{area.genai}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Comparison */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Architecture Comparison
              </h2>
              
              <div className="space-y-8">
                {architectureComparison.map((item, index) => {
                  // Define teal gradient variations for each section
                  const gradientColors = [
                    'from-teal-500 via-teal-600 to-teal-700',         // Core Logic - teal gradient
                    'from-cyan-500 via-teal-600 to-emerald-600',      // Data Flow - cyan to teal to emerald
                    'from-teal-400 via-cyan-600 to-blue-600',         // Integration - light teal to cyan to blue
                    'from-emerald-500 via-teal-600 to-cyan-700'       // Scalability - emerald to teal to cyan
                  ];
                  
                  return (
                    <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                      <div className={`bg-gradient-to-r ${gradientColors[index]} text-white px-6 py-4`}>
                        <h3 className="text-xl font-bold">{item.aspect}</h3>
                        <p className="text-gray-100 text-sm">Impact: {item.impact}</p>
                      </div>
                      <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-bold text-gray-900 mb-3 flex items-center">
                              <Code className="h-5 w-5 mr-2 text-blue-600" />
                              Traditional Approach
                            </h4>
                            <p className="text-gray-700 text-sm leading-relaxed">{item.traditional}</p>
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900 mb-3 flex items-center">
                              <Brain className="h-5 w-5 mr-2 text-purple-600" />
                              Gen AI/LLM Approach
                            </h4>
                            <p className="text-gray-700 text-sm leading-relaxed">{item.genai}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SDLC Process Comparison */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                SDLC Process Comparison
              </h2>
              
              <div className="space-y-6">
                {sdlcComparison.map((phase, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-4">
                        {index + 1}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">{phase.phase}</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <h4 className="font-semibold text-blue-700 mb-2">Traditional Focus</h4>
                        <p className="text-sm text-gray-700">{phase.traditional}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-700 mb-2">Gen AI/LLM Focus</h4>
                        <p className="text-sm text-gray-700">{phase.genai}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-green-700 mb-2">PM Focus Shift</h4>
                        <p className="text-sm text-gray-700">{phase.pmFocus}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* PM Responsibilities */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Project Manager Responsibilities Evolution
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {pmResponsibilities.map((category, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <Users className="h-5 w-5 mr-2 text-primary-600" />
                      {category.category}
                    </h3>
                    <ul className="space-y-3">
                      {category.tasks.map((task, taskIndex) => (
                        <li key={taskIndex} className="flex items-start">
                          <div className="w-2 h-2 bg-primary-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                          <span className="text-sm text-gray-700">{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Real-World Example */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Real-World Implementation Example
              </h2>
              
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <Code className="h-5 w-5 mr-2 text-blue-600" />
                      Traditional Implementation
                    </h3>
                    <div className="bg-white rounded-xl p-4 mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Customer: "I want to return my laptop"</h4>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>1. Parse keywords: "return", "laptop"</p>
                        <p>2. Route to return policy logic</p>
                        <p>3. Check order history in database</p>
                        <p>4. Apply hardcoded return rules</p>
                        <p>5. Generate templated response</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-700">
                      <strong>Timeline:</strong> 3-4 months development<br/>
                      <strong>Team:</strong> 5-6 developers, 1 PM, 1 QA<br/>
                      <strong>Maintenance:</strong> Manual rule updates
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <Brain className="h-5 w-5 mr-2 text-purple-600" />
                      Gen AI/LLM Implementation
                    </h3>
                    <div className="bg-white rounded-xl p-4 mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Customer: "I want to return my laptop"</h4>
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>1. LLM understands intent and context</p>
                        <p>2. Retrieve relevant policy via RAG</p>
                        <p>3. Generate personalized response</p>
                        <p>4. Include confidence score</p>
                        <p>5. Log interaction for improvement</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-700">
                      <strong>Timeline:</strong> 2-3 months (with iterations)<br/>
                      <strong>Team:</strong> 3 developers, 1 ML engineer, 1 PM, 1 QA<br/>
                      <strong>Maintenance:</strong> Continuous model improvement
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Key Takeaways for Project Managers
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
                  <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Embrace These Changes
                  </h3>
                  <ul className="space-y-3 text-green-700">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      Learn AI/ML fundamentals and evaluation metrics
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      Develop iterative experimentation frameworks
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      Build cross-functional teams with ML expertise
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      Focus on continuous model improvement
                    </li>
                  </ul>
                </div>
                
                <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200">
                  <h3 className="text-xl font-bold text-amber-800 mb-4 flex items-center">
                    <Lightbulb className="h-5 w-5 mr-2" />
                    Watch Out For
                  </h3>
                  <ul className="space-y-3 text-amber-700">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-amber-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      Model hallucinations and bias in outputs
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-amber-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      Higher infrastructure and API costs
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-amber-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      Data privacy and security challenges
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-amber-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                      Probabilistic system unpredictability
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Conclusion */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
                The Future is Hybrid
              </h2>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-6">
                  <strong className="text-primary-600">The most successful projects will combine the best of both worlds:</strong> the reliability and predictability 
                  of traditional development with the intelligence and adaptability of Gen AI systems. Our e-commerce customer service example 
                  demonstrates that while Gen AI brings powerful capabilities, it also introduces new complexities that project managers must navigate.
                </p>
                
                <p className="text-gray-700 leading-relaxed mb-6">
                  As project managers, <strong className="text-primary-600">our role is evolving from traditional coordination to AI-augmented orchestration.</strong> 
                  We must become fluent in AI concepts, comfortable with probabilistic systems, and skilled at managing interdisciplinary teams. 
                  The organizations that master this transition will build more intelligent, adaptive, and user-centric systems.
                </p>

                <p className="text-gray-700 leading-relaxed">
                  The key is not to choose between traditional and Gen AI approaches, but to understand when and how to apply each method effectively. 
                  <strong className="text-primary-600">Start with pilot projects, measure everything, and gradually build your team's AI fluency.</strong> 
                  The future of project management lies in orchestrating both deterministic and probabilistic systems seamlessly.
                </p>
              </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">Ready to Navigate Gen AI Project Management?</h3>
              <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
                Get expert guidance on transforming your project management approach for the AI era. 
                Schedule a consultation to discuss your specific challenges and opportunities.
              </p>
              <button
                onClick={handleScheduleConsultation}
                className="bg-white text-primary-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                Schedule Free Consultation
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Get Started Modal */}
      <GetStartedModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default TraditionalVsGenAI; 