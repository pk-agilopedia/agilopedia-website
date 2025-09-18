import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Sparkles, Brain, Zap, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ReleaseSection {
  section: string;
  content: string;
  isRequired?: boolean;
}

const ReleaseNotesTemplate: React.FC = () => {
  const [sections, setSections] = useState<ReleaseSection[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize release notes sections for LLM/Gen AI projects
    const releaseSections: ReleaseSection[] = [
      {
        section: "Release Overview",
        content: "High-level summary of the release, version information, and key highlights",
        isRequired: true
      },
      {
        section: "What's New",
        content: "New features, capabilities, and LLM model improvements",
        isRequired: true
      },
      {
        section: "Model Enhancements",
        content: "AI model updates, performance improvements, and training data changes",
        isRequired: true
      },
      {
        section: "Performance Improvements",
        content: "Speed, accuracy, and efficiency enhancements",
        isRequired: false
      },
      {
        section: "Security Updates",
        content: "Security enhancements, privacy improvements, and compliance updates",
        isRequired: false
      },
      {
        section: "Bug Fixes",
        content: "Resolved issues, edge cases, and stability improvements",
        isRequired: false
      },
      {
        section: "Breaking Changes",
        content: "API changes, deprecations, and migration requirements",
        isRequired: false
      },
      {
        section: "Known Issues",
        content: "Current limitations, workarounds, and planned fixes",
        isRequired: false
      },
      {
        section: "Getting Started",
        content: "Installation, setup instructions, and quick start guide",
        isRequired: true
      }
    ];

    setSections(releaseSections);
  }, []);

  const downloadWord = () => {
    // Create Word document content as HTML with proper Word formatting
    const wordContent = `
<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
    <meta charset="utf-8">
    <title>LLM Project Release Notes</title>
    <!--[if gte mso 9]>
    <xml>
        <w:WordDocument>
            <w:View>Print</w:View>
            <w:Zoom>90</w:Zoom>
            <w:DoNotOptimizeForBrowser/>
        </w:WordDocument>
    </xml>
    <![endif]-->
    <style>
        @page {
            margin: 1in;
            mso-header-margin: 0.5in;
            mso-footer-margin: 0.5in;
        }
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
            line-height: 1.6; 
            margin: 40px; 
            color: #333;
        }
        .header { 
            text-align: center; 
            border-bottom: 3px solid #0d9488; 
            padding-bottom: 20px; 
            margin-bottom: 30px;
        }
        .title { 
            font-size: 28px; 
            font-weight: bold; 
            color: #0f766e; 
            margin-bottom: 10px;
        }
        .subtitle { 
            font-size: 16px; 
            color: #64748b; 
            margin-bottom: 20px;
        }
        .release-info { 
            display: table; 
            margin: 0 auto; 
            background-color: #f0fdfa; 
            padding: 15px; 
            border-radius: 8px;
        }
        .section { 
            margin-bottom: 30px; 
            page-break-inside: avoid;
        }
        .section-title { 
            font-size: 20px; 
            font-weight: bold; 
            color: #0f766e; 
            margin-bottom: 15px; 
            border-left: 4px solid #14b8a6; 
            padding-left: 15px;
        }
        .subsection-title { 
            font-size: 16px; 
            font-weight: bold; 
            color: #0d9488; 
            margin-top: 20px; 
            margin-bottom: 10px;
        }
        .feature-list { 
            margin-left: 20px; 
        }
        .feature-item { 
            margin-bottom: 8px; 
        }
        .new-badge { 
            background-color: #14b8a6; 
            color: white; 
            padding: 2px 8px; 
            border-radius: 12px; 
            font-size: 12px; 
            font-weight: bold;
        }
        .improved-badge { 
            background-color: #0891b2; 
            color: white; 
            padding: 2px 8px; 
            border-radius: 12px; 
            font-size: 12px; 
            font-weight: bold;
        }
        .fixed-badge { 
            background-color: #0d9488; 
            color: white; 
            padding: 2px 8px; 
            border-radius: 12px; 
            font-size: 12px; 
            font-weight: bold;
        }
        .secured-badge { 
            background-color: #0f766e; 
            color: white; 
            padding: 2px 8px; 
            border-radius: 12px; 
            font-size: 12px; 
            font-weight: bold;
        }
        .optimized-badge { 
            background-color: #0e7490; 
            color: white; 
            padding: 2px 8px; 
            border-radius: 12px; 
            font-size: 12px; 
            font-weight: bold;
        }
        .warning-box { 
            background-color: #fef3c7; 
            border: 1px solid #f59e0b; 
            border-radius: 6px; 
            padding: 15px; 
            margin: 15px 0;
        }
        .info-box { 
            background-color: #f0fdfa; 
            border: 1px solid #14b8a6; 
            border-radius: 6px; 
            padding: 15px; 
            margin: 15px 0;
        }
        .footer { 
            margin-top: 50px; 
            padding-top: 20px; 
            border-top: 1px solid #e5e7eb; 
            text-align: center; 
            color: #6b7280; 
            font-size: 14px;
        }
        .code-block { 
            background-color: #f1f5f9; 
            border: 1px solid #cbd5e1; 
            border-radius: 4px; 
            padding: 15px; 
            font-family: 'Courier New', monospace; 
            font-size: 14px; 
            margin: 10px 0;
        }
        table { 
            width: 100%; 
            border-collapse: collapse; 
            margin: 15px 0;
        }
        th, td { 
            border: 1px solid #d1d5db; 
            padding: 12px; 
            text-align: left;
        }
        th { 
            background-color: #0f766e; 
            color: white;
            font-weight: bold;
        }
        strong {
            color: #0f766e;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="title">[Project Name] Release Notes</div>
        <div class="subtitle">LLM/Gen AI Project Release Documentation</div>
        <div class="release-info">
            <strong>Version:</strong> [Version Number] &nbsp;&nbsp;&nbsp;
            <strong>Release Date:</strong> [Release Date] &nbsp;&nbsp;&nbsp;
            <strong>Release Type:</strong> [Major/Minor/Patch]
        </div>
    </div>

    <div class="section">
        <div class="section-title">📋 Release Overview</div>
        <p>This release introduces significant improvements to our LLM-powered [System Name], focusing on enhanced model performance, improved user experience, and robust security measures.</p>
        
        <div class="subsection-title">Key Highlights</div>
        <ul>
            <li><strong>Model Performance:</strong> [X]% improvement in response accuracy</li>
            <li><strong>Response Time:</strong> [X]% faster processing with new optimization</li>
            <li><strong>New Features:</strong> [X] new capabilities added</li>
            <li><strong>Security:</strong> Enhanced data privacy and compliance measures</li>
        </ul>

        <div class="info-box">
            <strong>Compatibility:</strong> This release is backward compatible with API version [X.X] and higher. 
            Users on older versions should plan for migration by [Date].
        </div>
    </div>

    <div class="section">
        <div class="section-title">✨ What's New</div>
        
        <div class="feature-item">
            <span class="badge new-badge">NEW</span> 
            <strong>[Feature Name]</strong> - [Brief description of the new feature and its benefits]
        </div>
        <div class="feature-item">
            <span class="badge new-badge">NEW</span> 
            <strong>Advanced Prompt Engineering</strong> - Enhanced prompt templates for better response quality
        </div>
        <div class="feature-item">
            <span class="badge new-badge">NEW</span> 
            <strong>Multi-Language Support</strong> - Extended language capabilities for global deployment
        </div>
        <div class="feature-item">
            <span class="badge new-badge">NEW</span> 
            <strong>Real-time Monitoring Dashboard</strong> - Live performance metrics and model health indicators
        </div>

        <div class="subsection-title">Feature Details</div>
        <p><strong>[Feature Name]:</strong> [Detailed description of how the feature works, use cases, and configuration options]</p>
        
        <div class="code-block">
// Example API usage for new feature
{
  "feature": "new_capability",
  "parameters": {
    "model": "latest",
    "temperature": 0.7,
    "max_tokens": 1000
  }
}
        </div>
    </div>

    <div class="section">
        <div class="section-title">🧠 Model Enhancements</div>
        
        <div class="feature-item">
            <span class="badge improved-badge">ENHANCED</span> 
            <strong>Core Language Model</strong> - Updated to [Model Version] with improved reasoning capabilities
        </div>
        <div class="feature-item">
            <span class="badge improved-badge">ENHANCED</span> 
            <strong>Training Data</strong> - Expanded dataset with [X] million new high-quality examples
        </div>
        <div class="feature-item">
            <span class="badge improved-badge">ENHANCED</span> 
            <strong>Bias Reduction</strong> - Implemented advanced bias detection and mitigation techniques
        </div>
        <div class="feature-item">
            <span class="badge improved-badge">ENHANCED</span> 
            <strong>Context Understanding</strong> - Improved handling of complex, multi-turn conversations
        </div>

        <div class="subsection-title">Performance Metrics</div>
        <table>
            <tr>
                <th>Metric</th>
                <th>Previous Version</th>
                <th>Current Version</th>
                <th>Improvement</th>
            </tr>
            <tr>
                <td>Response Accuracy</td>
                <td>[X]%</td>
                <td>[Y]%</td>
                <td>+[Z]%</td>
            </tr>
            <tr>
                <td>Response Time (avg)</td>
                <td>[X] seconds</td>
                <td>[Y] seconds</td>
                <td>-[Z]% faster</td>
            </tr>
            <tr>
                <td>Hallucination Rate</td>
                <td>[X]%</td>
                <td>[Y]%</td>
                <td>-[Z]%</td>
            </tr>
            <tr>
                <td>Context Retention</td>
                <td>[X] tokens</td>
                <td>[Y] tokens</td>
                <td>+[Z]% longer</td>
            </tr>
        </table>
    </div>

    <div class="section">
        <div class="section-title">⚡ Performance Improvements</div>
        
        <div class="feature-item">
            <span class="badge optimized-badge">OPTIMIZED</span> 
            <strong>Inference Speed</strong> - [X]% faster response generation through model optimization
        </div>
        <div class="feature-item">
            <span class="badge optimized-badge">OPTIMIZED</span> 
            <strong>Memory Usage</strong> - Reduced memory footprint by [X]% for better scalability
        </div>
        <div class="feature-item">
            <span class="badge optimized-badge">OPTIMIZED</span> 
            <strong>Caching Layer</strong> - Intelligent caching reduces redundant processing by [X]%
        </div>
        <div class="feature-item">
            <span class="badge optimized-badge">OPTIMIZED</span> 
            <strong>Auto-scaling</strong> - Improved resource allocation based on real-time demand
        </div>
    </div>

    <div class="section">
        <div class="section-title">🔒 Security Updates</div>
        
        <div class="feature-item">
            <span class="badge secured-badge">SECURED</span> 
            <strong>Data Encryption</strong> - Enhanced end-to-end encryption for all data transmissions
        </div>
        <div class="feature-item">
            <span class="badge secured-badge">SECURED</span> 
            <strong>Access Controls</strong> - Fine-grained permissions and role-based access management
        </div>
        <div class="feature-item">
            <span class="badge secured-badge">SECURED</span> 
            <strong>Audit Logging</strong> - Comprehensive logging for compliance and monitoring
        </div>
        <div class="feature-item">
            <span class="badge secured-badge">SECURED</span> 
            <strong>PII Protection</strong> - Advanced personal data detection and anonymization
        </div>

        <div class="info-box">
            <strong>Compliance:</strong> This release maintains compliance with GDPR, CCPA, SOC 2, and ISO 27001 standards.
        </div>
    </div>

    <div class="section">
        <div class="section-title">🔧 Bug Fixes</div>
        
        <div class="feature-item">
            <span class="badge fixed-badge">FIXED</span> 
            <strong>[Issue #XXX]</strong> - Resolved edge case where model would generate incomplete responses for [specific scenario]
        </div>
        <div class="feature-item">
            <span class="badge fixed-badge">FIXED</span> 
            <strong>[Issue #XXX]</strong> - Fixed memory leak in conversation context management
        </div>
        <div class="feature-item">
            <span class="badge fixed-badge">FIXED</span> 
            <strong>[Issue #XXX]</strong> - Corrected token counting for multilingual inputs
        </div>
        <div class="feature-item">
            <span class="badge fixed-badge">FIXED</span> 
            <strong>[Issue #XXX]</strong> - Improved error handling for API rate limit scenarios
        </div>
    </div>

    <div class="section">
        <div class="section-title">⚠️ Breaking Changes</div>
        
        <div class="warning-box">
            <strong>Important:</strong> This section contains changes that may require updates to your integration.
        </div>

        <div class="subsection-title">API Changes</div>
        <ul>
            <li><strong>Deprecated:</strong> [Old API endpoint] - Use [new endpoint] instead. Old endpoint will be removed in version [X.X]</li>
            <li><strong>Parameter Changes:</strong> [Parameter name] is now required for [specific API call]</li>
            <li><strong>Response Format:</strong> [Endpoint] now returns additional metadata in the response structure</li>
        </ul>

        <div class="subsection-title">Migration Guide</div>
        <div class="code-block">
// Old way (deprecated)
POST /api/v1/generate
{
  "prompt": "Your prompt here"
}

// New way (recommended)
POST /api/v2/generate
{
  "messages": [
    {"role": "user", "content": "Your prompt here"}
  ],
  "model": "latest",
  "parameters": {...}
}
        </div>
    </div>

    <div class="section">
        <div class="section-title">⚠️ Known Issues</div>
        
        <table>
            <tr>
                <th>Issue</th>
                <th>Impact</th>
                <th>Workaround</th>
                <th>Expected Fix</th>
            </tr>
            <tr>
                <td>[Issue description]</td>
                <td>Low/Medium/High</td>
                <td>[Temporary workaround if available]</td>
                <td>Version [X.X]</td>
            </tr>
            <tr>
                <td>Occasional latency spikes during peak hours</td>
                <td>Medium</td>
                <td>Implement client-side retry logic</td>
                <td>Version 2.1.1</td>
            </tr>
        </table>
    </div>

    <div class="section">
        <div class="section-title">🚀 Getting Started</div>
        
        <div class="subsection-title">Installation & Setup</div>
        <p>To get started with this release:</p>
        <ol>
            <li><strong>Update your client libraries</strong> to version [X.X] or higher</li>
            <li><strong>Review the API changes</strong> and update your integration if necessary</li>
            <li><strong>Test in staging environment</strong> before deploying to production</li>
            <li><strong>Update your monitoring</strong> to track new performance metrics</li>
        </ol>

        <div class="subsection-title">Quick Start Example</div>
        <div class="code-block">
import { LLMClient } from 'your-llm-sdk';

const client = new LLMClient({
  apiKey: 'your-api-key',
  version: '2.1.0'
});

const response = await client.generate({
  messages: [
    { role: 'user', content: 'Hello, how can you help me?' }
  ],
  model: 'latest',
  temperature: 0.7
});

console.log(response.choices[0].message.content);
        </div>

        <div class="subsection-title">Documentation & Support</div>
        <ul>
            <li><strong>API Documentation:</strong> [Link to updated API docs]</li>
            <li><strong>Migration Guide:</strong> [Link to detailed migration instructions]</li>
            <li><strong>Examples & Tutorials:</strong> [Link to code examples]</li>
            <li><strong>Support:</strong> [Contact information or support portal]</li>
        </ul>
    </div>

    <div class="footer">
        <p><strong>[Company Name]</strong> - [Project Team]</p>
        <p>For questions or support, contact: [support-email@company.com]</p>
        <p>Documentation: [docs.company.com] | Status Page: [status.company.com]</p>
    </div>
</body>
</html>`;

    // Create and download as Word document
    const blob = new Blob([wordContent], { 
      type: 'application/msword' 
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'LLM_Project_Release_Notes.doc';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
                  <Sparkles className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Word Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Release Notes
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Professional release notes template specifically designed for LLM and Gen AI projects. 
                  Communicate model updates, performance improvements, and new AI capabilities effectively.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Release Notes</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Format</div>
                    <div className="text-white">Word (.doc)</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Sections</div>
                    <div className="text-white">{sections.length} Comprehensive</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Usage</div>
                    <div className="text-white">Release Communication</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Sparkles className="h-32 w-32 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Template Sections */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            
            {/* Controls */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-700">Release Notes Sections</h2>
                  <span className="bg-accent-100 text-accent-700 px-3 py-1 rounded-full text-sm font-medium">
                    {sections.filter(s => s.isRequired).length} Required
                  </span>
                </div>
                <button 
                  onClick={downloadWord}
                  className="btn btn-accent rounded-xl px-6 py-3 font-semibold flex items-center gap-2 hover:shadow-lg transition-all"
                >
                  <Download className="h-4 w-4" />
                  Download Template
                </button>
              </div>
            </div>

            {/* Sections Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {sections.map((section, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                        section.isRequired ? 'bg-accent-600' : 'bg-gray-400'
                      }`}>
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{section.section}</h3>
                        {section.isRequired && (
                          <span className="text-xs text-accent-600 font-medium">Required</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {section.content}
                  </p>
                </div>
              ))}
            </div>

            {/* Features Grid */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Template Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Brain className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">AI-Specific Sections</h4>
                  <p className="text-sm text-gray-600">Model enhancements, performance metrics, bias improvements</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <FileText className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Professional Formatting</h4>
                  <p className="text-sm text-gray-600">Clean layout with visual badges and structured tables</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Zap className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Performance Tracking</h4>
                  <p className="text-sm text-gray-600">Before/after metrics, accuracy improvements, response times</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Shield className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Security Focus</h4>
                  <p className="text-sm text-gray-600">Privacy updates, compliance information, security enhancements</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Communicate Your AI Updates?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">{sections.length} comprehensive sections</span> with 
                    <span className="font-semibold text-accent-600"> professional formatting</span> and AI-specific content.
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

export default ReleaseNotesTemplate; 