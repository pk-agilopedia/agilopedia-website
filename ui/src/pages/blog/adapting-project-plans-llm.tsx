import React, { useEffect } from 'react';
import { ArrowLeft, Clock, User, Calendar, Tag, BookOpen, Target, Zap, CheckCircle, AlertTriangle, TrendingUp, Database, Code, TestTube, Monitor, ArrowRight, Download } from 'lucide-react';
import ShareButton from '../../components/ui/ShareButton';

const AdaptingProjectPlansLLM: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const articleData = {
    title: "Adapting Project Plans for LLM Projects: A Legal RAG Assistant Case Study",
    url: "/blog/adapting-project-plans-llm",
    excerpt: "Traditional software delivery frameworks assume deterministic systems, but building solutions with Large Language Models introduces probabilistic behavior and unpredictable edge cases. Learn how to adapt your SDLC for LLM-specific uncertainties."
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-700 to-accent-700 text-white pt-24 pb-16">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            {/* Category Badge */}
            <div className="inline-flex items-center bg-accent-600 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Target className="h-4 w-4 mr-2" />
              AI & Automation
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Adapting Project Plans for LLM Projects: A Legal RAG Assistant Case Study
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center text-white/80 text-sm gap-6 mb-6">
              <div className="flex items-center">
                <User className="h-4 w-4 mr-2" />
                Priyanka K
              </div>
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                June 17, 2025
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                15 min read
              </div>
            </div>

            {/* Excerpt */}
            <p className="text-xl text-white/90 leading-relaxed">
              Traditional software delivery frameworks assume deterministic systems, but building solutions with Large Language Models introduces probabilistic behavior and unpredictable edge cases. Learn how to adapt your SDLC for LLM-specific uncertainties.
            </p>
          </div>
        </div>
      </div>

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
      <div className="section">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            
            {/* Introduction */}
            <div className="prose prose-lg max-w-none mb-12">
              <div className="bg-accent-50 border-l-4 border-accent-500 p-6 rounded-r-xl mb-8">
                <h2 className="text-2xl font-bold text-accent-900 mb-4 flex items-center">
                  <Zap className="h-6 w-6 mr-3" />
                  Introduction
                </h2>
                <p className="text-accent-800 leading-relaxed">
                  Traditional software delivery frameworks assume deterministic systems: requirements are defined, outputs are predictable, and success criteria are binary. But building solutions with Large Language Models (LLMs), especially Retrieval-Augmented Generation (RAG), introduces a new paradigm—probabilistic behavior, evolving prompts, and unpredictable edge cases.
                </p>
                <p className="text-accent-800 leading-relaxed mt-4">
                  In this post, we'll walk through how to adapt your SDLC and project planning framework to handle LLM-specific uncertainties using a real-world example: a Legal Case Intelligence Assistant for a law firm.
                </p>
              </div>

              {/* Template Callout */}
              <div className="bg-primary-50 border border-primary-300 rounded-xl p-6 mb-8">
                <div className="flex items-start gap-4">
                  <div className="bg-primary-600 text-white p-2 rounded-lg flex-shrink-0">
                    <Download className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-primary-900 mb-2">📥 Template Available</h3>
                    <p className="text-primary-800 leading-relaxed">
                      This article includes a complete, downloadable project plan template with all the LLM-specific adaptations discussed. You'll find the download link at the end of the article.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Use Case Section */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 mb-12 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <BookOpen className="h-8 w-8 mr-3 text-primary-600" />
                Use Case: RAG-Powered Legal Intelligence Assistant
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">The Challenge</h3>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    A law firm with thousands of custom legal documents wants an internal assistant to answer questions like:
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-primary-500">
                    <p className="text-gray-800 italic">
                      "Have we handled cases involving cross-border data transfers and GDPR?"
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">The Solution</h3>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Retrieves and ranks relevant documents</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Uses an LLM to summarize or answer questions in plain language</span>
                    </div>
                    <div className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Cites exact clauses or case references</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gray-50 rounded-xl">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Document Types Involved:</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-center">
                        <Tag className="h-4 w-4 mr-2 text-gray-500" />
                        Contracts and case files
                      </li>
                      <li className="flex items-center">
                        <Tag className="h-4 w-4 mr-2 text-gray-500" />
                        Emails and compliance memos
                      </li>
                      <li className="flex items-center">
                        <Tag className="h-4 w-4 mr-2 text-gray-500" />
                        Litigation archives
                      </li>
                    </ul>
                  </div>
                  <div>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-center">
                        <Tag className="h-4 w-4 mr-2 text-gray-500" />
                        Scanned and text PDFs
                      </li>
                      <li className="flex items-center">
                        <Tag className="h-4 w-4 mr-2 text-gray-500" />
                        Complex formatting and handwriting
                      </li>
                      <li className="flex items-center">
                        <Tag className="h-4 w-4 mr-2 text-gray-500" />
                        Highly confidential and domain-specific
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* SDLC Adaptation Section */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
                <TrendingUp className="h-8 w-8 mr-3 text-primary-600" />
                How the SDLC Must Adapt for This Project
              </h2>

              {/* Requirements Phase */}
              <div className="bg-primary-50 border border-primary-200 rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-primary-900 mb-4 flex items-center">
                  <Target className="h-6 w-6 mr-3" />
                  1. Requirements Phase – Plan for Uncertainty from Day One
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-primary-800 mb-3">Traditional Approach:</h4>
                    <p className="text-primary-700">Feature list, scope freeze, persona mapping</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary-800 mb-3">LLM Reality:</h4>
                    <p className="text-primary-700">Scope is iterative and evolves based on prompt output, document variability, and accuracy expectations</p>
                  </div>
                </div>

                <h4 className="text-lg font-semibold text-primary-900 mb-4">Activities to Include:</h4>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-primary-800">Assess LLM fit for the use case: Is RAG the right choice?</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-primary-800">Define use case categories (fact-finding, clause lookup, summarization)</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-primary-800">Identify source systems & document repositories</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-primary-800">Include data quality audits and OCR-readability checks</span>
                  </div>
                  <div className="flex items-start">
                    <AlertTriangle className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-primary-800">Add risk items: hallucinations, citation inaccuracy, data leakage</span>
                  </div>
                </div>
              </div>

              {/* Design Phase */}
              <div className="bg-secondary-50 border border-secondary-200 rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-secondary-900 mb-4 flex items-center">
                  <Code className="h-6 w-6 mr-3" />
                  2. Design Phase – Prompt Design, Not Just UI/UX
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-secondary-800 mb-3">Traditional Approach:</h4>
                    <p className="text-secondary-700">System design, API contracts, component mapping</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-800 mb-3">LLM Reality:</h4>
                    <p className="text-secondary-700">Prompt structure, RAG flow design, fallback architecture</p>
                  </div>
                </div>

                <h4 className="text-lg font-semibold text-secondary-900 mb-4">Activities to Include:</h4>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-secondary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-secondary-800">LLM architecture: frontend → retriever → vector store → LLM → output → user</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-secondary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-secondary-800">Define chunking strategy (contract sections, case types)</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-secondary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-secondary-800">Plan for multiple document types (structured/unstructured)</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-secondary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-secondary-800">Design prompt templates, system messages, and fallback logic</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-secondary-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-secondary-800">Role-based access (different prompts for paralegals vs. partners)</span>
                  </div>
                </div>
              </div>

              {/* Development Phase */}
              <div className="bg-accent-50 border border-accent-200 rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-accent-900 mb-4 flex items-center">
                  <Database className="h-6 w-6 mr-3" />
                  3. Development Phase – Experimentation Is the Norm
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-accent-800 mb-3">Traditional Approach:</h4>
                    <p className="text-accent-700">Build stories → test → merge → done</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent-800 mb-3">LLM Reality:</h4>
                    <p className="text-accent-700">Prompts need tuning, retrievers need ranking adjustments, and eval pipelines are critical</p>
                  </div>
                </div>

                <h4 className="text-lg font-semibold text-accent-900 mb-4">Activities to Include:</h4>
                <div className="space-y-3 mb-6">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-accent-800">Implement ingestion pipeline (PDF parsing, OCR, metadata tagging)</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-accent-800">Build chunking & embedding pipeline (e.g., with LangChain or Haystack)</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-accent-800">Start with baseline prompts; iterate based on UAT feedback</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-accent-800">Add telemetry and LLM observability (logs of input/output pairs)</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-accent-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-accent-800">Plan for model/service dependency (e.g., OpenAI latency/failure)</span>
                  </div>
                </div>

                <div className="bg-orange-100 border border-orange-300 rounded-lg p-4">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 text-orange-600 mr-3" />
                    <span className="font-semibold text-orange-800">Buffer 15–20% of sprint time for iterative prompt and retrieval tuning</span>
                  </div>
                </div>
              </div>

              {/* UAT Phase */}
              <div className="bg-green-50 border border-green-200 rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-green-900 mb-4 flex items-center">
                  <TestTube className="h-6 w-6 mr-3" />
                  4. UAT Phase – Test Human Judgment, Not Just Output
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-green-800 mb-3">Traditional Approach:</h4>
                    <p className="text-green-700">Pass/fail testing with test cases</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-800 mb-3">LLM Reality:</h4>
                    <p className="text-green-700">You're testing interpretation, coverage, and relevance, often with non-binary outputs</p>
                  </div>
                </div>

                <h4 className="text-lg font-semibold text-green-900 mb-4">Activities to Include:</h4>
                <div className="space-y-3 mb-6">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-green-800">Use a test set of 100+ domain-representative legal queries</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-green-800">Introduce human-in-the-loop reviewers (senior lawyers, QA)</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-green-800">Automate regression checks for prompt output drift</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-green-800">Track hallucination rate and false citations</span>
                  </div>
                </div>

                <div className="bg-white border border-green-300 rounded-lg p-4 mb-4">
                  <h5 className="font-semibold text-green-900 mb-3">Prompt Evaluation Matrix:</h5>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="text-center p-3 bg-green-100 rounded">
                      <div className="font-medium text-green-800">Legal Accuracy</div>
                    </div>
                    <div className="text-center p-3 bg-green-100 rounded">
                      <div className="font-medium text-green-800">Document Relevance</div>
                    </div>
                    <div className="text-center p-3 bg-green-100 rounded">
                      <div className="font-medium text-green-800">Tone/Formality</div>
                    </div>
                    <div className="text-center p-3 bg-green-100 rounded">
                      <div className="font-medium text-green-800">Completeness</div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-100 border border-blue-300 rounded-lg p-4">
                  <div className="flex items-center">
                    <AlertTriangle className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="font-semibold text-blue-800">Important: Include a fact-check feedback loop and let UAT evolve over 2+ iterations.</span>
                  </div>
                </div>
              </div>

              {/* Release Phase */}
              <div className="bg-purple-50 border border-purple-200 rounded-2xl p-8 mb-8">
                <h3 className="text-2xl font-bold text-purple-900 mb-4 flex items-center">
                  <Monitor className="h-6 w-6 mr-3" />
                  5. Release Phase (Prod) – Soft Launch & Continuous Monitoring
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <h4 className="font-semibold text-purple-800 mb-3">Traditional Approach:</h4>
                    <p className="text-purple-700">Go-live → support → SLA</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-purple-800 mb-3">LLM Reality:</h4>
                    <p className="text-purple-700">Behavior may drift; continuous tuning is needed even post-launch</p>
                  </div>
                </div>

                <h4 className="text-lg font-semibold text-purple-900 mb-4">Activities to Include:</h4>
                <div className="space-y-3 mb-6">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-purple-800">Start with a pilot group (e.g., 10 lawyers across 3 departments)</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-purple-800">Implement feature flags for prompt variations and retriever experiments</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-purple-800">Enable prompt versioning and rollback</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-purple-800">Schedule monthly review cycles for prompt and retriever optimization</span>
                  </div>
                </div>

                <div className="bg-white border border-purple-300 rounded-lg p-4">
                  <h5 className="font-semibold text-purple-900 mb-3">Set up monitoring for:</h5>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-purple-100 rounded">
                      <div className="font-medium text-purple-800 text-sm">Input-output logs</div>
                    </div>
                    <div className="text-center p-3 bg-purple-100 rounded">
                      <div className="font-medium text-purple-800 text-sm">Latency, token usage, costs</div>
                    </div>
                    <div className="text-center p-3 bg-purple-100 rounded">
                      <div className="font-medium text-purple-800 text-sm">User feedback (thumbs up/down)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Plan Changes */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 mb-12 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 flex items-center">
                <CheckCircle className="h-8 w-8 mr-3 text-primary-600" />
                What to Change in Your Project Plan & Artifacts
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-gray-300">
                      <th className="text-left py-4 px-4 font-semibold text-gray-900 bg-gray-50">Traditional Item</th>
                      <th className="text-left py-4 px-4 font-semibold text-gray-900 bg-gray-50">LLM Project Adaptation</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-4 font-medium text-gray-700">Project Plan</td>
                      <td className="py-4 px-4 text-gray-700">Add prompt development, prompt testing, eval cycles</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-25">
                      <td className="py-4 px-4 font-medium text-gray-700">WBS</td>
                      <td className="py-4 px-4 text-gray-700">Include prompt iterations, data labeling/OCR cleanup</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-4 font-medium text-gray-700">Risk Register</td>
                      <td className="py-4 px-4 text-gray-700">Add risks like "Hallucination in prod" or "Model drift"</td>
                    </tr>
                    <tr className="border-b border-gray-200 bg-gray-25">
                      <td className="py-4 px-4 font-medium text-gray-700">Success Criteria</td>
                      <td className="py-4 px-4 text-gray-700">Define with precision (e.g., 85% relevance, 90% citation accuracy)</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-4 font-medium text-gray-700">UAT Plan</td>
                      <td className="py-4 px-4 text-gray-700">Include subjective scoring, expert review, feedback loop</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Conclusion */}
            <div className="bg-gradient-to-r from-primary-50 to-accent-50 border border-primary-200 rounded-2xl p-8 mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <Target className="h-8 w-8 mr-3 text-primary-600" />
                Conclusion
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Delivering LLM-powered features like a Legal RAG Assistant isn't just about plugging into an API. It's about designing for uncertainty, baking in evaluation, and staying agile—not just in process, but in mindset.
              </p>
              
              {/* Template Download Section */}
              <div className="bg-white border border-accent-300 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="text-lg font-semibold text-accent-700 mb-2">📋 Get the Complete Project Plan Template</h3>
                    <p className="text-gray-600">
                      Download the interactive Legal RAG Assistant Project Plan template referenced in this article - complete with all 6 phases and 50+ tasks.
                    </p>
                  </div>
                  <a 
                    href="/templates/legal-rag-project-plan.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-accent-600 hover:bg-accent-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors flex items-center whitespace-nowrap"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Template
                  </a>
                </div>
              </div>

              <div className="bg-white border border-accent-300 rounded-lg p-6">
                <p className="text-xl font-semibold text-accent-700 text-center">
                  If you're planning a GenAI solution—plan for evolution, not execution.
                </p>
              </div>
            </div>

            {/* About Agilopedia */}
            <div className="bg-gradient-to-r from-primary-700 to-accent-700 text-white rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-bold mb-4 flex items-center justify-center">
                <Zap className="h-6 w-6 mr-3" />
                About Agilopedia
              </h2>
              <p className="text-lg mb-6 text-white/90">
                At Agilopedia, we help teams confidently lead and scale AI/LLM projects with the right mix of Agile frameworks, GenAI best practices, and delivery excellence.
              </p>
              <p className="text-lg mb-6 text-white/90">
                Let's connect and build your next intelligent solution.
              </p>
              <a 
                href="/"
                className="inline-flex items-center bg-white text-primary-700 font-semibold px-6 py-3 rounded-full hover:bg-accent-100 transition-colors"
              >
                <ArrowRight className="h-5 w-5 mr-2" />
                www.agilopedia.com
              </a>
            </div>

            {/* Tags */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags:</h3>
              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm">
                  <Tag className="h-3 w-3 mr-1" />
                  LLM Projects
                </span>
                <span className="inline-flex items-center bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm">
                  <Tag className="h-3 w-3 mr-1" />
                  RAG Systems
                </span>
                <span className="inline-flex items-center bg-secondary-100 text-secondary-700 px-3 py-1 rounded-full text-sm">
                  <Tag className="h-3 w-3 mr-1" />
                  Legal Tech
                </span>
                <span className="inline-flex items-center bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                  <Tag className="h-3 w-3 mr-1" />
                  SDLC Adaptation
                </span>
                <span className="inline-flex items-center bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                  <Tag className="h-3 w-3 mr-1" />
                  Project Management
                </span>
              </div>
            </div>

            {/* Navigation */}
            <div className="mt-12 pt-8 border-t border-gray-200 flex justify-between items-center">
              <a 
                href="/blog/all-articles"
                className="btn btn-secondary rounded-full flex items-center"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                All Articles
              </a>
            
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AdaptingProjectPlansLLM; 