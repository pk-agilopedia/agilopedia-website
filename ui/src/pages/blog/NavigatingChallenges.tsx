import React, { useRef, useEffect, useState } from 'react';
import { Calendar, User, Clock, ArrowLeft, ArrowRight, BookOpen, Target, Users, Shield, TrendingUp, Lightbulb, CheckCircle } from 'lucide-react';
import GetStartedModal from '../../components/ui/GetStartedModal';
import ShareButton from '../../components/ui/ShareButton';

const NavigatingChallenges: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const articleData = {
    title: "Navigating the Challenges of Gen AI Project Management",
    url: "/blog/navigating-challenges",
    excerpt: "Explore the unique challenges that Gen AI projects present and proven strategies to overcome them effectively with Agile methodologies."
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

  const challenges = [
    {
      icon: <Target className="h-6 w-6" />,
      title: "Unpredictable Project Timelines and Scope Creep",
      description: "Research by McKinsey shows that 45% of Gen AI projects exceed their original timeline by 6+ months. Unlike traditional software, Gen AI requires extensive experimentation, model training iterations, and performance tuning that are inherently unpredictable.",
      tip: "Adopt time-boxed experimentation phases (2-4 week sprints) with clear go/no-go criteria. Set aside 30-40% buffer time for model optimization and establish performance thresholds before project initiation."
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Cross-Functional Team Coordination Complexity",
      description: "Stanford AI Index 2024 reveals that successful Gen AI projects require 7-12 different roles including ML engineers, prompt engineers, data scientists, ethicists, and domain experts. 67% of failed projects cite poor cross-functional coordination as the primary cause.",
      tip: "Implement daily standups with rotating leadership, create shared KPI dashboards, and establish 'AI translation' roles who can bridge technical and business teams. Use tools like Linear or Notion for transparent progress tracking."
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Escalating Infrastructure and Token Costs",
      description: "Gartner reports that 78% of Gen AI projects exceed their compute budget by 200-400%. GPT-4 costs $0.03-0.06 per 1K tokens, Claude 3.5 costs $0.015-0.075 per 1K tokens, and enterprise projects often consume millions of tokens monthly.",
      tip: "Implement real-time cost monitoring with automated alerts at 50%, 75%, and 90% of budget thresholds. Use model cascading strategies and implement aggressive caching. Create cost-per-feature metrics and track ROI weekly."
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Quality Assurance and Hallucination Management",
      description: "OpenAI's research indicates that even GPT-4 has a 3-8% hallucination rate in enterprise scenarios. A single hallucination in production can cost enterprises $50K-500K in damages, according to IBM's 2024 AI Risk Report.",
      tip: "Establish multi-layered validation: automated fact-checking systems, human-in-the-loop review processes, confidence scoring thresholds, and A/B testing with control groups. Implement red-team testing before any production deployment."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Regulatory Compliance and Risk Management",
      description: "With the EU AI Act in effect and 23 US states considering AI regulation, 85% of enterprise Gen AI projects now require legal review. Non-compliance fines can reach €35M or 7% of global revenue under GDPR-style frameworks.",
      tip: "Embed legal and compliance reviews in every sprint retrospective. Create automated bias detection pipelines, maintain detailed audit logs, and establish clear data lineage tracking. Partner with legal teams from project inception."
    }
  ];

  const handleBookConsultation = () => {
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
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <div className="flex items-center text-sm text-gray-200 mb-6">
              <a href="/blog" className="hover:text-white transition-colors">Blog</a>
              <span className="mx-2">/</span>
              <span className="text-accent-400">Gen AI Project Management</span>
            </div>

            {/* Category Badge */}
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <BookOpen className="h-4 w-4 mr-2 text-accent-400" />
              <span className="text-accent-400 font-medium">AI & Automation</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Navigating the Challenges of 
              <span className="text-accent-400"> Gen AI Project Management</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-100 mb-8 leading-relaxed">
              Explore the unique challenges that Gen AI projects present and proven strategies 
              to overcome them effectively with Agile methodologies.
            </p>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-200">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2" />
                <span>Priyanka K</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>January 12, 2025</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                <span>12 min read</span>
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
          <div className="max-w-4xl mx-auto">
            {/* Introduction */}
            <div className="prose prose-lg max-w-none mb-12">
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                <strong className="text-primary-600">89% of Gen AI projects fail to reach production.</strong> This sobering statistic from 
                Databricks' State of AI Report 2024 reveals a harsh reality: while Gen AI promises to revolutionize business operations, 
                the journey from proof-of-concept to production-ready system is fraught with unexpected challenges that traditional 
                project management approaches simply can't handle.
              </p>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                Unlike conventional software projects with predictable timelines and well-defined requirements, Gen AI projects operate 
                in a realm of uncertainty. <strong className="text-primary-600">Model behavior is emergent, costs are exponential, and success metrics evolve continuously. </strong> 
                We've identified the five critical challenges 
                that determine project success—and the proven strategies to navigate them.
              </p>

              <p className="text-gray-700 leading-relaxed mb-8">
                This isn't another theoretical framework. These are battle-tested insights from real-world implementations where 
                <strong className="text-primary-600"> the difference between success and failure often comes down to how well teams navigate the unknown unknowns.</strong>
              </p>
            </div>

            {/* Key Challenges Section */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Key Challenges in Gen AI Project Management
              </h2>
              
              <div className="space-y-8">
                {challenges.map((challenge, index) => (
                  <div key={index} className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                    <div className="flex items-start">
                      <div className="bg-accent-100 text-accent-600 rounded-full p-3 mr-6 flex-shrink-0">
                        {challenge.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                          {index + 1}. {challenge.title}
                        </h3>
                        <p className="text-gray-700 leading-relaxed mb-4">
                          {challenge.description}
                        </p>
                        <div className="bg-primary-50 border-l-4 border-primary-600 p-4 rounded-r-lg">
                          <p className="text-primary-800">
                            <strong className="text-primary-900">Agile Solution:</strong> {challenge.tip}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Current State Statistics */}
            <div className="bg-gradient-to-r from-primary-700 to-accent-700 rounded-2xl p-8 text-white mb-16">
              <h2 className="text-3xl font-bold mb-8 text-center">Gen AI Project Landscape 2025</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">$47B</div>
                  <p className="text-gray-200">Global enterprise AI spending in 2025</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">68%</div>
                  <p className="text-gray-200">Of projects face cost overruns due to poor planning</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">4.2x</div>
                  <p className="text-gray-200">Faster delivery with proper Agile implementation</p>
                </div>
              </div>
            </div>

            {/* Modern Implementation Framework */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                2025 Gen AI Implementation Framework
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary-100 text-primary-600 rounded-full p-3 mr-4">
                      <Target className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Discovery & Validation</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      AI readiness assessment
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Regulatory compliance mapping
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Cost-benefit modeling
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Technical architecture design
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-secondary-100 text-secondary-600 rounded-full p-3 mr-4">
                      <Users className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">MVP Development</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Rapid prototyping with LLMs
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      User feedback integration
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Performance benchmarking
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Security validation
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-accent-100 text-accent-600 rounded-full p-3 mr-4">
                      <TrendingUp className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Scaling & Optimization</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Model fine-tuning
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Infrastructure optimization
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Cost optimization strategies
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Multi-regional deployment
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-green-100 text-green-600 rounded-full p-3 mr-4">
                      <Shield className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Production & Monitoring</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Continuous monitoring
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      A/B testing frameworks
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Automated retraining
                    </div>
                    <div className="flex items-center text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-accent-600 mr-2" />
                      Compliance reporting
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modern Tooling Landscape */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Essential 2025 Gen AI Toolchain
              </h2>
              
              <div className="bg-gray-50 rounded-2xl p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                      <div className="bg-primary-100 text-primary-600 rounded-full p-2 mr-3">
                        <Lightbulb className="h-5 w-5" />
                      </div>
                      Model Management
                    </h3>
                    <div className="space-y-2 text-sm text-gray-700">
                      <div>• OpenAI API, Anthropic Claude</div>
                      <div>• Hugging Face Transformers</div>
                      <div>• LangChain, LlamaIndex</div>
                      <div>• Weights & Biases, MLflow</div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                      <div className="bg-secondary-100 text-secondary-600 rounded-full p-2 mr-3">
                        <TrendingUp className="h-5 w-5" />
                      </div>
                      Development & Testing
                    </h3>
                    <div className="space-y-2 text-sm text-gray-700">
                      <div>• GitHub Copilot, Cursor AI</div>
                      <div>• LangSmith, PromptFlow</div>
                      <div>• Pytest, DeepEval</div>
                      <div>• Docker, Kubernetes</div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center">
                      <div className="bg-accent-100 text-accent-600 rounded-full p-2 mr-3">
                        <Shield className="h-5 w-5" />
                      </div>
                      Monitoring & Governance
                    </h3>
                    <div className="space-y-2 text-sm text-gray-700">
                      <div>• DataDog, New Relic</div>
                      <div>• Arize AI, Fiddler</div>
                      <div>• Microsoft Responsible AI</div>
                      <div>• Azure OpenAI Content Safety</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Best Practices for 2025 */}
            <div className="bg-white border border-gray-200 rounded-xl p-8 mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">2025 Gen AI Project Management Best Practices</h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Lightbulb className="h-6 w-6 text-accent-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Implement Cost-Aware Development</h3>
                    <p className="text-gray-700">Track token usage, implement caching strategies, and use model cascading (GPT-3.5 → GPT-4 → Claude 3.5) to optimize costs without sacrificing quality.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Target className="h-6 w-6 text-accent-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Establish AI Ethics Review Boards</h3>
                    <p className="text-gray-700">Create cross-functional ethics committees that review AI implementations for bias, fairness, and regulatory compliance before production deployment.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Users className="h-6 w-6 text-accent-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Build Multi-Modal Integration Expertise</h3>
                    <p className="text-gray-700">Train teams on orchestrating text, image, audio, and video AI models. Use platforms like LangChain and Semantic Kernel for seamless integration.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <TrendingUp className="h-6 w-6 text-accent-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Implement Continuous Model Evaluation</h3>
                    <p className="text-gray-700">Set up automated monitoring for model drift, performance degradation, and bias detection. Use A/B testing for model version comparisons in production.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Shield className="h-6 w-6 text-accent-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Design for Regulatory Compliance from Day One</h3>
                    <p className="text-gray-700">Embed EU AI Act, GDPR, and emerging regulations into your development process. Maintain detailed audit trails and implement explainability features.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center border-t border-gray-200 pt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Transform Your Gen AI Projects?
              </h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Let's transform ambiguity into action—and your Gen AI vision into reality. 
                Book a free consultation to explore how Agilopedia can accelerate your journey.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={handleBookConsultation}
                  className="btn btn-accent rounded-full px-8 py-3 text-lg"
                >
                  Book Free Consultation
                </button>
                <a 
                  href="/services" 
                  className="btn btn-secondary rounded-full px-8 py-3 text-lg"
                >
                  View All Services
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Get Started Modal */}
      <GetStartedModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        serviceName="Gen AI Project Management Services"
      />
    </div>
  );
};

export default NavigatingChallenges; 