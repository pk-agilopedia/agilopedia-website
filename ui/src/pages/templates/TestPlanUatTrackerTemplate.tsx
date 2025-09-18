import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, TestTube, Target, Users, CheckSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface TestCase {
  id: string;
  testSuite: string;
  testScenario: string;
  priority: 'High' | 'Medium' | 'Low';
  testType: 'Functional' | 'Integration' | 'Performance' | 'Security' | 'UAT' | 'Regression';
  status: 'Not Started' | 'In Progress' | 'Passed' | 'Failed' | 'Blocked' | 'Skipped';
  assignedTo: string;
  executionDate: string;
  expectedResult: string;
  actualResult: string;
  defectId?: string;
}

const TestPlanUatTrackerTemplate: React.FC = () => {
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize test case data
    const testData: TestCase[] = [
      {
        id: "TC001",
        testSuite: "Authentication",
        testScenario: "User login with valid credentials",
        priority: "High",
        testType: "Functional",
        status: "Passed",
        assignedTo: "QA Engineer",
        executionDate: "2024-12-23",
        expectedResult: "User successfully logs in and redirects to dashboard",
        actualResult: "User logged in successfully and redirected to dashboard",
        defectId: ""
      },
      {
        id: "TC002",
        testSuite: "Authentication",
        testScenario: "User login with invalid password",
        priority: "High",
        testType: "Functional",
        status: "Passed",
        assignedTo: "QA Engineer",
        executionDate: "2024-12-23",
        expectedResult: "Error message displayed: 'Invalid password'",
        actualResult: "Error message displayed correctly",
        defectId: ""
      },
      {
        id: "TC003",
        testSuite: "Product Search",
        testScenario: "Search products by keyword",
        priority: "High",
        testType: "Functional",
        status: "Failed",
        assignedTo: "Test Analyst",
        executionDate: "2024-12-22",
        expectedResult: "Relevant products displayed with images and prices",
        actualResult: "Search returned no results for valid keywords",
        defectId: "DEF001"
      },
      {
        id: "TC004",
        testSuite: "Shopping Cart",
        testScenario: "Add product to cart",
        priority: "High",
        testType: "Functional",
        status: "In Progress",
        assignedTo: "UAT Tester",
        executionDate: "",
        expectedResult: "Product added to cart, cart count increases",
        actualResult: "",
        defectId: ""
      },
      {
        id: "TC005",
        testSuite: "Payment Processing",
        testScenario: "Complete checkout with valid payment",
        priority: "High",
        testType: "Integration",
        status: "Blocked",
        assignedTo: "Senior Tester",
        executionDate: "",
        expectedResult: "Payment processed, order confirmation displayed",
        actualResult: "",
        defectId: "DEF002"
      },
      {
        id: "TC006",
        testSuite: "User Profile",
        testScenario: "Update user profile information",
        priority: "Medium",
        testType: "UAT",
        status: "Not Started",
        assignedTo: "Business User",
        executionDate: "",
        expectedResult: "Profile updated successfully with confirmation message",
        actualResult: "",
        defectId: ""
      },
      {
        id: "TC007",
        testSuite: "Performance",
        testScenario: "Page load time under normal load",
        priority: "Medium",
        testType: "Performance",
        status: "Passed",
        assignedTo: "Performance Tester",
        executionDate: "2024-12-21",
        expectedResult: "Page loads within 3 seconds",
        actualResult: "Average page load time: 2.1 seconds",
        defectId: ""
      },
      {
        id: "TC008",
        testSuite: "Security",
        testScenario: "SQL injection vulnerability test",
        priority: "High",
        testType: "Security",
        status: "Passed",
        assignedTo: "Security Tester",
        executionDate: "2024-12-20",
        expectedResult: "Application blocks SQL injection attempts",
        actualResult: "SQL injection attempts successfully blocked",
        defectId: ""
      }
    ];

    setTestCases(testData);
  }, []);

  const downloadExcel = () => {
    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    
    // Create Test Plan & UAT Tracker worksheet
    const wsData = [
      // Header
      ['TEST PLAN & UAT TRACKER', '', '', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', '', ''],
      
      // Project Information
      ['PROJECT INFORMATION', '', '', '', '', '', '', '', '', '', ''],
      ['Project Name:', 'E-commerce Platform Enhancement', '', '', '', '', '', '', '', '', ''],
      ['Test Manager:', 'Alex Johnson', '', '', '', '', '', '', '', '', ''],
      ['Test Environment:', 'UAT Environment - v2.1', '', '', '', '', '', '', '', '', ''],
      ['Test Period:', 'December 15, 2024 - January 15, 2025', '', '', '', '', '', '', '', '', ''],
      ['Release Version:', '2.1.0', '', '', '', '', '', '', '', '', ''],
      ['Last Updated:', 'December 23, 2024', '', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', '', ''],
      
      // Test Summary
      ['TEST EXECUTION SUMMARY', '', '', '', '', '', '', '', '', '', ''],
      ['Status', 'Count', 'Percentage', 'Pass Rate', '', '', '', '', '', '', ''],
      ['Passed', '3', '37.5%', '100%', '', '', '', '', '', '', ''],
      ['Failed', '1', '12.5%', '0%', '', '', '', '', '', '', ''],
      ['In Progress', '1', '12.5%', 'N/A', '', '', '', '', '', '', ''],
      ['Blocked', '1', '12.5%', 'N/A', '', '', '', '', '', '', ''],
      ['Not Started', '1', '12.5%', 'N/A', '', '', '', '', '', '', ''],
      ['Skipped', '1', '12.5%', 'N/A', '', '', '', '', '', '', ''],
      ['TOTAL', '8', '100%', '75%', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', '', ''],
      
      // Test Type Distribution
      ['TEST TYPE DISTRIBUTION', '', '', '', '', '', '', '', '', '', ''],
      ['Test Type', 'Total', 'Passed', 'Failed', 'Blocked', 'In Progress', 'Not Started', 'Pass Rate', '', '', ''],
      ['Functional', '4', '2', '1', '0', '1', '0', '50%', '', '', ''],
      ['Integration', '1', '0', '0', '1', '0', '0', '0%', '', '', ''],
      ['Performance', '1', '1', '0', '0', '0', '0', '100%', '', '', ''],
      ['Security', '1', '1', '0', '0', '0', '0', '100%', '', '', ''],
      ['UAT', '1', '0', '0', '0', '0', '1', '0%', '', '', ''],
      ['', '', '', '', '', '', '', '', '', '', ''],
      
      // Detailed Test Cases
      ['DETAILED TEST CASES', '', '', '', '', '', '', '', '', '', ''],
      ['Test ID', 'Test Suite', 'Test Scenario', 'Priority', 'Test Type', 'Status', 'Assigned To', 'Execution Date', 'Expected Result', 'Actual Result', 'Defect ID'],
      
      // Test case data
      ['TC001', 'Authentication', 'User login with valid credentials', 'High', 'Functional', 'Passed', 'QA Engineer', '2024-12-23', 'User successfully logs in and redirects to dashboard', 'User logged in successfully and redirected to dashboard', ''],
      ['TC002', 'Authentication', 'User login with invalid password', 'High', 'Functional', 'Passed', 'QA Engineer', '2024-12-23', 'Error message displayed: Invalid password', 'Error message displayed correctly', ''],
      ['TC003', 'Product Search', 'Search products by keyword', 'High', 'Functional', 'Failed', 'Test Analyst', '2024-12-22', 'Relevant products displayed with images and prices', 'Search returned no results for valid keywords', 'DEF001'],
      ['TC004', 'Shopping Cart', 'Add product to cart', 'High', 'Functional', 'In Progress', 'UAT Tester', '', 'Product added to cart, cart count increases', '', ''],
      ['TC005', 'Payment Processing', 'Complete checkout with valid payment', 'High', 'Integration', 'Blocked', 'Senior Tester', '', 'Payment processed, order confirmation displayed', '', 'DEF002'],
      ['TC006', 'User Profile', 'Update user profile information', 'Medium', 'UAT', 'Not Started', 'Business User', '', 'Profile updated successfully with confirmation message', '', ''],
      ['TC007', 'Performance', 'Page load time under normal load', 'Medium', 'Performance', 'Passed', 'Performance Tester', '2024-12-21', 'Page loads within 3 seconds', 'Average page load time: 2.1 seconds', ''],
      ['TC008', 'Security', 'SQL injection vulnerability test', 'High', 'Security', 'Passed', 'Security Tester', '2024-12-20', 'Application blocks SQL injection attempts', 'SQL injection attempts successfully blocked', ''],
      ['TC009', 'Email Notifications', 'Order confirmation email delivery', 'Medium', 'Functional', 'Skipped', 'Email Tester', '', 'Confirmation email sent within 5 minutes', 'Test skipped due to email server maintenance', ''],
      ['TC010', 'Mobile Responsiveness', 'Layout on mobile devices', 'Medium', 'Functional', 'Passed', 'Mobile Tester', '2024-12-22', 'Layout adapts correctly to mobile screen', 'Layout displays properly on mobile devices', ''],
      ['', '', '', '', '', '', '', '', '', '', ''],
      
      // Test Environment Setup
      ['TEST ENVIRONMENT SETUP', '', '', '', '', '', '', '', '', '', ''],
      ['Component', 'Version', 'Configuration', 'Status', 'Notes', '', '', '', '', '', ''],
      ['Application Server', '2.1.0', 'UAT-APP-01', 'Active', 'Latest build deployed', '', '', '', '', '', ''],
      ['Database Server', 'MySQL 8.0', 'UAT-DB-01', 'Active', 'Test data loaded', '', '', '', '', '', ''],
      ['Web Server', 'Nginx 1.20', 'UAT-WEB-01', 'Active', 'SSL certificates installed', '', '', '', '', '', ''],
      ['Load Balancer', 'HAProxy 2.4', 'UAT-LB-01', 'Active', 'Health checks configured', '', '', '', '', '', ''],
      ['Payment Gateway', 'Sandbox', 'PayPal Test', 'Active', 'Test credentials configured', '', '', '', '', '', ''],
      ['Email Service', 'SMTP', 'Test Server', 'Maintenance', 'Scheduled maintenance Dec 22-24', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', '', ''],
      
      // Test Data Management
      ['TEST DATA MANAGEMENT', '', '', '', '', '', '', '', '', '', ''],
      ['Data Set', 'Description', 'Source', 'Status', 'Last Updated', 'Owner', '', '', '', '', ''],
      ['User Accounts', 'Test user accounts with various roles', 'Generated', 'Available', '2024-12-20', 'Test Admin', '', '', '', '', ''],
      ['Product Catalog', 'Sample products for testing', 'Production Copy', 'Available', '2024-12-19', 'Data Manager', '', '', '', '', ''],
      ['Order History', 'Historical order data for testing', 'Generated', 'Available', '2024-12-18', 'Test Admin', '', '', '', '', ''],
      ['Payment Data', 'Test payment methods and transactions', 'Mock Data', 'Available', '2024-12-20', 'Payment Tester', '', '', '', '', ''],
      ['Customer Data', 'Test customer profiles', 'Generated', 'Available', '2024-12-17', 'Data Manager', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', '', ''],
      
      // Defect Tracking
      ['DEFECT TRACKING', '', '', '', '', '', '', '', '', '', ''],
      ['Defect ID', 'Related Test Case', 'Severity', 'Priority', 'Status', 'Assigned To', 'Found Date', 'Description', 'Resolution', 'Resolved Date', 'Verification'],
      ['DEF001', 'TC003', 'High', 'High', 'Open', 'Development Team', '2024-12-22', 'Search functionality returns no results for valid keywords', '', '', ''],
      ['DEF002', 'TC005', 'Critical', 'High', 'Open', 'DevOps Team', '2024-12-21', 'Payment gateway integration failing in UAT environment', '', '', ''],
      ['DEF003', 'TC012', 'Medium', 'Medium', 'Fixed', 'Frontend Team', '2024-12-20', 'Navigation menu not responsive on tablet devices', 'CSS media queries updated', '2024-12-23', 'Verified'],
      ['DEF004', 'TC015', 'Low', 'Low', 'Closed', 'Backend Team', '2024-12-19', 'Minor spelling error in confirmation message', 'Text updated', '2024-12-20', 'Verified'],
      ['', '', '', '', '', '', '', '', '', '', ''],
      
      // UAT Sign-off Matrix
      ['UAT SIGN-OFF MATRIX', '', '', '', '', '', '', '', '', '', ''],
      ['Business Function', 'Test Cases', 'Business Owner', 'Status', 'Sign-off Date', 'Comments', '', '', '', '', ''],
      ['User Registration', 'TC001, TC002', 'Marketing Manager', 'Approved', '2024-12-23', 'All authentication flows working correctly', '', '', '', '', ''],
      ['Product Catalog', 'TC003, TC007', 'Product Manager', 'Pending', '', 'Waiting for search issue resolution', '', '', '', '', ''],
      ['Shopping Cart', 'TC004, TC010', 'E-commerce Manager', 'In Review', '', 'Testing in progress', '', '', '', '', ''],
      ['Payment Processing', 'TC005', 'Finance Manager', 'Rejected', '', 'Payment gateway issues must be resolved', '', '', '', '', ''],
      ['User Profile', 'TC006', 'Customer Service Manager', 'Not Started', '', 'Awaiting test execution', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', '', '', ''],
      
      // Test Metrics
      ['TEST METRICS & KPIs', '', '', '', '', '', '', '', '', '', ''],
      ['Metric', 'Current Value', 'Target', 'Status', 'Trend', '', '', '', '', '', ''],
      ['Test Coverage', '85%', '90%', 'Below Target', 'Improving', '', '', '', '', '', ''],
      ['Pass Rate', '75%', '95%', 'Below Target', 'Stable', '', '', '', '', '', ''],
      ['Defect Detection Rate', '15%', '< 10%', 'Above Target', 'Increasing', '', '', '', '', '', ''],
      ['Test Execution Rate', '62%', '80%', 'Below Target', 'Improving', '', '', '', '', '', ''],
      ['Critical Defects', '1', '0', 'Above Target', 'Stable', '', '', '', '', '', ''],
      ['UAT Sign-off Rate', '20%', '100%', 'Below Target', 'Starting', '', '', '', '', '', '']
    ];

    const ws = XLSX.utils.aoa_to_sheet(wsData);

    // Set column widths
    ws['!cols'] = [
      { wch: 10 }, // Test ID
      { wch: 18 }, // Test Suite
      { wch: 35 }, // Test Scenario
      { wch: 10 }, // Priority
      { wch: 12 }, // Test Type
      { wch: 12 }, // Status
      { wch: 15 }, // Assigned To
      { wch: 12 }, // Execution Date
      { wch: 40 }, // Expected Result
      { wch: 40 }, // Actual Result
      { wch: 10 }  // Defect ID
    ];

    XLSX.utils.book_append_sheet(workbook, ws, 'Test Plan UAT Tracker');

    // Create Test Planning Framework worksheet
    const frameworkData = [
      ['TEST PLANNING FRAMEWORK', ''],
      ['', ''],
      ['Test Planning Process', ''],
      ['Phase', 'Activities', 'Deliverables', 'Responsible'],
      ['Test Analysis', 'Requirement analysis, risk assessment', 'Test strategy, test plan', 'Test Manager'],
      ['Test Design', 'Test case design, test data preparation', 'Test cases, test scripts', 'Test Analysts'],
      ['Test Environment', 'Environment setup, configuration', 'Test environment, test data', 'Test Admin'],
      ['Test Execution', 'Execute test cases, record results', 'Test results, defect reports', 'Testers'],
      ['Test Closure', 'Exit criteria evaluation, reporting', 'Test summary report', 'Test Manager'],
      ['', ''],
      ['Test Types and Scope', ''],
      ['Test Type', 'Purpose', 'Scope', 'Entry Criteria'],
      ['Unit Testing', 'Test individual components', 'Code modules', 'Code complete'],
      ['Integration Testing', 'Test component interactions', 'Module interfaces', 'Unit tests passed'],
      ['System Testing', 'Test complete system', 'End-to-end functionality', 'Integration complete'],
      ['User Acceptance Testing', 'Validate business requirements', 'Business scenarios', 'System testing passed'],
      ['Performance Testing', 'Verify performance requirements', 'Response time, throughput', 'Stable build available'],
      ['Security Testing', 'Identify security vulnerabilities', 'Authentication, authorization', 'Security requirements defined'],
      ['', ''],
      ['Test Case Design Techniques', ''],
      ['Technique', 'Description', 'Best Used For'],
      ['Equivalence Partitioning', 'Divide inputs into valid/invalid groups', 'Input validation testing'],
      ['Boundary Value Analysis', 'Test at boundaries of input domains', 'Numeric input validation'],
      ['Decision Table Testing', 'Test different combinations of conditions', 'Complex business rules'],
      ['State Transition Testing', 'Test system behavior across states', 'Workflow testing'],
      ['Use Case Testing', 'Test based on user scenarios', 'Functional testing'],
      ['Error Guessing', 'Test based on experience and intuition', 'Exploratory testing'],
      ['', ''],
      ['UAT Best Practices', ''],
      ['Practice', 'Description'],
      ['Early Involvement', 'Involve business users in test planning phase'],
      ['Real Scenarios', 'Use realistic business scenarios for testing'],
      ['Dedicated Environment', 'Provide production-like UAT environment'],
      ['Training', 'Train business users on testing procedures'],
      ['Clear Criteria', 'Define clear acceptance criteria'],
      ['Structured Approach', 'Follow systematic testing approach'],
      ['Documentation', 'Document all test results and decisions'],
      ['Sign-off Process', 'Implement formal sign-off process'],
      ['', ''],
      ['Test Environment Requirements', ''],
      ['Component', 'Requirements', 'Considerations'],
      ['Hardware', 'Production-like specifications', 'Performance testing needs'],
      ['Software', 'Same versions as production', 'License requirements'],
      ['Network', 'Similar network configuration', 'Security and bandwidth'],
      ['Data', 'Representative test data', 'Data privacy and masking'],
      ['Integrations', 'External system connections', 'Mock services if needed'],
      ['Monitoring', 'Performance and error monitoring', 'Real-time visibility'],
      ['', ''],
      ['Entry and Exit Criteria', ''],
      ['Criteria Type', 'Entry Criteria', 'Exit Criteria'],
      ['System Testing', 'Integration testing complete, Stable build available', 'All test cases executed, Critical defects resolved'],
      ['UAT', 'System testing complete, UAT environment ready', 'Business sign-off obtained, No critical defects'],
      ['Performance', 'Functional testing complete, Performance environment ready', 'Performance targets met, Load testing complete'],
      ['Security', 'Security requirements defined, Secure environment available', 'Security vulnerabilities addressed, Security sign-off'],
      ['', ''],
      ['Risk Management', ''],
      ['Risk Category', 'Risk Description', 'Mitigation Strategy'],
      ['Resource', 'Insufficient testing resources', 'Cross-train team members, hire contractors'],
      ['Schedule', 'Testing timeline too aggressive', 'Prioritize critical test cases, parallel execution'],
      ['Environment', 'Environment instability', 'Implement environment monitoring, backup plans'],
      ['Data', 'Inadequate test data', 'Automated data generation, data refresh procedures'],
      ['Requirements', 'Changing requirements', 'Impact assessment process, change control'],
      ['Quality', 'Poor application quality', 'Early testing, developer testing emphasis'],
      ['', ''],
      ['Test Metrics and KPIs', ''],
      ['Metric', 'Formula', 'Target', 'Frequency'],
      ['Test Coverage', '(Requirements Tested / Total Requirements) × 100', '> 90%', 'Weekly'],
      ['Pass Rate', '(Passed Tests / Total Tests) × 100', '> 95%', 'Daily'],
      ['Defect Detection Rate', '(Defects Found / Total Tests) × 100', '< 10%', 'Weekly'],
      ['Test Execution Rate', '(Tests Executed / Total Tests) × 100', '> 80%', 'Daily'],
      ['Defect Resolution Rate', '(Defects Resolved / Total Defects) × 100', '> 90%', 'Weekly'],
      ['Test Productivity', 'Test Cases Executed / Tester / Day', '> 10', 'Weekly'],
      ['', '']
    ];

    const frameworkWs = XLSX.utils.aoa_to_sheet(frameworkData);
    frameworkWs['!cols'] = [{ wch: 25 }, { wch: 45 }, { wch: 25 }];
    
    XLSX.utils.book_append_sheet(workbook, frameworkWs, 'Test Framework');

    // Create Test Templates worksheet
    const templatesData = [
      ['TEST CASE TEMPLATES', ''],
      ['', ''],
      ['Functional Test Case Template', ''],
      ['Field', 'Description', 'Example'],
      ['Test ID', 'Unique identifier for test case', 'TC001'],
      ['Test Suite', 'Group of related test cases', 'User Authentication'],
      ['Test Scenario', 'High-level description of what to test', 'User login with valid credentials'],
      ['Test Steps', 'Detailed steps to execute', '1. Navigate to login page 2. Enter username 3. Enter password 4. Click Login'],
      ['Test Data', 'Input data required for test', 'Username: testuser, Password: Test123!'],
      ['Expected Result', 'Expected outcome of the test', 'User successfully logs in and redirects to dashboard'],
      ['Actual Result', 'Actual outcome when executed', 'User logged in successfully'],
      ['Status', 'Current status of test case', 'Passed'],
      ['', ''],
      ['UAT Test Case Template', ''],
      ['Field', 'Description', 'Example'],
      ['Business Process', 'Business process being tested', 'Order Management'],
      ['User Role', 'Type of user performing the test', 'Customer Service Representative'],
      ['Business Scenario', 'Real-world scenario', 'Process a customer return request'],
      ['Prerequisites', 'Conditions that must be met', 'Customer order exists, Return policy defined'],
      ['Business Steps', 'Business-focused test steps', '1. Receive return request 2. Verify order details 3. Process refund'],
      ['Acceptance Criteria', 'Business acceptance criteria', 'Refund processed within 5 business days'],
      ['Business Validation', 'How success is measured', 'Customer receives refund confirmation email'],
      ['', ''],
      ['Performance Test Case Template', ''],
      ['Field', 'Description', 'Example'],
      ['Performance Type', 'Type of performance test', 'Load Testing'],
      ['User Load', 'Number of concurrent users', '100 concurrent users'],
      ['Duration', 'Test execution duration', '30 minutes'],
      ['Performance Metrics', 'Metrics to measure', 'Response time, Throughput, Error rate'],
      ['Performance Targets', 'Expected performance criteria', 'Response time < 3 seconds, Error rate < 1%'],
      ['Load Pattern', 'How load is applied', 'Gradual ramp-up over 5 minutes'],
      ['Monitoring Points', 'What to monitor during test', 'CPU, Memory, Database connections'],
      ['', ''],
      ['Security Test Case Template', ''],
      ['Field', 'Description', 'Example'],
      ['Security Category', 'Type of security test', 'Authentication'],
      ['Vulnerability Type', 'Specific vulnerability to test', 'SQL Injection'],
      ['Attack Vector', 'How the attack is simulated', 'Malicious SQL in input fields'],
      ['Security Control', 'Security mechanism being tested', 'Input validation and parameterized queries'],
      ['Expected Behavior', 'How system should respond', 'Reject malicious input, log security event'],
      ['Risk Level', 'Risk level if vulnerability exists', 'High'],
      ['Compliance', 'Relevant compliance requirements', 'OWASP Top 10, PCI DSS'],
      ['', ''],
      ['Integration Test Case Template', ''],
      ['Field', 'Description', 'Example'],
      ['Integration Point', 'Systems being integrated', 'Payment Gateway Integration'],
      ['Interface Type', 'Type of interface', 'REST API'],
      ['Integration Scenario', 'What integration to test', 'Process payment transaction'],
      ['Data Flow', 'Direction of data', 'Application → Payment Gateway → Bank'],
      ['Error Scenarios', 'Failure conditions to test', 'Network timeout, Invalid card, Insufficient funds'],
      ['Recovery Actions', 'How system should recover', 'Retry mechanism, Error notification'],
      ['Dependencies', 'External dependencies', 'Payment gateway availability, Bank network'],
      ['', ''],
      ['Regression Test Case Template', ''],
      ['Field', 'Description', 'Example'],
      ['Original Feature', 'Feature that was modified', 'User Authentication'],
      ['Change Description', 'What was changed', 'Added two-factor authentication'],
      ['Impact Area', 'Areas that might be affected', 'Login process, Password reset, User session'],
      ['Regression Scope', 'Scope of regression testing', 'All authentication-related functionality'],
      ['Automation Status', 'Can this be automated', 'Yes - Selenium automation available'],
      ['Execution Frequency', 'How often to run', 'Every build deployment'],
      ['Priority', 'Execution priority', 'High - Core functionality'],
      ['', ''],
      ['Mobile Test Case Template', ''],
      ['Field', 'Description', 'Example'],
      ['Device Category', 'Type of mobile device', 'Smartphone'],
      ['Operating System', 'Mobile OS and version', 'iOS 15.0, Android 12'],
      ['Screen Size', 'Device screen specifications', '6.1 inch, 1170x2532 resolution'],
      ['Network Condition', 'Network type and speed', '4G LTE, WiFi, Offline'],
      ['Orientation', 'Device orientation', 'Portrait, Landscape'],
      ['Touch Gestures', 'Gestures to test', 'Tap, Swipe, Pinch-to-zoom'],
      ['Mobile-Specific Features', 'Mobile capabilities', 'Camera, GPS, Push notifications'],
      ['', '']
    ];

    const templatesWs = XLSX.utils.aoa_to_sheet(templatesData);
    templatesWs['!cols'] = [{ wch: 20 }, { wch: 35 }, { wch: 40 }];
    
    XLSX.utils.book_append_sheet(workbook, templatesWs, 'Test Templates');

    // Generate and download file
    const fileName = 'Test_Plan_UAT_Tracker_Template.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  const getTestStats = () => {
    return {
      passed: testCases.filter(tc => tc.status === 'Passed').length,
      failed: testCases.filter(tc => tc.status === 'Failed').length,
      inProgress: testCases.filter(tc => tc.status === 'In Progress').length,
      blocked: testCases.filter(tc => tc.status === 'Blocked').length,
      notStarted: testCases.filter(tc => tc.status === 'Not Started').length,
      highPriority: testCases.filter(tc => tc.priority === 'High').length,
      passRate: Math.round((testCases.filter(tc => tc.status === 'Passed').length / testCases.filter(tc => tc.status !== 'Not Started').length) * 100)
    };
  };

  const stats = getTestStats();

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
                  <TestTube className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Test Plan &
                  <span className="text-accent-400"> UAT Tracker</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Comprehensive testing plan with user acceptance testing tracking, test cases, and defect management. 
                  Ensure quality delivery with structured test execution and business sign-off processes.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Quality Assurance</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Format</div>
                    <div className="text-white">Excel (.xlsx)</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Worksheets</div>
                    <div className="text-white">3 Comprehensive</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Usage</div>
                    <div className="text-white">Test Management</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <TestTube className="h-32 w-32 opacity-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Template Preview */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-7xl mx-auto">
            
            {/* Controls */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 border border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-700">Test Execution Overview</h2>
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      Passed: {stats.passed}
                    </span>
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                      Failed: {stats.failed}
                    </span>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      In Progress: {stats.inProgress}
                    </span>
                    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                      Pass Rate: {stats.passRate}%
                    </span>
                  </div>
                </div>
                <button 
                  onClick={downloadExcel}
                  className="btn btn-accent rounded-xl px-6 py-3 font-semibold flex items-center gap-2 hover:shadow-lg transition-all"
                >
                  <Download className="h-4 w-4" />
                  Download Template
                </button>
              </div>
            </div>

            {/* Test Cases Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {testCases.map((testCase, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                        testCase.status === 'Passed' ? 'bg-green-600' :
                        testCase.status === 'Failed' ? 'bg-red-600' :
                        testCase.status === 'In Progress' ? 'bg-blue-600' :
                        testCase.status === 'Blocked' ? 'bg-orange-600' :
                        'bg-gray-600'
                      }`}>
                        {testCase.id.replace('TC', '')}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{testCase.id}</h3>
                        <p className="text-sm text-gray-600">{testCase.testSuite}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        testCase.priority === 'High' ? 'bg-red-100 text-red-700' :
                        testCase.priority === 'Medium' ? 'bg-orange-100 text-orange-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {testCase.priority}
                      </span>
                      <span className="text-xs px-2 py-1 rounded-full font-medium bg-blue-100 text-blue-700">
                        {testCase.testType}
                      </span>
                    </div>
                  </div>
                  
                  {/* Test Scenario */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Test Scenario:</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{testCase.testScenario}</p>
                  </div>
                  
                  {/* Expected Result */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Expected Result:</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{testCase.expectedResult}</p>
                  </div>
                  
                  {/* Status and Assignment */}
                  <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-4">
                      <span className={`px-2 py-1 rounded-full font-medium ${
                        testCase.status === 'Passed' ? 'bg-green-100 text-green-700' :
                        testCase.status === 'Failed' ? 'bg-red-100 text-red-700' :
                        testCase.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                        testCase.status === 'Blocked' ? 'bg-orange-100 text-orange-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {testCase.status}
                      </span>
                      {testCase.defectId && (
                        <span className="text-red-600 font-medium">
                          Defect: {testCase.defectId}
                        </span>
                      )}
                    </div>
                    <div className="text-gray-500">
                      <div>Assigned: {testCase.assignedTo}</div>
                      {testCase.executionDate && (
                        <div>Executed: {testCase.executionDate}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Features Grid */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Template Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TestTube className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Test Management</h4>
                  <p className="text-sm text-gray-600">Comprehensive test case management with execution tracking</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <CheckSquare className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">UAT Tracking</h4>
                  <p className="text-sm text-gray-600">Business user acceptance testing with sign-off matrix</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Defect Management</h4>
                  <p className="text-sm text-gray-600">Integrated defect tracking with resolution workflow</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Users className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Test Framework</h4>
                  <p className="text-sm text-gray-600">Best practices framework with templates and metrics</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Ensure Quality Delivery?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> test management</span> and UAT tracking capabilities.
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

export default TestPlanUatTrackerTemplate; 