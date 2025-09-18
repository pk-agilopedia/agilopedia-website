import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface ProjectTask {
  activity: string;
  plannedStart: string;
  plannedEnd: string;
  actualStart: string;
  actualEnd: string;
  owner: string;
  status: 'Not Started' | 'In Progress' | 'Completed';
  comments: string;
  isPhase?: boolean;
}

const LegalRagProjectPlan: React.FC = () => {
  const [tasks, setTasks] = useState<ProjectTask[]>([]);
  const [selectedPhase, setSelectedPhase] = useState<string>('all');
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize project data
    const projectData: ProjectTask[] = [
      // Phase 1: Requirements & Planning (4 weeks)
      {
        activity: "PHASE 1: REQUIREMENTS & PLANNING",
        plannedStart: "2025-01-06",
        plannedEnd: "2025-01-31",
        actualStart: "",
        actualEnd: "",
        owner: "Project Manager",
        status: "Not Started",
        comments: "Foundation phase with LLM-specific planning",
        isPhase: true
      },
      {
        activity: "Stakeholder alignment & use case definition workshop",
        plannedStart: "2025-01-06",
        plannedEnd: "2025-01-08",
        actualStart: "",
        actualEnd: "",
        owner: "Product Owner",
        status: "Not Started",
        comments: "Define legal query categories, expected outputs"
      },
      {
        activity: "Document repository audit & data quality assessment",
        plannedStart: "2025-01-07",
        plannedEnd: "2025-01-10",
        actualStart: "",
        actualEnd: "",
        owner: "Data Engineer",
        status: "Not Started",
        comments: "Assess PDF quality, OCR needs, document types"
      },
      {
        activity: "LLM feasibility study & model selection",
        plannedStart: "2025-01-09",
        plannedEnd: "2025-01-13",
        actualStart: "",
        actualEnd: "",
        owner: "AI Architect",
        status: "Not Started",
        comments: "Compare Azure OpenAI models, test with sample docs"
      },
      {
        activity: "Security & compliance requirements gathering",
        plannedStart: "2025-01-10",
        plannedEnd: "2025-01-14",
        actualStart: "",
        actualEnd: "",
        owner: "Security Lead",
        status: "Not Started",
        comments: "Data residency, RBAC, audit trails"
      },
      {
        activity: "Define success metrics & evaluation criteria",
        plannedStart: "2025-01-13",
        plannedEnd: "2025-01-15",
        actualStart: "",
        actualEnd: "",
        owner: "Product Owner",
        status: "Not Started",
        comments: "Accuracy targets, response time SLAs, hallucination thresholds"
      },
      {
        activity: "Technical architecture design",
        plannedStart: "2025-01-14",
        plannedEnd: "2025-01-20",
        actualStart: "",
        actualEnd: "",
        owner: "Solution Architect",
        status: "Not Started",
        comments: "Azure services selection, RAG pipeline design"
      },
      {
        activity: "Prompt engineering strategy & templates",
        plannedStart: "2025-01-16",
        plannedEnd: "2025-01-22",
        actualStart: "",
        actualEnd: "",
        owner: "AI Engineer",
        status: "Not Started",
        comments: "System prompts, role-based variations, fallback logic"
      },
      
      // Phase 2: Infrastructure & Data Pipeline (3 weeks)
      {
        activity: "PHASE 2: INFRASTRUCTURE & DATA PIPELINE",
        plannedStart: "2025-02-03",
        plannedEnd: "2025-02-21",
        actualStart: "",
        actualEnd: "",
        owner: "DevOps Engineer",
        status: "Not Started",
        comments: "Azure infrastructure & data processing setup",
        isPhase: true
      },
      {
        activity: "Azure environment setup & resource provisioning",
        plannedStart: "2025-02-03",
        plannedEnd: "2025-02-05",
        actualStart: "",
        actualEnd: "",
        owner: "DevOps Engineer",
        status: "Not Started",
        comments: "Azure OpenAI, Cognitive Search, App Service, Key Vault"
      },
      {
        activity: "Document ingestion pipeline development",
        plannedStart: "2025-02-04",
        plannedEnd: "2025-02-10",
        actualStart: "",
        actualEnd: "",
        owner: "Data Engineer",
        status: "Not Started",
        comments: "PDF processing, OCR integration, metadata extraction"
      },
      {
        activity: "Vector database setup & configuration",
        plannedStart: "2025-02-06",
        plannedEnd: "2025-02-12",
        actualStart: "",
        actualEnd: "",
        owner: "Data Engineer",
        status: "Not Started",
        comments: "Azure Cognitive Search vector indexing"
      },
      {
        activity: "Embedding generation pipeline",
        plannedStart: "2025-02-10",
        plannedEnd: "2025-02-14",
        actualStart: "",
        actualEnd: "",
        owner: "AI Engineer",
        status: "Not Started",
        comments: "Chunking strategy, embedding model integration"
      },
      {
        activity: "Data security implementation",
        plannedStart: "2025-02-12",
        plannedEnd: "2025-02-18",
        actualStart: "",
        actualEnd: "",
        owner: "Security Engineer",
        status: "Not Started",
        comments: "Encryption at rest/transit, access controls"
      },
      {
        activity: "Initial data load & validation",
        plannedStart: "2025-02-17",
        plannedEnd: "2025-02-21",
        actualStart: "",
        actualEnd: "",
        owner: "Data Engineer",
        status: "Not Started",
        comments: "Load sample documents, validate search quality"
      },

      // Phase 3: RAG System Development (4 weeks)
      {
        activity: "PHASE 3: RAG SYSTEM DEVELOPMENT",
        plannedStart: "2025-02-24",
        plannedEnd: "2025-03-21",
        actualStart: "",
        actualEnd: "",
        owner: "Lead Developer",
        status: "Not Started",
        comments: "Core RAG functionality implementation",
        isPhase: true
      },
      {
        activity: "Retrieval system implementation",
        plannedStart: "2025-02-24",
        plannedEnd: "2025-03-03",
        actualStart: "",
        actualEnd: "",
        owner: "Backend Developer",
        status: "Not Started",
        comments: "Hybrid search, re-ranking, relevance scoring"
      },
      {
        activity: "LLM integration & prompt optimization",
        plannedStart: "2025-02-26",
        plannedEnd: "2025-03-05",
        actualStart: "",
        actualEnd: "",
        owner: "AI Engineer",
        status: "Not Started",
        comments: "Azure OpenAI integration, context window management"
      },
      {
        activity: "Response generation & formatting",
        plannedStart: "2025-03-03",
        plannedEnd: "2025-03-07",
        actualStart: "",
        actualEnd: "",
        owner: "Backend Developer",
        status: "Not Started",
        comments: "Citation generation, response structuring"
      },
      {
        activity: "Hallucination detection & mitigation",
        plannedStart: "2025-03-05",
        plannedEnd: "2025-03-12",
        actualStart: "",
        actualEnd: "",
        owner: "AI Engineer",
        status: "Not Started",
        comments: "Confidence scoring, source verification"
      },
      {
        activity: "Query understanding & intent classification",
        plannedStart: "2025-03-07",
        plannedEnd: "2025-03-14",
        actualStart: "",
        actualEnd: "",
        owner: "AI Engineer",
        status: "Not Started",
        comments: "Legal domain NLP, query routing"
      },
      {
        activity: "API development & documentation",
        plannedStart: "2025-03-10",
        plannedEnd: "2025-03-17",
        actualStart: "",
        actualEnd: "",
        owner: "Backend Developer",
        status: "Not Started",
        comments: "REST APIs, OpenAPI spec, rate limiting"
      },
      {
        activity: "Initial RAG system testing",
        plannedStart: "2025-03-17",
        plannedEnd: "2025-03-21",
        actualStart: "",
        actualEnd: "",
        owner: "QA Engineer",
        status: "Not Started",
        comments: "Unit tests, integration tests, accuracy validation"
      },

      // Phase 4: Frontend Development (3 weeks)
      {
        activity: "PHASE 4: FRONTEND DEVELOPMENT",
        plannedStart: "2025-03-24",
        plannedEnd: "2025-04-11",
        actualStart: "",
        actualEnd: "",
        owner: "Frontend Lead",
        status: "Not Started",
        comments: "User interface & experience implementation",
        isPhase: true
      },
      {
        activity: "React application setup & architecture",
        plannedStart: "2025-03-24",
        plannedEnd: "2025-03-26",
        actualStart: "",
        actualEnd: "",
        owner: "Frontend Developer",
        status: "Not Started",
        comments: "TypeScript, component library, routing"
      },
      {
        activity: "Chat interface development",
        plannedStart: "2025-03-26",
        plannedEnd: "2025-04-02",
        actualStart: "",
        actualEnd: "",
        owner: "Frontend Developer",
        status: "Not Started",
        comments: "Real-time chat, message history, typing indicators"
      },
      {
        activity: "Document viewer & citation display",
        plannedStart: "2025-03-28",
        plannedEnd: "2025-04-04",
        actualStart: "",
        actualEnd: "",
        owner: "Frontend Developer",
        status: "Not Started",
        comments: "PDF viewer, highlighting, source links"
      },
      {
        activity: "Search & filtering capabilities",
        plannedStart: "2025-04-02",
        plannedEnd: "2025-04-07",
        actualStart: "",
        actualEnd: "",
        owner: "Frontend Developer",
        status: "Not Started",
        comments: "Advanced search, filters, saved queries"
      },
      {
        activity: "User authentication & authorization",
        plannedStart: "2025-04-04",
        plannedEnd: "2025-04-09",
        actualStart: "",
        actualEnd: "",
        owner: "Frontend Developer",
        status: "Not Started",
        comments: "Azure AD integration, role-based access"
      },
      {
        activity: "Responsive design & accessibility",
        plannedStart: "2025-04-07",
        plannedEnd: "2025-04-11",
        actualStart: "",
        actualEnd: "",
        owner: "UI/UX Designer",
        status: "Not Started",
        comments: "Mobile optimization, WCAG compliance"
      },

      // Phase 5: Testing & Optimization (3 weeks)
      {
        activity: "PHASE 5: TESTING & OPTIMIZATION",
        plannedStart: "2025-04-14",
        plannedEnd: "2025-05-02",
        actualStart: "",
        actualEnd: "",
        owner: "QA Lead",
        status: "Not Started",
        comments: "Comprehensive testing & performance tuning",
        isPhase: true
      },
      {
        activity: "End-to-end system testing",
        plannedStart: "2025-04-14",
        plannedEnd: "2025-04-18",
        actualStart: "",
        actualEnd: "",
        owner: "QA Engineer",
        status: "Not Started",
        comments: "Full workflow testing, edge cases"
      },
      {
        activity: "Performance optimization",
        plannedStart: "2025-04-16",
        plannedEnd: "2025-04-23",
        actualStart: "",
        actualEnd: "",
        owner: "Performance Engineer",
        status: "Not Started",
        comments: "Response time optimization, caching strategy"
      },
      {
        activity: "Security penetration testing",
        plannedStart: "2025-04-18",
        plannedEnd: "2025-04-25",
        actualStart: "",
        actualEnd: "",
        owner: "Security Tester",
        status: "Not Started",
        comments: "Vulnerability assessment, security audit"
      },
      {
        activity: "User acceptance testing (UAT)",
        plannedStart: "2025-04-21",
        plannedEnd: "2025-04-30",
        actualStart: "",
        actualEnd: "",
        owner: "Business Users",
        status: "Not Started",
        comments: "Legal team validation, feedback collection"
      },
      {
        activity: "LLM accuracy evaluation & tuning",
        plannedStart: "2025-04-23",
        plannedEnd: "2025-05-02",
        actualStart: "",
        actualEnd: "",
        owner: "AI Engineer",
        status: "Not Started",
        comments: "Benchmark testing, prompt refinement"
      },

      // Phase 6: Deployment & Post-Launch (2 weeks)
      {
        activity: "PHASE 6: DEPLOYMENT & POST-LAUNCH",
        plannedStart: "2025-05-05",
        plannedEnd: "2025-05-16",
        actualStart: "",
        actualEnd: "",
        owner: "DevOps Lead",
        status: "Not Started",
        comments: "Production deployment & stabilization",
        isPhase: true
      },
      {
        activity: "Production environment setup",
        plannedStart: "2025-05-05",
        plannedEnd: "2025-05-07",
        actualStart: "",
        actualEnd: "",
        owner: "DevOps Engineer",
        status: "Not Started",
        comments: "Prod Azure resources, monitoring setup"
      },
      {
        activity: "Deployment automation & CI/CD",
        plannedStart: "2025-05-06",
        plannedEnd: "2025-05-09",
        actualStart: "",
        actualEnd: "",
        owner: "DevOps Engineer",
        status: "Not Started",
        comments: "Azure DevOps pipelines, automated testing"
      },
      {
        activity: "Production data migration",
        plannedStart: "2025-05-08",
        plannedEnd: "2025-05-12",
        actualStart: "",
        actualEnd: "",
        owner: "Data Engineer",
        status: "Not Started",
        comments: "Full document corpus migration, validation"
      },
      {
        activity: "User training & documentation",
        plannedStart: "2025-05-09",
        plannedEnd: "2025-05-14",
        actualStart: "",
        actualEnd: "",
        owner: "Training Specialist",
        status: "Not Started",
        comments: "User guides, video tutorials, support materials"
      },
      {
        activity: "Go-live & monitoring",
        plannedStart: "2025-05-12",
        plannedEnd: "2025-05-16",
        actualStart: "",
        actualEnd: "",
        owner: "Project Manager",
        status: "Not Started",
        comments: "Phased rollout, performance monitoring"
      },
      {
        activity: "Post-launch support & optimization",
        plannedStart: "2025-05-14",
        plannedEnd: "2025-05-16",
        actualStart: "",
        actualEnd: "",
        owner: "Support Team",
        status: "Not Started",
        comments: "Issue resolution, usage analytics, improvements"
      }
    ];

    setTasks(projectData);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'In Progress':
        return <Clock className="h-4 w-4 text-accent-600" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'text-green-600 font-semibold';
      case 'In Progress':
        return 'text-accent-600 font-semibold';
      default:
        return 'text-gray-500';
    }
  };

  const getOwnerColor = (owner: string) => {
    if (owner.includes('Developer') || owner.includes('Engineer')) return 'text-primary-600';
    if (owner.includes('Architect')) return 'text-purple-600';
    if (owner.includes('Legal') || owner.includes('Security')) return 'text-red-600';
    if (owner.includes('Manager') || owner.includes('Lead')) return 'text-accent-600';
    return 'text-gray-700';
  };

  const phases = ['all', 'Phase 1', 'Phase 2', 'Phase 3', 'Phase 4', 'Phase 5', 'Phase 6'];

  const filteredTasks = selectedPhase === 'all' 
    ? tasks 
    : tasks.filter(task => task.activity.includes(selectedPhase.toUpperCase()) || 
                          (selectedPhase !== 'all' && !task.isPhase && 
                           tasks.findIndex(t => t.activity.includes(selectedPhase.toUpperCase()) && t.isPhase) < 
                           tasks.findIndex(t => t === task) &&
                           tasks.findIndex(t => t.isPhase && tasks.indexOf(t) > tasks.indexOf(task)) > tasks.findIndex(t => t === task)));

  const downloadExcel = () => {
    // Prepare data for Excel export
    const excelData = tasks.map(task => ({
      'Activity': task.activity,
      'Planned Start': task.plannedStart,
      'Planned End': task.plannedEnd,
      'Actual Start': task.actualStart || '',
      'Actual End': task.actualEnd || '',
      'Owner': task.owner,
      'Status': task.status,
      'Comments': task.comments,
      'Phase': task.isPhase ? 'Yes' : 'No'
    }));

    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(excelData);

    // Set column widths
    const columnWidths = [
      { wch: 50 }, // Activity
      { wch: 12 }, // Planned Start
      { wch: 12 }, // Planned End
      { wch: 12 }, // Actual Start
      { wch: 12 }, // Actual End
      { wch: 18 }, // Owner
      { wch: 12 }, // Status
      { wch: 40 }, // Comments
      { wch: 8 }   // Phase
    ];
    worksheet['!cols'] = columnWidths;

    // Add project information sheet
    const projectInfo = [
      ['Project', 'Legal Case Intelligence Assistant with RAG'],
      ['Tech Stack', 'Python Backend, React Frontend, Azure'],
      ['Duration', '6 months (Jan 2025 - Jun 2025)'],
      ['Methodology', 'Agile with LLM-specific adaptations'],
      ['Total Tasks', tasks.length.toString()],
      ['Phases', '6'],
      ['Generated', new Date().toLocaleDateString()]
    ];

    const projectInfoSheet = XLSX.utils.aoa_to_sheet(projectInfo);
    projectInfoSheet['!cols'] = [{ wch: 15 }, { wch: 50 }];

    // Add sheets to workbook
    XLSX.utils.book_append_sheet(workbook, projectInfoSheet, 'Project Info');
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Project Plan');

    // Generate and download file
    const fileName = 'Legal_RAG_Assistant_Project_Plan.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-700 via-primary-600 to-accent-600 text-white py-20 pt-32">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            {/* Back Navigation */}
            <button 
              onClick={() => navigate('/templates')}
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Templates
            </button>

            <div className="flex items-center justify-between mb-8">
              <div className="flex-1">
                <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                  <FileText className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Interactive Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Legal RAG Assistant
                  <span className="text-accent-400"> Project Plan</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Comprehensive 6-month project plan for implementing a Legal Case Intelligence Assistant using 
                  Retrieval-Augmented Generation (RAG) with Azure AI services.
                </p>
                
                {/* Project Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Project</div>
                    <div className="text-white">Legal Case Intelligence Assistant with RAG</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Tech Stack</div>
                    <div className="text-white">Python Backend, React Frontend, Azure</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Duration</div>
                    <div className="text-white">6 months (Jan 2025 - Jun 2025)</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Methodology</div>
                    <div className="text-white">Agile with LLM-specific adaptations</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <FileText className="h-32 w-32 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            
            {/* Controls */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <label className="text-sm font-semibold text-gray-700">Filter by Phase:</label>
                  <select 
                    value={selectedPhase}
                    onChange={(e) => setSelectedPhase(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-accent-500 focus:border-accent-500 bg-white transition-colors"
                  >
                    {phases.map(phase => (
                      <option key={phase} value={phase}>
                        {phase === 'all' ? 'All Phases' : phase}
                      </option>
                    ))}
                  </select>
                </div>
                <button 
                  onClick={downloadExcel}
                  className="btn btn-accent rounded-xl px-6 py-3 font-semibold flex items-center gap-2 hover:shadow-lg transition-all"
                >
                  <Download className="h-4 w-4" />
                  Download Excel
                </button>
              </div>
            </div>

            {/* Table Container */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-primary-700 to-primary-600 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Activity</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Planned Start</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Planned End</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Actual Start</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Actual End</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Owner</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">Comments</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredTasks.map((task, index) => (
                      <tr 
                        key={index} 
                        className={`hover:bg-gray-50 transition-colors ${
                          task.isPhase ? 'bg-gradient-to-r from-accent-50 to-primary-50 border-l-4 border-accent-500' : ''
                        }`}
                      >
                        <td className={`px-6 py-4 ${task.isPhase ? 'font-bold text-primary-700 text-lg' : 'text-gray-900'}`}>
                          {task.activity}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 font-medium">
                          {task.plannedStart}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 font-medium">
                          {task.plannedEnd}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {task.actualStart || '-'}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {task.actualEnd || '-'}
                        </td>
                        <td className={`px-6 py-4 text-sm font-semibold ${getOwnerColor(task.owner)}`}>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            {task.owner}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className={`flex items-center gap-2 text-sm font-semibold ${getStatusColor(task.status)}`}>
                            {getStatusIcon(task.status)}
                            {task.status}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 max-w-sm">
                          <div className="line-clamp-2">
                            {task.comments}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Project Summary</h3>
                  <p className="text-gray-600">
                    Showing <span className="font-semibold text-primary-600">{filteredTasks.length}</span> activities 
                    across <span className="font-semibold text-primary-600">6 phases</span> with 
                    <span className="font-semibold text-accent-600"> 50+ detailed tasks</span>
                  </p>
                </div>
                <button
                  onClick={() => navigate('/templates')}
                  className="btn border-2 border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white rounded-xl px-6 py-3 font-semibold transition-colors"
                >
                  Browse More Templates
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LegalRagProjectPlan; 