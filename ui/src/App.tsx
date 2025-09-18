import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { initGA } from './utils/analytics';
import { useAnalytics } from './hooks/useAnalytics';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import AllServices from './pages/AllServices';
import AllTemplates from './pages/AllTemplates';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CookiePolicy from './pages/CookiePolicy';
import NavigatingChallenges from './pages/blog/NavigatingChallenges';
import ImplementingAgile from './pages/blog/ImplementingAgile';
import FutureOfSDLC from './pages/blog/FutureOfSDLC';
import AdaptingProjectPlansLLM from './pages/blog/adapting-project-plans-llm';
import AiAgentsProjectManagement from './pages/blog/AiAgentsProjectManagement';
import TraditionalVsGenAI from './pages/blog/TraditionalVsGenAI';
import AllArticles from './pages/blog/AllArticles';
import Hero from './components/sections/Hero';
import Plans from './components/sections/Plans';
import Login from './components/sections/Login';
import Register from './components/sections/Register';
import DeliveryExcellenceProgram from './pages/services/DeliveryExcellenceProgram';
import AgilePMEnablement from './pages/services/AgilePMEnablement';
import AgileTransformationBlueprint from './pages/services/AgileTransformationBlueprint';
import AgileLaunchSetup from './pages/services/AgileLaunchSetup';
import LegalRagProjectPlan from './pages/templates/LegalRagProjectPlan';
import ProjectCharterTemplate from './pages/templates/ProjectCharterTemplate';
import SprintPlanningBoardTemplate from './pages/templates/SprintPlanningBoardTemplate';
import RaciMatrixTemplate from './pages/templates/RaciMatrixTemplate';
import BusinessCaseTemplate from './pages/templates/BusinessCaseTemplate';
import StakeholderAnalysisTemplate from './pages/templates/StakeholderAnalysisTemplate';
import ProjectKickoffTemplate from './pages/templates/ProjectKickoffTemplate';
import WorkBreakdownStructureTemplate from './pages/templates/WorkBreakdownStructureTemplate';
import ProjectTimelineTemplate from './pages/templates/ProjectTimelineTemplate';
import GoNoGoChecklistTemplate from './pages/templates/GoNoGoChecklistTemplate';
import ReleaseNotesTemplate from './pages/templates/ReleaseNotesTemplate';
import MilestoneTrackerTemplate from './pages/templates/MilestoneTrackerTemplate';
import ProjectProposalTemplate from './pages/templates/ProjectProposalTemplate';
import ProjectRoadmapTemplate from './pages/templates/ProjectRoadmapTemplate';
import DependencyMapTemplate from './pages/templates/DependencyMapTemplate';
import ReleasePlanningTemplate from './pages/templates/ReleasePlanningTemplate';
import TaskTrackerTemplate from './pages/templates/TaskTrackerTemplate';
import DailyStandupTemplate from './pages/templates/DailyStandupTemplate';
import IssueRiskLogTemplate from './pages/templates/IssueRiskLogTemplate';
import ChangeRequestTrackerTemplate from './pages/templates/ChangeRequestTrackerTemplate';
import MeetingNotesTemplate from './pages/templates/MeetingNotesTemplate';
import ProjectStatusReportTemplate from './pages/templates/ProjectStatusReportTemplate';
import ProjectHealthDashboardTemplate from './pages/templates/ProjectHealthDashboardTemplate';
import ResourceUtilizationTrackerTemplate from './pages/templates/ResourceUtilizationTrackerTemplate';
import BudgetTrackerTemplate from './pages/templates/BudgetTrackerTemplate';
import RaidLogTemplate from './pages/templates/RaidLogTemplate';
import AcceptanceCriteriaTemplate from './pages/templates/AcceptanceCriteriaTemplate';
import TestPlanUatTrackerTemplate from './pages/templates/TestPlanUatTrackerTemplate';
import DefectLogTemplate from './pages/templates/DefectLogTemplate';
import ISO9001Certification from './pages/blog/ISO9001Certification';

// Component to handle analytics tracking
const AnalyticsTracker: React.FC = () => {
  useAnalytics();
  return null;
};

function App() {
  useEffect(() => {
    // Update page title
    document.title = 'Agilopedia | Agile Consulting & Gen AI Project Management';
    
    // Initialize Google Analytics
    initGA();
  }, []);

  return (
    <Router>
      <AnalyticsTracker />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/services" element={<AllServices />} />
          <Route path="/templates" element={<AllTemplates />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/blog/adapting-project-plans-llm" element={<AdaptingProjectPlansLLM />} />
          <Route path="/blog/navigating-challenges" element={<NavigatingChallenges />} />
          <Route path="/blog/implementing-agile" element={<ImplementingAgile />} />
          <Route path="/blog/future-of-sdlc" element={<FutureOfSDLC />} />
          <Route path="/blog/ai-agents-project-management" element={<AiAgentsProjectManagement />} />
          <Route path="/blog/traditional-vs-genai" element={<TraditionalVsGenAI />} />
          <Route path="/blog/all-articles" element={<AllArticles />} />
          <Route path="/blog/iso-9001-certification" element={<ISO9001Certification />} />
          <Route path="/blog" element={<AllArticles />} />
          <Route path="/services/delivery-excellence-program" element={<DeliveryExcellenceProgram />} />
          <Route path="/services/agile-pm-enablement" element={<AgilePMEnablement />} />
          <Route path="/services/agile-transformation-blueprint" element={<AgileTransformationBlueprint />} />
          <Route path="/services/agile-launch-setup" element={<AgileLaunchSetup />} />
          <Route path="/" element={<Hero />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/templates/legal-rag-project-plan" element={<LegalRagProjectPlan />} />
          <Route path="/templates/project-charter" element={<ProjectCharterTemplate />} />
          <Route path="/templates/sprint-planning-board" element={<SprintPlanningBoardTemplate />} />
          <Route path="/templates/raci-matrix" element={<RaciMatrixTemplate />} />
          <Route path="/templates/business-case" element={<BusinessCaseTemplate />} />
          <Route path="/templates/stakeholder-analysis" element={<StakeholderAnalysisTemplate />} />
          <Route path="/templates/project-kickoff" element={<ProjectKickoffTemplate />} />
          <Route path="/templates/work-breakdown-structure" element={<WorkBreakdownStructureTemplate />} />
          <Route path="/templates/project-timeline" element={<ProjectTimelineTemplate />} />
          <Route path="/templates/go-no-go-checklist" element={<GoNoGoChecklistTemplate />} />
          <Route path="/templates/release-notes" element={<ReleaseNotesTemplate />} />
          <Route path="/templates/milestone-tracker" element={<MilestoneTrackerTemplate />} />
          <Route path="/templates/project-proposal" element={<ProjectProposalTemplate />} />
          <Route path="/templates/project-roadmap" element={<ProjectRoadmapTemplate />} />
          <Route path="/templates/dependency-map" element={<DependencyMapTemplate />} />
          <Route path="/templates/release-planning" element={<ReleasePlanningTemplate />} />
          <Route path="/templates/task-tracker" element={<TaskTrackerTemplate />} />
          <Route path="/templates/daily-standup" element={<DailyStandupTemplate />} />
          <Route path="/templates/issue-risk-log" element={<IssueRiskLogTemplate />} />
          <Route path="/templates/change-request-tracker" element={<ChangeRequestTrackerTemplate />} />
          <Route path="/templates/meeting-notes" element={<MeetingNotesTemplate />} />
          <Route path="/templates/project-status-report" element={<ProjectStatusReportTemplate />} />
          <Route path="/templates/project-health-dashboard" element={<ProjectHealthDashboardTemplate />} />
          <Route path="/templates/resource-utilization-tracker" element={<ResourceUtilizationTrackerTemplate />} />
          <Route path="/templates/budget-tracker" element={<BudgetTrackerTemplate />} />
          <Route path="/templates/raid-log" element={<RaidLogTemplate />} />
          <Route path="/templates/acceptance-criteria" element={<AcceptanceCriteriaTemplate />} />
          <Route path="/templates/test-plan-uat-tracker" element={<TestPlanUatTrackerTemplate />} />
          <Route path="/templates/defect-log" element={<DefectLogTemplate />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;