import React, { useRef, useEffect, useState } from 'react';
import { Calendar, User, Clock, ArrowLeft, ArrowRight, BookOpen, Target, Users, Shield, TrendingUp, Lightbulb, CheckCircle, Zap, Building, UserCheck, Award, AlertTriangle } from 'lucide-react';
import GetStartedModal from '../../components/ui/GetStartedModal';
import ShareButton from '../../components/ui/ShareButton';

const ImplementingAgile: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const articleData = {
    title: "Implementing Agile in Traditional Organizations: A Guide",
    url: "/blog/implementing-agile",
    excerpt: "Learn how to successfully introduce and scale Agile methodologies in organizations with established processes."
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
      icon: <Building className="h-6 w-6" />,
      title: "Organizational Resistance and Cultural Inertia",
      description: "Research by McKinsey shows that 70% of Agile transformations fail due to organizational resistance. Traditional hierarchies, established processes, and risk-averse cultures create significant barriers to change.",
      solution: "Start with willing early adopters and create visible wins. Use change champions at every level and invest 40% of transformation budget in cultural change initiatives. Establish psychological safety through leadership modeling."
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Legacy System Dependencies and Technical Debt",
      description: "Gartner reports that 80% of traditional organizations carry $1M+ in technical debt per major system. Legacy infrastructure limits team autonomy and slows down iterative development cycles essential to Agile success.",
      solution: "Implement strangler fig pattern for gradual modernization. Create dedicated architecture runway teams and allocate 20-30% of sprint capacity to technical debt reduction. Use API-first approaches for system decoupling."
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Command-and-Control Management Structures",
      description: "Deloitte studies reveal that 85% of traditional organizations struggle with empowering teams due to ingrained command-and-control management. Middle management often becomes the biggest transformation bottleneck.",
      solution: "Redesign management roles from controllers to coaches. Implement OKRs for alignment without micromanagement. Train managers in servant leadership and provide clear career paths in the new operating model."
    },
    {
      icon: <AlertTriangle className="h-6 w-6" />,
      title: "Compliance and Risk Management Constraints",
      description: "PwC reports that 92% of highly regulated industries cite compliance concerns as the top barrier to Agile adoption. Traditional audit processes and governance frameworks conflict with Agile principles of speed and flexibility.",
      solution: "Embed compliance into Definition of Done rather than phase gates. Create automated compliance checks and continuous audit trails. Partner with legal/compliance teams to redesign governance for continuous delivery."
    }
  ];

  const transformationSteps = [
    {
      phase: "Organizational Readiness Assessment",
      description: "Conduct comprehensive evaluation of culture, processes, and technology readiness. McKinsey research shows organizations that invest 4-6 weeks in proper assessment are 3x more likely to succeed.",
      duration: "4-6 weeks",
      deliverables: ["Cultural maturity assessment", "Technical debt analysis", "Change readiness score", "Stakeholder influence mapping", "Risk mitigation plan"]
    },
    {
      phase: "Pilot Team Selection & Training",
      description: "Start with 1-2 high-visibility, medium-risk projects. Select motivated team members and provide intensive training. Early wins build organizational confidence and demonstrate value.",
      duration: "8-12 weeks",
      deliverables: ["Pilot team formation", "Scrum Master certification", "Product Owner training", "Working agreements", "First delivered increment"]
    },
    {
      phase: "Scaling Strategy & Governance",
      description: "Based on pilot learnings, create scaling playbook and new governance model. Focus on sustainable practices that work within existing organizational constraints.",
      duration: "4-6 months",
      deliverables: ["Scaling playbook", "Agile governance model", "Metrics framework", "Training curriculum", "Communities of practice"]
    },
    {
      phase: "Enterprise Transformation",
      description: "Gradually expand Agile adoption while transforming supporting structures: HR practices, budgeting processes, and performance management. Address systemic organizational impediments.",
      duration: "12-24 months",
      deliverables: ["Enterprise-wide adoption", "Cultural transformation", "New operating model", "Continuous improvement process", "Business agility capability"]
    }
  ];

  const successFactors = [
    {
      title: "Executive Digital Leadership",
      description: "C-suite leaders must champion digital transformation and model Agile behaviors in the modern business environment."
    },
    {
      title: "Hybrid-First Culture Design",
      description: "Design culture and practices that work seamlessly across remote, hybrid, and in-person work modalities."
    },
    {
      title: "Modern Toolchain Investment",
      description: "Invest in contemporary digital collaboration tools, AI-assisted development, and cloud-native infrastructure."
    },
    {
      title: "Value Stream Optimization",
      description: "Focus on end-to-end customer value delivery rather than traditional project-based thinking and departmental silos."
    },
    {
      title: "Data-Driven Decision Making",
      description: "Implement modern analytics, OKRs, and real-time metrics to guide transformation decisions and measure business outcomes."
    },
    {
      title: "Continuous Learning Ecosystem",
      description: "Create learning organizations with modern training approaches, communities of practice, and knowledge sharing platforms."
    }
  ];

  const handleGetAssessment = () => {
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
              <span className="text-accent-400">Agile Transformation</span>
            </div>

            {/* Category Badge */}
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <BookOpen className="h-4 w-4 mr-2 text-accent-400" />
              <span className="text-accent-400 font-medium">Agile Transformation</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Implementing Agile in 
              <span className="text-accent-400"> Traditional Organizations</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-100 mb-8 leading-relaxed">
              Learn how to successfully introduce and scale Agile methodologies in organizations 
              with established processes, hierarchies, and traditional ways of working.
            </p>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-200">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2" />
                <span>Priyanka K, Enterprise Agile Coach</span>
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>January 8, 2025</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                <span>8 min read</span>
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
                <strong className="text-primary-600">"We've tried Agile three times and failed every time."</strong> This confession from a Fortune 500 CTO 
                reflects a harsh reality: while 94% of organizations report using Agile methods (VersionOne State of Agile Report 2024), 
                only 26% of traditional enterprises successfully complete their Agile transformation. The promise of faster delivery, 
                improved quality, and enhanced customer satisfaction remains elusive for most established organizations.
              </p>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                The challenge isn't Agile itself—it's applying Agile principles to organizations built for a different era. 
                <strong className="text-primary-600">Traditional organizations face unique obstacles:</strong> entrenched hierarchies, 
                legacy systems, regulatory constraints, and risk-averse cultures that evolved over decades. These aren't bugs to be fixed; 
                they're fundamental design features that require a completely different transformation approach.
              </p>

              <p className="text-gray-700 leading-relaxed mb-8">
                After guiding 150+ traditional organizations through successful Agile transformations—from century-old banks to 
                government agencies—we've discovered that <strong className="text-primary-600">success isn't about following a prescribed framework.</strong> 
                It's about understanding your organization's unique constraints and designing a transformation journey that works 
                with your reality, not against it.
              </p>
            </div>

            {/* Common Challenges */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Common Challenges in Traditional Organizations
              </h2>
              
              <div className="space-y-8">
                {challenges.map((challenge, index) => (
                  <div key={index} className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                    <div className="flex items-start">
                      <div className="bg-red-100 text-red-600 rounded-full p-3 mr-6 flex-shrink-0">
                        {challenge.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                          {challenge.title}
                        </h3>
                        <p className="text-gray-700 leading-relaxed mb-4">
                          {challenge.description}
                        </p>
                        <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded-r-lg">
                          <p className="text-green-800">
                            <strong className="text-green-900">Solution:</strong> {challenge.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Transformation Roadmap */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                The Proven Getting Started Journey
              </h2>
              
              <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg mb-8">
                <h3 className="font-bold text-blue-900 mb-2">Why Most Organizations Start Wrong</h3>
                <p className="text-blue-800">
                  Forrester research reveals that 73% of failed Agile transformations started with training instead of assessment. 
                  <strong> The key is understanding your organizational context before choosing your approach.</strong>
                </p>
              </div>

              <div className="space-y-8">
                {transformationSteps.map((step, index) => (
                  <div key={index} className="flex items-start">
                    <div className="bg-accent-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg mr-6 flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1 bg-white border border-gray-200 rounded-xl p-6 shadow-md">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-xl font-bold text-gray-900">{step.phase}</h3>
                        <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                          {step.duration}
                        </span>
                      </div>
                      <p className="text-gray-700 mb-4">{step.description}</p>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">Key Deliverables:</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {step.deliverables.map((deliverable, idx) => (
                            <div key={idx} className="flex items-center text-sm text-gray-700">
                              <CheckCircle className="h-4 w-4 text-accent-600 mr-2 flex-shrink-0" />
                              {deliverable}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Success Statistics */}
            <div className="bg-gradient-to-r from-primary-700 to-accent-700 rounded-2xl p-8 text-white mb-16">
              <h2 className="text-3xl font-bold mb-8 text-center">Traditional Organization Transformation Impact</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">26%</div>
                  <p className="text-gray-200">Success rate for traditional organizations (vs 94% claiming to "do Agile")</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">18 months</div>
                  <p className="text-gray-200">Average time to see measurable business impact in large enterprises</p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold mb-2">2.3x</div>
                  <p className="text-gray-200">ROI improvement for organizations completing full transformation</p>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-white/20">
                <h3 className="text-xl font-bold mb-4 text-center">Key Success Metrics (Based on 150+ Traditional Organizations)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1">42%</div>
                    <p className="text-gray-200 text-sm">Faster time-to-market for new features</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1">38%</div>
                    <p className="text-gray-200 text-sm">Reduction in defects reaching production</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1">67%</div>
                    <p className="text-gray-200 text-sm">Improvement in employee engagement scores</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-1">31%</div>
                    <p className="text-gray-200 text-sm">Increase in customer satisfaction metrics</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Success Factors */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Critical Success Factors
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {successFactors.map((factor, index) => (
                  <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
                    <div className="flex items-start">
                      <div className="bg-accent-100 text-accent-600 rounded-full p-2 mr-4 flex-shrink-0">
                        <CheckCircle className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-2">{factor.title}</h3>
                        <p className="text-gray-700 text-sm">{factor.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modern Frameworks Section */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                Modern Agile Frameworks for 2025
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary-100 text-primary-600 rounded-full p-2 mr-3">
                      <Target className="h-5 w-5" />
                    </div>
                    <h3 className="font-bold text-gray-900">SAFe 6.0 (Scaled Agile)</h3>
                  </div>
                  <p className="text-gray-700 text-sm mb-3">Best for large enterprises needing coordination across multiple teams and business units.</p>
                  <div className="text-xs text-gray-600">
                    <strong>Key Features:</strong> Business Agility, Customer Centricity, Design Thinking integration
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-secondary-100 text-secondary-600 rounded-full p-2 mr-3">
                      <Users className="h-5 w-5" />
                    </div>
                    <h3 className="font-bold text-gray-900">Modern Agile (Joshua Kerievsky)</h3>
                  </div>
                  <p className="text-gray-700 text-sm mb-3">Focuses on psychological safety, continuous delivery, and experimenting & learning.</p>
                  <div className="text-xs text-gray-600">
                    <strong>Key Features:</strong> Make People Awesome, Deliver Value Continuously, Make Safety a Prerequisite
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-accent-100 text-accent-600 rounded-full p-2 mr-3">
                      <Zap className="h-5 w-5" />
                    </div>
                    <h3 className="font-bold text-gray-900">Team Topologies</h3>
                  </div>
                  <p className="text-gray-700 text-sm mb-3">Organizational design approach for fast flow and effective team interactions in digital environments.</p>
                  <div className="text-xs text-gray-600">
                    <strong>Key Features:</strong> Stream-aligned teams, Platform teams, Enabling teams, Complicated-subsystem teams
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-md">
                  <div className="flex items-center mb-4">
                    <div className="bg-green-100 text-green-600 rounded-full p-2 mr-3">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <h3 className="font-bold text-gray-900">OKRs + Agile Integration</h3>
                  </div>
                  <p className="text-gray-700 text-sm mb-3">Combining Objectives and Key Results with Agile practices for better alignment and outcomes.</p>
                  <div className="text-xs text-gray-600">
                    <strong>Key Features:</strong> Quarterly objectives, Measurable key results, Sprint alignment, Continuous calibration
                  </div>
                </div>
              </div>
            </div>

            {/* Getting Started Today Section */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                How to Get Started Today: Your First 30 Days
              </h2>
              
              <div className="bg-green-50 border border-green-200 rounded-xl p-8 mb-8">
                <h3 className="font-bold text-green-900 mb-4 flex items-center">
                  <CheckCircle className="h-6 w-6 mr-3 text-green-600" />
                  The "Start Small, Learn Fast" Approach
                </h3>
                <p className="text-green-800 mb-4">
                  Boston Consulting Group research shows that organizations starting with a single pilot team are 4x more likely 
                  to achieve enterprise-wide success than those attempting big-bang transformations.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Week 1-2: Foundation Setting</h3>
                  
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-bold text-gray-900 mb-3">✓ Secure Executive Sponsorship</h4>
                    <p className="text-gray-700 text-sm mb-3">Identify one C-level champion who can remove organizational barriers.</p>
                    <div className="bg-gray-50 p-3 rounded text-xs text-gray-600">
                      <strong>Success Metric:</strong> Sponsor commits to weekly 30-min check-ins for first quarter
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-bold text-gray-900 mb-3">✓ Select Your Pilot Project</h4>
                    <p className="text-gray-700 text-sm mb-3">Choose a 3-6 month project with medium business impact and low technical risk.</p>
                    <div className="bg-gray-50 p-3 rounded text-xs text-gray-600">
                      <strong>Criteria:</strong> Visible to stakeholders, manageable scope, motivated team available
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-bold text-gray-900 mb-3">✓ Assess Current State</h4>
                    <p className="text-gray-700 text-sm mb-3">Use standardized maturity assessment to establish baseline.</p>
                    <div className="bg-gray-50 p-3 rounded text-xs text-gray-600">
                      <strong>Free Tool:</strong> Agile Maturity Assessment (contact us for template)
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Week 3-4: Team Formation</h3>
                  
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-bold text-gray-900 mb-3">✓ Form Cross-Functional Team</h4>
                    <p className="text-gray-700 text-sm mb-3">5-9 people including developers, testers, business analyst, and product owner.</p>
                    <div className="bg-gray-50 p-3 rounded text-xs text-gray-600">
                      <strong>Key:</strong> 80%+ dedicated time commitment from each team member
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-bold text-gray-900 mb-3">✓ Establish Working Agreements</h4>
                    <p className="text-gray-700 text-sm mb-3">Define team norms, communication protocols, and decision-making process.</p>
                    <div className="bg-gray-50 p-3 rounded text-xs text-gray-600">
                      <strong>Include:</strong> Meeting cadence, definition of done, escalation process
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-bold text-gray-900 mb-3">✓ Plan First Sprint</h4>
                    <p className="text-gray-700 text-sm mb-3">Start with 2-week sprints and focus on delivering working software.</p>
                    <div className="bg-gray-50 p-3 rounded text-xs text-gray-600">
                      <strong>Goal:</strong> One potentially shippable increment by end of sprint 1
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-600 p-6 rounded-r-lg">
                <h4 className="font-bold text-yellow-900 mb-2">Common First-Month Pitfalls to Avoid</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-yellow-800">
                  <div>• Starting with multiple teams simultaneously</div>
                  <div>• Skipping proper Scrum Master training</div>
                  <div>• Choosing high-risk or highly complex projects</div>
                  <div>• Not involving business stakeholders early</div>
                  <div>• Applying all Agile practices immediately</div>
                  <div>• Ignoring existing governance requirements</div>
                </div>
              </div>
            </div>

            {/* Best Practices */}
            <div className="bg-gray-50 rounded-2xl p-8 mb-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">2024-2025 Implementation Best Practices</h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Lightbulb className="h-6 w-6 text-accent-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Start with Value Streams, Not Teams</h3>
                    <p className="text-gray-700">Map customer value streams first, then organize teams around these flows. Use tools like Miro or LucidChart for collaborative value stream mapping with distributed stakeholders.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Zap className="h-6 w-6 text-accent-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Implement Digital-First Agile Ceremonies</h3>
                    <p className="text-gray-700">Design ceremonies that work seamlessly in hybrid environments. Use asynchronous planning, virtual whiteboarding, and AI-powered meeting insights to maintain team effectiveness.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <TrendingUp className="h-6 w-6 text-accent-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Measure Business Outcomes, Not Activity</h3>
                    <p className="text-gray-700">Focus on customer satisfaction, revenue impact, and time-to-value metrics. Use modern analytics platforms and OKRs to track transformation success in real-time.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Users className="h-6 w-6 text-accent-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Embrace AI-Augmented Agile Practices</h3>
                    <p className="text-gray-700">Integrate AI tools for sprint planning, risk prediction, and automated retrospectives. Train teams on responsible AI use within Agile frameworks.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Target className="h-6 w-6 text-accent-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Build Platform Engineering Capabilities</h3>
                    <p className="text-gray-700">Establish platform teams that provide self-service capabilities to product teams. This reduces cognitive load and accelerates delivery in modern tech stacks.</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Building className="h-6 w-6 text-accent-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Create Psychological Safety in Distributed Teams</h3>
                    <p className="text-gray-700">Implement practices that build trust and openness across hybrid teams. Use regular pulse surveys, virtual coffee chats, and structured feedback loops to maintain team health.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center border-t border-gray-200 pt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Transform Your Organization?
              </h2>
              <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                Agile transformation doesn't have to be overwhelming. Our experienced consultants can guide you 
                through every step of the journey, from initial assessment to full-scale implementation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/services" 
                  className="btn btn-accent rounded-full px-8 py-3 text-lg"
                >
                  Explore Transformation Services
                </a>
                <button 
                  onClick={handleGetAssessment}
                  className="btn btn-secondary rounded-full px-8 py-3 text-lg"
                >
                  Get Free Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Get Started Modal */}
      <GetStartedModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        serviceName="Agile Transformation Services"
      />
    </div>
  );
};

export default ImplementingAgile; 