import React, { useState, useEffect } from 'react';
import { Download, FileText, Calendar, User, CheckCircle, Clock, AlertCircle, ArrowLeft, Target, Users, Clipboard, TestTube } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as XLSX from 'xlsx';

interface AcceptanceCriteria {
  id: string;
  userStory: string;
  priority: 'Must Have' | 'Should Have' | 'Could Have' | 'Won\'t Have';
  criteria: string;
  givenWhenThen: {
    given: string;
    when: string;
    then: string;
  };
  testScenarios: string[];
  status: 'Draft' | 'Review' | 'Approved' | 'Testing' | 'Accepted';
  assignedTo: string;
}

const AcceptanceCriteriaTemplate: React.FC = () => {
  const [acceptanceCriteria, setAcceptanceCriteria] = useState<AcceptanceCriteria[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Initialize acceptance criteria data
    const criteriaData: AcceptanceCriteria[] = [
      {
        id: "AC001",
        userStory: "As a customer, I want to log into my account so that I can access my personal dashboard",
        priority: "Must Have",
        criteria: "User should be able to authenticate using email and password with proper validation",
        givenWhenThen: {
          given: "I am on the login page with valid credentials",
          when: "I enter my email and password and click Login",
          then: "I should be redirected to my personal dashboard"
        },
        testScenarios: [
          "Valid email and password login",
          "Invalid email format validation",
          "Incorrect password handling",
          "Account lockout after failed attempts"
        ],
        status: "Approved",
        assignedTo: "QA Team"
      },
      {
        id: "AC002",
        userStory: "As a user, I want to search for products so that I can find items I'm interested in",
        priority: "Must Have",
        criteria: "Search functionality should return relevant results with filtering and sorting options",
        givenWhenThen: {
          given: "I am on the product catalog page",
          when: "I enter a search term and apply filters",
          then: "I should see relevant products matching my criteria"
        },
        testScenarios: [
          "Basic keyword search functionality",
          "Filter by category and price range",
          "Sort results by relevance and price",
          "No results found message display"
        ],
        status: "Testing",
        assignedTo: "Development Team"
      },
      {
        id: "AC003",
        userStory: "As a customer, I want to save items to my wishlist so that I can purchase them later",
        priority: "Should Have",
        criteria: "Users should be able to add/remove items from wishlist with persistent storage",
        givenWhenThen: {
          given: "I am viewing a product detail page while logged in",
          when: "I click the 'Add to Wishlist' button",
          then: "The item should be saved to my wishlist and button should show 'Remove from Wishlist'"
        },
        testScenarios: [
          "Add item to wishlist when logged in",
          "Remove item from wishlist",
          "Wishlist persistence across sessions",
          "Maximum wishlist size validation"
        ],
        status: "Review",
        assignedTo: "Product Owner"
      },
      {
        id: "AC004",
        userStory: "As an admin, I want to manage user accounts so that I can maintain system security",
        priority: "Must Have",
        criteria: "Admin should be able to view, edit, disable, and reset user accounts with audit trail",
        givenWhenThen: {
          given: "I am logged in as an admin on the user management page",
          when: "I select a user and choose an action (edit, disable, reset)",
          then: "The action should be executed and logged in the audit trail"
        },
        testScenarios: [
          "View user account details",
          "Edit user profile information",
          "Disable/enable user accounts",
          "Reset user passwords with notification"
        ],
        status: "Draft",
        assignedTo: "Business Analyst"
      },
      {
        id: "AC005",
        userStory: "As a mobile user, I want the app to work offline so that I can access basic features without internet",
        priority: "Could Have",
        criteria: "App should cache essential data and provide offline functionality for core features",
        givenWhenThen: {
          given: "I have used the app with internet connection and then go offline",
          when: "I open the app without internet connection",
          then: "I should be able to view cached content and perform basic operations"
        },
        testScenarios: [
          "View cached product catalog offline",
          "Access saved wishlist items offline",
          "Sync data when connection restored",
          "Offline mode indicator display"
        ],
        status: "Draft",
        assignedTo: "Mobile Team"
      },
      {
        id: "AC006",
        userStory: "As a customer, I want to receive email notifications so that I stay informed about my orders",
        priority: "Should Have",
        criteria: "System should send timely email notifications for order events with opt-out capability",
        givenWhenThen: {
          given: "I have placed an order and have email notifications enabled",
          when: "My order status changes (confirmed, shipped, delivered)",
          then: "I should receive an email notification with order details and tracking information"
        },
        testScenarios: [
          "Order confirmation email sending",
          "Shipping notification with tracking",
          "Delivery confirmation email",
          "Email preference management"
        ],
        status: "Approved",
        assignedTo: "Backend Team"
      }
    ];

    setAcceptanceCriteria(criteriaData);
  }, []);

  const downloadExcel = () => {
    // Create workbook and worksheet
    const workbook = XLSX.utils.book_new();
    
    // Create Acceptance Criteria worksheet
    const wsData = [
      // Header
      ['ACCEPTANCE CRITERIA TEMPLATE', '', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      
      // Project Information
      ['PROJECT INFORMATION', '', '', '', '', '', '', '', ''],
      ['Project Name:', 'E-commerce Platform Enhancement', '', '', '', '', '', '', ''],
      ['Sprint/Release:', 'Sprint 5 - Q1 2025', '', '', '', '', '', '', ''],
      ['Product Owner:', 'Jennifer Smith', '', '', '', '', '', '', ''],
      ['Scrum Master:', 'Mike Johnson', '', '', '', '', '', '', ''],
      ['Date Created:', 'December 23, 2024', '', '', '', '', '', '', ''],
      ['Last Updated:', 'December 23, 2024', '', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      
      // Acceptance Criteria Summary
      ['ACCEPTANCE CRITERIA SUMMARY', '', '', '', '', '', '', '', ''],
      ['Status', 'Count', 'Percentage', '', '', '', '', '', ''],
      ['Draft', '2', '33%', '', '', '', '', '', ''],
      ['Review', '1', '17%', '', '', '', '', '', ''],
      ['Approved', '2', '33%', '', '', '', '', '', ''],
      ['Testing', '1', '17%', '', '', '', '', '', ''],
      ['Accepted', '0', '0%', '', '', '', '', '', ''],
      ['TOTAL', '6', '100%', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      
      // Priority Breakdown
      ['PRIORITY BREAKDOWN', '', '', '', '', '', '', '', ''],
      ['Priority', 'Count', 'Status Distribution', '', '', '', '', '', ''],
      ['Must Have', '3', 'Draft: 1, Approved: 1, Testing: 1', '', '', '', '', '', ''],
      ['Should Have', '2', 'Review: 1, Approved: 1', '', '', '', '', '', ''],
      ['Could Have', '1', 'Draft: 1', '', '', '', '', '', ''],
      ['Won\'t Have', '0', 'None', '', '', '', '', '', ''],
      ['', '', '', '', '', '', '', '', ''],
      
      // Detailed Acceptance Criteria
      ['DETAILED ACCEPTANCE CRITERIA', '', '', '', '', '', '', '', ''],
      ['AC ID', 'User Story', 'Priority', 'Acceptance Criteria', 'Given-When-Then', 'Test Scenarios', 'Status', 'Assigned To', 'Notes'],
      
      // AC001 - Login
      ['AC001', 'As a customer, I want to log into my account so that I can access my personal dashboard', 'Must Have', 
       'User should be able to authenticate using email and password with proper validation', 
       'GIVEN: I am on the login page with valid credentials; WHEN: I enter my email and password and click Login; THEN: I should be redirected to my personal dashboard',
       '1. Valid email and password login; 2. Invalid email format validation; 3. Incorrect password handling; 4. Account lockout after failed attempts',
       'Approved', 'QA Team', 'Security requirements included'],
      
      // AC002 - Search
      ['AC002', 'As a user, I want to search for products so that I can find items I\'m interested in', 'Must Have',
       'Search functionality should return relevant results with filtering and sorting options',
       'GIVEN: I am on the product catalog page; WHEN: I enter a search term and apply filters; THEN: I should see relevant products matching my criteria',
       '1. Basic keyword search functionality; 2. Filter by category and price range; 3. Sort results by relevance and price; 4. No results found message display',
       'Testing', 'Development Team', 'Performance testing required'],
      
      // AC003 - Wishlist
      ['AC003', 'As a customer, I want to save items to my wishlist so that I can purchase them later', 'Should Have',
       'Users should be able to add/remove items from wishlist with persistent storage',
       'GIVEN: I am viewing a product detail page while logged in; WHEN: I click the \'Add to Wishlist\' button; THEN: The item should be saved to my wishlist and button should show \'Remove from Wishlist\'',
       '1. Add item to wishlist when logged in; 2. Remove item from wishlist; 3. Wishlist persistence across sessions; 4. Maximum wishlist size validation',
       'Review', 'Product Owner', 'Database schema ready'],
      
      // AC004 - Admin
      ['AC004', 'As an admin, I want to manage user accounts so that I can maintain system security', 'Must Have',
       'Admin should be able to view, edit, disable, and reset user accounts with audit trail',
       'GIVEN: I am logged in as an admin on the user management page; WHEN: I select a user and choose an action (edit, disable, reset); THEN: The action should be executed and logged in the audit trail',
       '1. View user account details; 2. Edit user profile information; 3. Disable/enable user accounts; 4. Reset user passwords with notification',
       'Draft', 'Business Analyst', 'Awaiting security review'],
      
      // AC005 - Offline
      ['AC005', 'As a mobile user, I want the app to work offline so that I can access basic features without internet', 'Could Have',
       'App should cache essential data and provide offline functionality for core features',
       'GIVEN: I have used the app with internet connection and then go offline; WHEN: I open the app without internet connection; THEN: I should be able to view cached content and perform basic operations',
       '1. View cached product catalog offline; 2. Access saved wishlist items offline; 3. Sync data when connection restored; 4. Offline mode indicator display',
       'Draft', 'Mobile Team', 'Technical feasibility study needed'],
      
      // AC006 - Notifications
      ['AC006', 'As a customer, I want to receive email notifications so that I stay informed about my orders', 'Should Have',
       'System should send timely email notifications for order events with opt-out capability',
       'GIVEN: I have placed an order and have email notifications enabled; WHEN: My order status changes (confirmed, shipped, delivered); THEN: I should receive an email notification with order details and tracking information',
       '1. Order confirmation email sending; 2. Shipping notification with tracking; 3. Delivery confirmation email; 4. Email preference management',
       'Approved', 'Backend Team', 'Email templates ready'],
      
      ['', '', '', '', '', '', '', '', ''],
      
      // Test Scenarios Detail
      ['DETAILED TEST SCENARIOS', '', '', '', '', '', '', '', ''],
      ['AC ID', 'Scenario #', 'Test Scenario', 'Expected Result', 'Test Data', 'Prerequisites', 'Test Type', 'Priority', 'Status'],
      
      // Login scenarios
      ['AC001', '1', 'Valid email and password login', 'User successfully logs in and redirects to dashboard', 'Valid user credentials', 'User account exists', 'Functional', 'High', 'Ready'],
      ['AC001', '2', 'Invalid email format validation', 'Error message displayed for invalid email', 'Invalid email formats', 'Login page loaded', 'Validation', 'High', 'Ready'],
      ['AC001', '3', 'Incorrect password handling', 'Appropriate error message shown', 'Wrong passwords', 'Valid user account', 'Negative', 'High', 'Ready'],
      ['AC001', '4', 'Account lockout after failed attempts', 'Account locked after 5 failed attempts', 'Multiple wrong passwords', 'Active user account', 'Security', 'Medium', 'Ready'],
      
      // Search scenarios
      ['AC002', '1', 'Basic keyword search functionality', 'Relevant products displayed', 'Product keywords', 'Product catalog loaded', 'Functional', 'High', 'In Progress'],
      ['AC002', '2', 'Filter by category and price range', 'Filtered results shown correctly', 'Category and price filters', 'Search results available', 'Functional', 'High', 'In Progress'],
      ['AC002', '3', 'Sort results by relevance and price', 'Results sorted as selected', 'Search results', 'Filtered results available', 'Functional', 'Medium', 'Pending'],
      ['AC002', '4', 'No results found message display', 'Appropriate message shown', 'Non-existent search terms', 'Search functionality active', 'Edge Case', 'Low', 'Pending'],
      
      ['', '', '', '', '', '', '', '', ''],
      
      // Traceability Matrix
      ['REQUIREMENTS TRACEABILITY MATRIX', '', '', '', '', '', '', '', ''],
      ['Requirement ID', 'User Story', 'Acceptance Criteria', 'Test Cases', 'Development Status', 'Test Status', 'Business Value', 'Risk Level', 'Dependencies'],
      ['REQ-001', 'User Authentication', 'AC001', 'TC001-TC004', 'Complete', 'Passed', 'High', 'Medium', 'Security framework'],
      ['REQ-002', 'Product Search', 'AC002', 'TC005-TC008', 'In Progress', 'In Progress', 'High', 'Low', 'Search engine'],
      ['REQ-003', 'Wishlist Management', 'AC003', 'TC009-TC012', 'Not Started', 'Not Started', 'Medium', 'Low', 'User authentication'],
      ['REQ-004', 'User Administration', 'AC004', 'TC013-TC016', 'Not Started', 'Not Started', 'High', 'High', 'Security framework'],
      ['REQ-005', 'Offline Functionality', 'AC005', 'TC017-TC020', 'Not Started', 'Not Started', 'Low', 'High', 'Caching framework'],
      ['REQ-006', 'Email Notifications', 'AC006', 'TC021-TC024', 'In Progress', 'Not Started', 'Medium', 'Low', 'Email service'],
      ['', '', '', '', '', '', '', '', ''],
      
      // Review and Approval
      ['REVIEW AND APPROVAL WORKFLOW', '', '', '', '', '', '', '', ''],
      ['AC ID', 'Created By', 'Creation Date', 'Reviewed By', 'Review Date', 'Approved By', 'Approval Date', 'Comments', 'Next Action'],
      ['AC001', 'Business Analyst', '2024-12-20', 'Product Owner', '2024-12-21', 'Stakeholder', '2024-12-22', 'Approved with minor changes', 'Proceed to testing'],
      ['AC002', 'Business Analyst', '2024-12-21', 'Technical Lead', '2024-12-22', 'Product Owner', '2024-12-23', 'Performance requirements added', 'Continue development'],
      ['AC003', 'Product Owner', '2024-12-22', '', '', '', '', 'Awaiting technical review', 'Schedule review meeting'],
      ['AC004', 'Business Analyst', '2024-12-23', '', '', '', '', 'Security review required', 'Schedule security review'],
      ['AC005', 'Mobile Team Lead', '2024-12-23', '', '', '', '', 'Feasibility study in progress', 'Complete technical analysis'],
      ['AC006', 'Business Analyst', '2024-12-20', 'Product Owner', '2024-12-21', 'Marketing Team', '2024-12-22', 'Email templates approved', 'Proceed to development'],
      ['', '', '', '', '', '', '', '', '']
    ];

    const ws = XLSX.utils.aoa_to_sheet(wsData);

    // Set column widths
    ws['!cols'] = [
      { wch: 10 }, // AC ID
      { wch: 50 }, // User Story/Description
      { wch: 12 }, // Priority
      { wch: 40 }, // Criteria/Result
      { wch: 60 }, // Given-When-Then/Test Data
      { wch: 40 }, // Test Scenarios/Prerequisites
      { wch: 12 }, // Status/Type
      { wch: 15 }, // Assigned/Priority
      { wch: 25 }  // Notes/Status
    ];

    XLSX.utils.book_append_sheet(workbook, ws, 'Acceptance Criteria');

    // Create AC Framework worksheet
    const frameworkData = [
      ['ACCEPTANCE CRITERIA FRAMEWORK', ''],
      ['', ''],
      ['Definition and Purpose', ''],
      ['Acceptance Criteria are conditions that a software product must satisfy to be accepted by a user, customer, or other stakeholder.'],
      ['They define the boundaries of a user story and are used to confirm when a story is completed and working as expected.'],
      ['', ''],
      ['INVEST Principles for User Stories', ''],
      ['Principle', 'Description', 'Application to AC'],
      ['Independent', 'Stories should be independent of each other', 'AC should not depend on other stories'],
      ['Negotiable', 'Stories are not explicit contracts', 'AC can be discussed and refined'],
      ['Valuable', 'Stories must deliver value to users', 'AC should reflect business value'],
      ['Estimable', 'Stories should be estimable', 'AC should be clear enough to estimate'],
      ['Small', 'Stories should be small', 'AC should be focused and specific'],
      ['Testable', 'Stories should be testable', 'AC must be verifiable and testable'],
      ['', ''],
      ['Given-When-Then Format', ''],
      ['Component', 'Purpose', 'Example'],
      ['Given', 'Sets up the initial context/state', 'Given I am logged in as a customer'],
      ['When', 'Describes the action/event', 'When I click the "Add to Cart" button'],
      ['Then', 'Specifies the expected outcome', 'Then the item should be added to my cart'],
      ['', ''],
      ['Alternative Formats', ''],
      ['Format', 'When to Use', 'Example'],
      ['Scenario Outline', 'Multiple similar test cases', 'Scenario Outline: Login with different user types'],
      ['Rule-Based', 'Business rules validation', 'Rule: Users must be over 18 to purchase alcohol'],
      ['Checklist', 'Simple verification items', 'Checklist: [ ] Email sent [ ] Database updated'],
      ['Examples Table', 'Data-driven scenarios', 'Examples: | Username | Password | Result |'],
      ['', ''],
      ['AC Quality Criteria', ''],
      ['Quality Aspect', 'Good Practice', 'Poor Practice'],
      ['Clarity', 'Clear, unambiguous language', 'Vague or confusing terms'],
      ['Testability', 'Specific, measurable outcomes', 'Abstract or subjective criteria'],
      ['Completeness', 'Covers all important scenarios', 'Missing edge cases or error conditions'],
      ['Consistency', 'Consistent terminology and format', 'Mixed formats and terminology'],
      ['Feasibility', 'Technically and business feasible', 'Unrealistic or impossible requirements'],
      ['', ''],
      ['Common AC Patterns', ''],
      ['Pattern', 'Description', 'Template'],
      ['Authentication', 'User login and access control', 'Given user credentials, When login attempted, Then access granted/denied'],
      ['Data Validation', 'Input validation and error handling', 'Given invalid input, When form submitted, Then error message displayed'],
      ['CRUD Operations', 'Create, Read, Update, Delete', 'Given entity exists, When operation performed, Then result confirmed'],
      ['Workflow', 'Multi-step business processes', 'Given process state, When action taken, Then next state reached'],
      ['Integration', 'System interactions', 'Given external system available, When request sent, Then response received'],
      ['', ''],
      ['AC Review Checklist', ''],
      ['Check Item', 'Description'],
      ['Business Value', 'Does the AC deliver clear business value?'],
      ['User Perspective', 'Is it written from the user\'s perspective?'],
      ['Testable', 'Can it be objectively tested?'],
      ['Complete', 'Does it cover all important scenarios?'],
      ['Realistic', 'Is it technically and business feasible?'],
      ['Independent', 'Can it be implemented independently?'],
      ['Consistent', 'Does it use consistent terminology?'],
      ['Measurable', 'Are the outcomes measurable?'],
      ['', ''],
      ['Status Definitions', ''],
      ['Status', 'Description', 'Next Action'],
      ['Draft', 'Initial version, not yet reviewed', 'Submit for review'],
      ['Review', 'Under review by stakeholders', 'Address feedback and revise'],
      ['Approved', 'Approved by all stakeholders', 'Begin development'],
      ['Testing', 'Being tested against criteria', 'Complete testing and validate'],
      ['Accepted', 'Meets all criteria and accepted', 'Story complete'],
      ['Rejected', 'Does not meet criteria', 'Revise and resubmit'],
      ['', ''],
      ['Best Practices', ''],
      ['Practice', 'Description'],
      ['Collaborative Writing', 'Include developers, testers, and PO in AC creation'],
      ['Early Definition', 'Define AC during story creation, not during development'],
      ['Regular Review', 'Review and update AC as understanding evolves'],
      ['Test-First Approach', 'Write test cases directly from AC'],
      ['Continuous Refinement', 'Refine AC based on feedback and learning'],
      ['Documentation', 'Keep AC up-to-date and accessible'],
      ['Traceability', 'Maintain links between requirements, AC, and tests'],
      ['', '']
    ];

    const frameworkWs = XLSX.utils.aoa_to_sheet(frameworkData);
    frameworkWs['!cols'] = [{ wch: 25 }, { wch: 50 }, { wch: 30 }];
    
    XLSX.utils.book_append_sheet(workbook, frameworkWs, 'AC Framework');

    // Create Templates worksheet
    const templatesData = [
      ['ACCEPTANCE CRITERIA TEMPLATES', ''],
      ['', ''],
      ['User Story Template', ''],
      ['As a [user type], I want [functionality] so that [benefit/value]'],
      ['', ''],
      ['Basic AC Template', ''],
      ['Field', 'Description', 'Example'],
      ['User Story', 'The user story being defined', 'As a customer, I want to reset my password'],
      ['Priority', 'MoSCoW priority (Must/Should/Could/Won\'t)', 'Must Have'],
      ['Acceptance Criteria', 'Plain language criteria', 'User should receive password reset email'],
      ['Given-When-Then', 'Structured scenario format', 'Given valid email, When reset requested, Then email sent'],
      ['Test Scenarios', 'List of test cases', '1. Valid email 2. Invalid email 3. Email delivery'],
      ['Definition of Done', 'Completion criteria', 'Code complete, tested, documented'],
      ['', ''],
      ['E-commerce AC Templates', ''],
      ['Scenario', 'Template'],
      ['User Registration', 'Given I am on the registration page, When I fill in valid details and submit, Then my account should be created and I should receive a confirmation email'],
      ['Product Search', 'Given I am on the search page, When I enter a product name and click search, Then I should see relevant products with images and prices'],
      ['Add to Cart', 'Given I am viewing a product, When I click "Add to Cart", Then the item should be added and cart count should increase'],
      ['Checkout Process', 'Given I have items in my cart, When I proceed to checkout and complete payment, Then my order should be confirmed and I should receive an order number'],
      ['Order Tracking', 'Given I have placed an order, When I check order status, Then I should see current status and tracking information'],
      ['', ''],
      ['Mobile App AC Templates', ''],
      ['Scenario', 'Template'],
      ['Offline Functionality', 'Given I am using the app offline, When I perform [action], Then I should [see cached data/receive offline message]'],
      ['Push Notifications', 'Given I have notifications enabled, When [event] occurs, Then I should receive a push notification with relevant information'],
      ['Touch Gestures', 'Given I am on [screen], When I perform [gesture], Then the app should respond with [action]'],
      ['Performance', 'Given I am using the app, When I [perform action], Then the response time should be less than [X] seconds'],
      ['', ''],
      ['API AC Templates', ''],
      ['Scenario', 'Template'],
      ['Successful Request', 'Given valid request parameters, When API is called, Then it should return 200 status with expected data format'],
      ['Error Handling', 'Given invalid request parameters, When API is called, Then it should return appropriate error status and message'],
      ['Authentication', 'Given valid/invalid credentials, When authentication endpoint is called, Then appropriate response should be returned'],
      ['Rate Limiting', 'Given API rate limit is reached, When additional requests are made, Then 429 status should be returned'],
      ['', ''],
      ['Security AC Templates', ''],
      ['Scenario', 'Template'],
      ['Access Control', 'Given a user with [role], When they attempt to access [resource], Then they should [be granted/denied] access'],
      ['Data Encryption', 'Given sensitive data is stored/transmitted, When data is accessed, Then it should be properly encrypted'],
      ['Session Management', 'Given a user session, When [timeout/logout] occurs, Then the session should be properly terminated'],
      ['Audit Trail', 'Given a security event occurs, When the event is processed, Then it should be logged with appropriate details'],
      ['', ''],
      ['Performance AC Templates', ''],
      ['Scenario', 'Template'],
      ['Response Time', 'Given normal system load, When [action] is performed, Then response time should be less than [X] seconds'],
      ['Throughput', 'Given concurrent users, When system is under load, Then it should handle [X] transactions per second'],
      ['Scalability', 'Given increased load, When system resources are scaled, Then performance should be maintained'],
      ['Resource Usage', 'Given system operation, When monitoring resources, Then CPU/memory usage should be within acceptable limits'],
      ['', '']
    ];

    const templatesWs = XLSX.utils.aoa_to_sheet(templatesData);
    templatesWs['!cols'] = [{ wch: 25 }, { wch: 60 }];
    
    XLSX.utils.book_append_sheet(workbook, templatesWs, 'AC Templates');

    // Generate and download file
    const fileName = 'Acceptance_Criteria_Template.xlsx';
    XLSX.writeFile(workbook, fileName);
  };

  const getCriteriaStats = () => {
    return {
      draft: acceptanceCriteria.filter(ac => ac.status === 'Draft').length,
      review: acceptanceCriteria.filter(ac => ac.status === 'Review').length,
      approved: acceptanceCriteria.filter(ac => ac.status === 'Approved').length,
      testing: acceptanceCriteria.filter(ac => ac.status === 'Testing').length,
      accepted: acceptanceCriteria.filter(ac => ac.status === 'Accepted').length,
      mustHave: acceptanceCriteria.filter(ac => ac.priority === 'Must Have').length
    };
  };

  const stats = getCriteriaStats();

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
                  <Clipboard className="h-5 w-5 mr-2 text-accent-400" />
                  <span className="text-accent-400 font-medium">Excel Template</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                  Acceptance Criteria
                  <span className="text-accent-400"> Template</span>
                </h1>
                <p className="text-xl text-gray-100 mb-8 max-w-3xl leading-relaxed">
                  Define clear acceptance criteria for user stories and requirements with Given-When-Then format. 
                  Ensure testable, specific criteria that drive development and testing activities.
                </p>
                
                {/* Template Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                    <div className="text-accent-400 font-semibold mb-1">Template Type</div>
                    <div className="text-white">Requirements</div>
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
                    <div className="text-white">Story Definition</div>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block">
                <Clipboard className="h-32 w-32 opacity-20" />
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
                  <h2 className="text-lg font-semibold text-gray-700">Acceptance Criteria Overview</h2>
                  <div className="flex gap-2 flex-wrap">
                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                      Draft: {stats.draft}
                    </span>
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                      Review: {stats.review}
                    </span>
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      Approved: {stats.approved}
                    </span>
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      Must Have: {stats.mustHave}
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

            {/* Acceptance Criteria Grid */}
            <div className="grid grid-cols-1 gap-6 mb-8">
              {acceptanceCriteria.map((ac, index) => (
                <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {ac.id.replace('AC', '')}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{ac.id}</h3>
                        <p className="text-sm text-gray-600">{ac.assignedTo}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        ac.priority === 'Must Have' ? 'bg-red-100 text-red-700' :
                        ac.priority === 'Should Have' ? 'bg-orange-100 text-orange-700' :
                        ac.priority === 'Could Have' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {ac.priority}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        ac.status === 'Draft' ? 'bg-gray-100 text-gray-700' :
                        ac.status === 'Review' ? 'bg-yellow-100 text-yellow-700' :
                        ac.status === 'Approved' ? 'bg-green-100 text-green-700' :
                        ac.status === 'Testing' ? 'bg-blue-100 text-blue-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {ac.status}
                      </span>
                    </div>
                  </div>
                  
                  {/* User Story */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">User Story:</h4>
                    <p className="text-sm text-gray-600 leading-relaxed italic">{ac.userStory}</p>
                  </div>
                  
                  {/* Acceptance Criteria */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Acceptance Criteria:</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{ac.criteria}</p>
                  </div>
                  
                  {/* Given-When-Then */}
                  <div className="mb-4 bg-gray-50 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Given-When-Then:</h4>
                    <div className="space-y-2 text-sm">
                      <div><span className="font-medium text-blue-600">Given:</span> {ac.givenWhenThen.given}</div>
                      <div><span className="font-medium text-orange-600">When:</span> {ac.givenWhenThen.when}</div>
                      <div><span className="font-medium text-green-600">Then:</span> {ac.givenWhenThen.then}</div>
                    </div>
                  </div>
                  
                  {/* Test Scenarios */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Test Scenarios ({ac.testScenarios.length}):</h4>
                    <div className="flex flex-wrap gap-2">
                      {ac.testScenarios.map((scenario, idx) => (
                        <span key={idx} className="bg-primary-50 text-primary-700 px-2 py-1 rounded text-xs">
                          {idx + 1}. {scenario}
                        </span>
                      ))}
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
                    <Clipboard className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Structured Format</h4>
                  <p className="text-sm text-gray-600">Given-When-Then format with clear acceptance criteria</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <TestTube className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Test Scenarios</h4>
                  <p className="text-sm text-gray-600">Detailed test scenarios linked to acceptance criteria</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Target className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Traceability</h4>
                  <p className="text-sm text-gray-600">Requirements traceability matrix and approval workflow</p>
                </div>
                <div className="text-center">
                  <div className="bg-white rounded-xl p-4 shadow-md mb-3">
                    <Users className="h-8 w-8 text-accent-600 mx-auto" />
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Collaboration</h4>
                  <p className="text-sm text-gray-600">Review workflow and stakeholder approval tracking</p>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-primary-700 mb-2">Ready to Define Clear Requirements?</h3>
                  <p className="text-gray-600">
                    This template includes <span className="font-semibold text-primary-600">3 comprehensive worksheets</span> with 
                    <span className="font-semibold text-accent-600"> structured criteria definition</span> and testing framework.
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

export default AcceptanceCriteriaTemplate; 