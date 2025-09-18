import React, { useState, useRef, useEffect } from 'react';
import { Search, Filter, Calendar, User, ArrowRight, BookOpen, Tag, Clock, Download, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface Template {
  title: string;
  description: string;
  category: string;
  type: string;
  downloadUrl: string;
  fileSize: string;
  lastUpdated: string;
  author: string;
  tags: string[];
}

const AllTemplates: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

  // Template data
  const templates: Template[] = [
    {
      title: "Legal RAG Assistant Project Plan",
      description: "Comprehensive 6-month project plan for implementing a Legal RAG Assistant with LLM-specific adaptations. Includes 6 phases with 50+ detailed tasks, Azure infrastructure setup, and post-launch optimization strategies.",
      category: "AI & LLM Projects",
      type: "Excel",
      downloadUrl: "/templates/legal-rag-project-plan",
      fileSize: "125 KB",
      lastUpdated: "Jun 23, 2025",
      author: "Agilopedia Team",
      tags: ["LLM", "RAG", "Legal Tech", "Azure", "Project Planning"]
    },
    // Project Planning & Initiation Templates
    {
      title: "Project Charter Template",
      description: "Professional project charter template to define project scope, objectives, stakeholders, and high-level requirements with approval sections.",
      category: "Project Planning & Initiation",
      type: "Excel",
      downloadUrl: "/templates/project-charter",
      fileSize: "85 KB",
      lastUpdated: "Jun 28, 2025",
      author: "Agilopedia Team",
      tags: ["Project Charter", "Planning", "Stakeholders", "Objectives"]
    },
    {
      title: "Project Proposal Template",
      description: "Comprehensive proposal template with business justification, ROI analysis, timeline, and approval framework for securing project approval and stakeholder buy-in.",
      category: "Project Planning & Initiation",
      type: "Word",
      downloadUrl: "/templates/project-proposal",
      fileSize: "150 KB",
      lastUpdated: "Jun 15, 2025",
      author: "Agilopedia Team",
      tags: ["Project Proposal", "Business Case", "ROI", "Approval", "Financial Analysis"]
    },
    {
      title: "Business Case Template",
      description: "Detailed business case template with ROI analysis, cost-benefit breakdown, strategic alignment, and financial projections.",
      category: "Project Planning & Initiation",
      type: "Excel",
      downloadUrl: "/templates/business-case",
      fileSize: "110 KB",
      lastUpdated: "Jun 28, 2025",
      author: "Agilopedia Team",
      tags: ["Business Case", "ROI", "Financial Analysis", "Strategy"]
    },
    {
      title: "Stakeholder Analysis Matrix",
      description: "Comprehensive stakeholder mapping and analysis tool to identify, categorize, and analyze project stakeholders and their influence levels.",
      category: "Project Planning & Initiation",
      type: "Excel",
      downloadUrl: "/templates/stakeholder-analysis",
      fileSize: "75 KB",
      lastUpdated: "Jun 28, 2025",
      author: "Agilopedia Team",
      tags: ["Stakeholders", "Analysis", "Communication", "Influence"]
    },
    {
      title: "RACI Matrix Template",
      description: "Responsibility assignment matrix using RACI (Responsible, Accountable, Consulted, Informed) methodology for clear role definition.",
      category: "Project Planning & Initiation",
      type: "Excel",
      downloadUrl: "/templates/raci-matrix",
      fileSize: "65 KB",
      lastUpdated: "Jun 28, 2025",
      author: "Agilopedia Team",
      tags: ["RACI", "Responsibility", "Roles", "Accountability"]
    },
    {
      title: "Project Kickoff Template",
      description: "Professional PowerPoint template for project kickoff meetings with agenda, objectives, team introductions, and next steps.",
      category: "Project Planning & Initiation",
      type: "PowerPoint",
      downloadUrl: "/templates/project-kickoff",
      fileSize: "2.5 MB",
      lastUpdated: "Jun 28, 2025",
      author: "Agilopedia Team",
      tags: ["Kickoff", "Presentation", "Team", "Communication"]
    },
    
    // Scheduling & Roadmapping Templates
    {
      title: "Work Breakdown Structure (WBS)",
      description: "Hierarchical decomposition template for breaking down project work into manageable components with effort estimation and resource allocation tracking.",
      category: "Scheduling & Roadmapping",
      type: "Excel",
      downloadUrl: "/templates/work-breakdown-structure",
      fileSize: "95 KB",
      lastUpdated: "Jun 28, 2025",
      author: "Agilopedia Team",
      tags: ["WBS", "Task Breakdown", "Estimation", "Hierarchy", "Resource Planning"]
    },
    {
      title: "Project Timeline (Gantt Style)",
      description: "Comprehensive Gantt chart template with visual timeline, dependencies, critical path analysis, and resource timeline management for effective scheduling.",
      category: "Scheduling & Roadmapping",
      type: "Excel + PowerPoint",
      downloadUrl: "/templates/project-timeline",
      fileSize: "110 KB + 2.5 MB",
      lastUpdated: "Jun 28, 2025",
      author: "Agilopedia Team",
      tags: ["Gantt Chart", "Timeline", "Dependencies", "Critical Path", "Resource Management"]
    },
    {
      title: "Milestone Tracker",
      description: "Track key project milestones, deliverables, and completion status with progress indicators, timeline management, and stakeholder approval tracking.",
      category: "Scheduling & Roadmapping",
      type: "Excel",
      downloadUrl: "/templates/milestone-tracker",
      fileSize: "120 KB",
      lastUpdated: "Jun 12, 2025",
      author: "Agilopedia Team",
      tags: ["Milestones", "Deliverables", "Progress", "Tracking", "Timeline"]
    },
    {
      title: "Project Roadmap",
      description: "High-level visual roadmap template showing major phases, strategic objectives, and key deliverables over time.",
      category: "Scheduling & Roadmapping",
      type: "Excel",
      downloadUrl: "/templates/project-roadmap",
      fileSize: "140 KB",
      lastUpdated: "Jun 12, 2025",
      author: "Agilopedia Team",
      tags: ["Roadmap", "Strategy", "Phases", "Vision", "Timeline"]
    },
    {
      title: "Dependency Map",
      description: "Visualize and manage project dependencies and their relationships with impact analysis and mitigation strategies.",
      category: "Scheduling & Roadmapping",
      type: "Excel",
      downloadUrl: "/templates/dependency-map",
      fileSize: "125 KB",
      lastUpdated: "May 20, 2025",
      author: "Agilopedia Team",
      tags: ["Dependencies", "Relationships", "Risk", "Analysis", "Critical Path"]
    },
    {
      title: "Release Planning Template",
      description: "Plan and track releases across development, UAT, and production environments with deployment checklists.",
      category: "Scheduling & Roadmapping",
      type: "Excel",
      downloadUrl: "/templates/release-planning",
      fileSize: "160 KB",
      lastUpdated: "May 01, 2025",
      author: "Agilopedia Team",
      tags: ["Release Planning", "Deployment", "UAT", "Production", "DevOps"]
    },

    // Execution & Tracking Templates
    {
      title: "Sprint Planning Board (Agile)",
      description: "Agile sprint planning template with user stories, tasks, capacity planning, and velocity tracking for Scrum teams.",
      category: "Execution & Tracking",
      type: "Excel",
      downloadUrl: "/templates/sprint-planning-board",
      fileSize: "100 KB",
      lastUpdated: "Jun 28, 2025",
      author: "Agilopedia Team",
      tags: ["Agile", "Sprint", "Scrum", "User Stories", "Velocity"]
    },
    {
      title: "Task Tracker / Kanban Board",
      description: "Visual task management board with To Do, In Progress, and Done columns, including priority and assignment tracking.",
      category: "Task & Team Management",
      type: "Excel",
      downloadUrl: "/templates/task-tracker",
      fileSize: "145 KB",
      lastUpdated: "May 05, 2025",
      author: "Agilopedia Team",
      tags: ["Kanban", "Tasks", "Agile", "Workflow", "Team Management"]
    },
    {
      title: "Daily Standup Notes",
      description: "Structured template for daily standup meetings and progress tracking with blockers and action items.",
      category: "Execution & Tracking",
      type: "Excel",
      downloadUrl: "/templates/daily-standup",
      fileSize: "130 KB",
      lastUpdated: "May 01, 2025",
      author: "Agilopedia Team",
      tags: ["Daily Standup", "Scrum", "Progress", "Blockers", "Team Communication"]
    },
    {
      title: "Issue & Risk Log",
      description: "Comprehensive tracking of project issues, risks, and mitigation strategies with severity levels and ownership.",
      category: "Execution & Tracking",
      type: "Excel",
      downloadUrl: "/templates/issue-risk-log",
      fileSize: "165 KB",
      lastUpdated: "May 03, 2025",
      author: "Agilopedia Team",
      tags: ["Issues", "Risks", "Mitigation", "Tracking", "Risk Management"]
    },
    {
      title: "Change Request Tracker",
      description: "Manage and track project scope changes with approval workflow, impact analysis, and cost implications.",
      category: "Execution & Tracking",
      type: "Excel",
      downloadUrl: "/templates/change-request-tracker",
      fileSize: "185 KB",
      lastUpdated: "May 17, 2025",
      author: "Agilopedia Team",
      tags: ["Change Requests", "Scope", "Approval", "Impact Analysis", "Change Control"]
    },
    {
      title: "Meeting Notes & Action Items",
      description: "Structured meeting notes template with action items, owners, due dates, and follow-up tracking.",
      category: "Execution & Tracking",
      type: "Excel",
      downloadUrl: "/templates/meeting-notes",
      fileSize: "175 KB",
      lastUpdated: "Jun 19, 2025",
      author: "Agilopedia Team",
      tags: ["Meeting Notes", "Action Items", "Follow-up", "Tracking", "Team Collaboration"]
    },

    // Monitoring & Reporting Templates
    {
      title: "Project Status Report",
      description: "Weekly/bi-weekly status reporting template with progress indicators, issues, risks, and next steps summary.",
      category: "Monitoring & Reporting",
      type: "Excel",
      downloadUrl: "/templates/project-status-report",
      fileSize: "195 KB",
      lastUpdated: "May 01, 2025",
      author: "Agilopedia Team",
      tags: ["Status Report", "Progress", "Executive Summary", "KPIs"]
    },
    {
      title: "Project Health Dashboard",
      description: "Visual dashboard with traffic light indicators and key performance metrics for quick project health assessment.",
      category: "Monitoring & Reporting",
      type: "Excel",
      downloadUrl: "/templates/project-health-dashboard",
      fileSize: "210 KB",
      lastUpdated: "May 02, 2025",
      author: "Agilopedia Team",
      tags: ["Dashboard", "Health Check", "KPIs", "Visual Reporting"]
    },
    {
      title: "Resource Utilization Tracker",
      description: "Track team member allocation, capacity, and utilization rates with workload balancing and forecasting for optimal resource management.",
      category: "Monitoring & Reporting",
      type: "Excel",
      downloadUrl: "/templates/resource-utilization-tracker",
      fileSize: "225 KB",
      lastUpdated: "May 20, 2025",
      author: "Agilopedia Team",
      tags: ["Resource Management", "Utilization", "Capacity", "Workload", "Forecasting"]
    },
    {
      title: "Budget Tracker / Burn Rate",
      description: "Financial tracking template with budget vs. actual spending, burn rate analysis, and cost forecasting for comprehensive budget management.",
      category: "Monitoring & Reporting",
      type: "Excel",
      downloadUrl: "/templates/budget-tracker",
      fileSize: "240 KB",
      lastUpdated: "May 02, 2025",
      author: "Agilopedia Team",
      tags: ["Budget", "Financial Tracking", "Burn Rate", "Cost Management", "Forecasting"]
    },
    {
      title: "RAID Log",
      description: "Comprehensive RAID log for tracking Risks, Assumptions, Issues, and Dependencies with action plans and resolution strategies.",
      category: "Monitoring & Reporting",
      type: "Excel",
      downloadUrl: "/templates/raid-log",
      fileSize: "280 KB",
      lastUpdated: "Jun 21, 2025",
      author: "Agilopedia Team",
      tags: ["RAID", "Risks", "Issues", "Dependencies", "Assumptions", "Action Plans"]
    },

    // Quality & Delivery Templates
    {
      title: "Acceptance Criteria Template",
      description: "Define clear acceptance criteria for user stories and requirements with given-when-then format and test scenarios for comprehensive requirement management.",
      category: "Quality & Delivery",
      type: "Excel",
      downloadUrl: "/templates/acceptance-criteria",
      fileSize: "265 KB",
      lastUpdated: "Jun 18, 2025",
      author: "Agilopedia Team",
      tags: ["Acceptance Criteria", "User Stories", "Testing", "Requirements", "Given-When-Then"]
    },
    {
      title: "Test Plan / UAT Tracker",
      description: "Comprehensive testing plan with user acceptance testing tracking, test cases, and defect management for quality assurance.",
      category: "Quality & Delivery",
      type: "Excel",
      downloadUrl: "/templates/test-plan-uat-tracker",
      fileSize: "315 KB",
      lastUpdated: "May 15, 2025",
      author: "Agilopedia Team",
      tags: ["Test Plan", "UAT", "Test Cases", "Quality Assurance", "Defect Management"]
    },
    {
      title: "Defect Log",
      description: "Track bugs, defects, and their resolution status throughout the project lifecycle with severity classification and resolution tracking.",
      category: "Quality & Delivery",
      type: "Excel",
      downloadUrl: "/templates/defect-log",
      fileSize: "250 KB",
      lastUpdated: "May 15, 2025",
      author: "Agilopedia Team",
      tags: ["Defects", "Bug Tracking", "Quality", "Resolution", "Severity Classification"]
    },
    {
      title: "Go/No-Go Checklist",
      description: "Decision framework for release readiness and deployment approval with comprehensive readiness criteria specifically designed for LLM/Gen AI projects.",
      category: "Quality & Delivery",
      type: "Excel",
      downloadUrl: "/templates/go-no-go-checklist",
      fileSize: "95 KB",
      lastUpdated: "Jun 28, 2025",
      author: "Agilopedia Team",
      tags: ["Go/No-Go", "Release", "Deployment", "Readiness", "LLM", "AI"]
    },
    {
      title: "Release Notes Template",
      description: "Professional release notes template for communicating changes, updates, and new features to stakeholders with AI-specific sections and performance metrics.",
      category: "Quality & Delivery",
      type: "Word",
      downloadUrl: "/templates/release-notes",
      fileSize: "75 KB",
      lastUpdated: "Jun 28, 2025",
      author: "Agilopedia Team",
      tags: ["Release Notes", "Communication", "Features", "Updates", "AI", "LLM"]
    }
  ];

  const categories = [...new Set(templates.map(template => template.category))];
  const types = [...new Set(templates.map(template => template.type))];

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory ? template.category === selectedCategory : true;
    const matchesType = selectedType ? template.type === selectedType : true;
    return matchesSearch && matchesCategory && matchesType;
  }).sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
    if (sortBy === 'oldest') return new Date(a.lastUpdated).getTime() - new Date(b.lastUpdated).getTime();
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    return 0;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedType('');
    setSortBy('newest');
  };

  const handleDownload = (template: Template) => {
    if (template.downloadUrl === "#" || template.fileSize === "Coming Soon") {
      // Don't allow downloading of coming soon templates
      return;
    }
    
    if (template.type === 'Excel' || template.type === 'PowerPoint' || template.type === 'Word') {
      // For all template types, navigate to the interactive component
      navigate(template.downloadUrl);
    } else {
      // For other types, direct download or navigation
      window.location.href = template.downloadUrl;
    }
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
              <FileText className="h-5 w-5 mr-2 text-accent-400" />
              <span className="text-accent-400 font-medium">Resource Hub</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Project 
              <span className="text-accent-400"> Templates</span>
            </h1>
            <p className="text-xl text-gray-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Ready-to-use project management templates designed for agile teams. Download 
              comprehensive project plans, frameworks, and best-practice documents.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 text-center">
                <div className="text-2xl font-bold">{templates.length}</div>
                <div className="text-sm text-gray-200">Templates</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 text-center">
                <div className="text-2xl font-bold">{categories.length}</div>
                <div className="text-sm text-gray-200">Categories</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 text-center">
                <div className="text-2xl font-bold">Free</div>
                <div className="text-sm text-gray-200">Download</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="section bg-gray-50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search templates..."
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
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                {/* Type Filter */}
                <div className="relative">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 appearance-none"
                  >
                    <option value="">All Types</option>
                    {types.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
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

              {/* Active Filters & Clear */}
              {(searchTerm || selectedCategory || selectedType) && (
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
                  {selectedType && (
                    <span className="inline-flex items-center bg-secondary-100 text-secondary-700 px-3 py-1 rounded-full text-sm">
                      {selectedType}
                    </span>
                  )}
                  <button
                    onClick={clearFilters}
                    className="text-sm text-gray-500 hover:text-gray-700 underline ml-auto"
                  >
                    Clear all filters
                  </button>
                </div>
              )}

              {/* Results Count */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  Showing <span className="font-semibold text-gray-900">{filteredTemplates.length}</span> of{' '}
                  <span className="font-semibold text-gray-900">{templates.length}</span> templates
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Templates Grid */}
      <section className="section bg-white">
        <div className="container">
          {filteredTemplates.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {filteredTemplates.map((template, index) => (
                <article 
                  key={`${template.title}-${index}`} 
                  className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 ${
                    template.downloadUrl === "#" || template.fileSize === "Coming Soon" 
                      ? "opacity-75 cursor-not-allowed" 
                      : "cursor-pointer"
                  }`}
                  onClick={() => handleDownload(template)}
                >
                  {/* Content */}
                  <div className="p-6">
                    {/* Category and Type Badges */}
                    <div className="flex items-center justify-between mb-4 gap-2">
                      <span className="bg-accent-600 text-white px-2 py-1 rounded-full text-xs font-medium flex-shrink-0 max-w-[60%] text-center leading-tight">
                        {template.category}
                      </span>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <span className="bg-primary-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                          {template.type}
                        </span>
                        {(template.downloadUrl === "#" || template.fileSize === "Coming Soon") && (
                          <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                            Coming Soon
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Meta Info */}
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <div className="flex items-center mr-4">
                        <User className="h-4 w-4 mr-1" />
                        {template.author}
                      </div>
                      <div className="flex items-center mr-4">
                        <Calendar className="h-4 w-4 mr-1" />
                        {template.lastUpdated}
                      </div>
                      <div className="flex items-center">
                        <Download className="h-4 w-4 mr-1" />
                        {template.fileSize}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className={`text-xl font-bold text-gray-900 mb-3 line-clamp-2 transition-colors ${
                      template.downloadUrl === "#" || template.fileSize === "Coming Soon" 
                        ? "text-gray-600" 
                        : "group-hover:text-accent-600"
                    }`}>
                      {template.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 mb-4 line-clamp-4 leading-relaxed">
                      {template.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {template.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span 
                          key={tagIndex}
                          className={`inline-flex items-center px-2 py-1 rounded text-xs ${
                            tag === "Coming Soon" 
                              ? "bg-orange-100 text-orange-700" 
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          <Tag className="h-3 w-3 mr-1" />
                          {tag}
                        </span>
                      ))}
                      {template.tags.length > 3 && (
                        <span className="inline-flex items-center bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          +{template.tags.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Click Indicator */}
                    <div className={`flex items-center justify-center font-medium transition-colors ${
                      template.downloadUrl === "#" || template.fileSize === "Coming Soon"
                        ? "text-gray-400"
                        : "text-accent-600 group-hover:text-accent-700"
                    }`}>
                      <FileText className={`mr-2 h-4 w-4 ${
                        template.downloadUrl === "#" || template.fileSize === "Coming Soon"
                          ? ""
                          : "group-hover:animate-bounce"
                      }`} />
                      <span>
                        {template.downloadUrl === "#" || template.fileSize === "Coming Soon"
                          ? "Coming Soon"
                          : "Click to View Template"
                        }
                      </span>
                      {!(template.downloadUrl === "#" || template.fileSize === "Coming Soon") && (
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            /* No Results */
            <div className="text-center py-16">
              <div className="bg-gray-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No Templates Found</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                We couldn't find any templates matching your search criteria. Try adjusting your filters or search terms.
              </p>
              <button
                onClick={clearFilters}
                className="btn btn-accent rounded-full px-6 py-3"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-gradient-to-r from-primary-700 to-accent-700 text-white">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Need a Custom Template?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Our team can create tailored project templates for your specific needs and industry requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn btn-accent bg-white text-primary-700 hover:bg-gray-100 rounded-full px-8 py-3 font-semibold">
                Request Custom Template
              </button>
              <a 
                href="/blog/all-articles" 
                className="btn border-2 border-white text-white hover:bg-white hover:text-primary-700 rounded-full px-8 py-3 font-semibold transition-colors"
              >
                Read Our Guides
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AllTemplates; 