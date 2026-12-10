// src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// --- Import Core & Layout Components ---
import Navbar from './components/Navbar';
import Footer from './components/Footer.jsx';
import Chatbot from './components/Chatbot.jsx';    
import NetworkStatus from './components/NetworkStatus';
import './App.css';

// --- Import Core Page Components ---
import Home from './pages/Home';
import Roadmap from './pages/Roadmap';
import SkillRoadmap from './pages/SkillRoadmap';
import About from './pages/About';
import Assessment from './pages/Assessment';
import ResumeBuilder from './pages/ResumeBuilder.jsx';
import CoverLetter from './pages/CoverLetter';
import Jobs from './pages/Jobs';
import MockInterview from './pages/MockInterview';
import LearnGlobalLanguages from './pages/LearnGlobalLanguages';
import LanguageRoadmap from './pages/LanguageRoadmap';
import Dashboard from './pages/Dashboard';
import ProjectGenerator from './pages/ProjectGenerator';
import GitHubAnalyzer from './pages/GitHubAnalyzer';
import ATSResumeMaker from './pages/ATSResumeMaker';
import PortfolioGenerator from './pages/PortfolioGenerator';
import HRDashboard from './pages/HRDashboard';
import VideoScript from './pages/VideoScript';
import CheatSheet from './pages/CheatSheet';
import SalaryInsight from './pages/SalaryInsight';
import SalaryNegotiation from './pages/SalaryNegotiation';
import Outreach from './pages/Outreach';
import Certificates from './pages/Certificates';
import SkillQuiz from './pages/SkillQuiz';
import AIChatbot from './components/AIChatbot';

// --- Import All Job-Based Roadmap Main Pages ---
import DataScientistRoadmap from './pages/DataScientistRoadmap';
import AIEngineerRoadmap from './pages/AIEngineerRoadmap';
import CloudArchitectRoadmap from './pages/CloudArchitectRoadmap';
import CybersecurityRoadmap from './pages/CybersecurityRoadmap';
import GameDeveloperRoadmap from './pages/GameDeveloperRoadmap';
import MLEngineerRoadmap from './pages/MLEngineerRoadmap';
import MobileUIDesignerRoadmap from './pages/MobileUIDesignerRoadmap';
import ComingSoonRoadmap from './pages/ComingSoonRoadmap';
import GenericResourcePage from './pages/GenericResourcePage';

// --- Import All Skill-Based Roadmap Main Pages ---
import PythonRoadmap from './pages/skills/PythonRoadmap';
import JavaScriptRoadmap from './pages/skills/JavaScriptRoadmap';
import ReactRoadmap from './pages/skills/ReactRoadmap';
import SQLRoadmap from './pages/skills/SQLRoadmap';
import DockerRoadmap from './pages/skills/DockerRoadmap';
import CPlusPlusRoadmap from './pages/skills/CPlusPlusRoadmap';
import JavaRoadmap from './pages/skills/JavaRoadmap';
import AWSRoadmap from './pages/skills/AWSRoadmap';
import CRoadmap from './pages/skills/CRoadmap';
import GolangRoadmap from './pages/skills/GolangRoadmap';
import BashRoadmap from './pages/skills/BashRoadmap';
import Leaderboard from './pages/Leaderboard';

// --- Import All Resource Pages ---

import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import JobMatchScore from './pages/JobMatchScore';
import Profile from './pages/Profile';
import ProgressAndMistakes from './pages/ProgressAndMistakes';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              {/* --- Core Pages --- */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password/:token" element={<ResetPassword />} />
              
              <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><Dashboard /></ProtectedRoute>} />
              <Route path="/my-progress" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><ProgressAndMistakes /></ProtectedRoute>} />
              <Route path="/assessment" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><Assessment /></ProtectedRoute>} />

              <Route path="/roadmaps" element={<Roadmap />} />
              <Route path="/skill-roadmap" element={<SkillRoadmap />} />
              <Route path="/about" element={<About />} />

              <Route path="/resume-builder" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><ResumeBuilder /></ProtectedRoute>} />
              <Route path="/cover-letter" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><CoverLetter /></ProtectedRoute>} />
              <Route path="/jobs" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><Jobs /></ProtectedRoute>} />
              <Route path="/mock-interview" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><MockInterview /></ProtectedRoute>} />
              <Route path="/languages" element={<LearnGlobalLanguages />} />
              <Route path="/languages/:languageId" element={<LanguageRoadmap />} />
              <Route path="/project-generator" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><ProjectGenerator /></ProtectedRoute>} />
              <Route path="/github-analyzer" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><GitHubAnalyzer /></ProtectedRoute>} />
              <Route path="/ats-resume" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><ATSResumeMaker /></ProtectedRoute>} />
              <Route path="/portfolio-generator" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><PortfolioGenerator /></ProtectedRoute>} />
              <Route path="/u/:username" element={<PortfolioGenerator />} />
              <Route path="/hr-portal" element={<ProtectedRoute allowedRoles={['recruiter', 'admin']}><HRDashboard /></ProtectedRoute>} />
              <Route path="/video-script" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><VideoScript /></ProtectedRoute>} />
              <Route path="/cheat-sheet" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><CheatSheet /></ProtectedRoute>} />
              <Route path="/salary-insight" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><SalaryInsight /></ProtectedRoute>} />
              <Route path="/salary-negotiation" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><SalaryNegotiation /></ProtectedRoute>} />
              <Route path="/outreach" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><Outreach /></ProtectedRoute>} />
              <Route path="/certificates" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><Certificates /></ProtectedRoute>} />
              <Route path="/skill-quiz" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><SkillQuiz /></ProtectedRoute>} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/profile" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><Profile /></ProtectedRoute>} />

            {/* --- Main Job-Based Roadmap Routes --- */}
            <Route path="/data-scientist" element={<DataScientistRoadmap />} />
            <Route path="/ai-engineer" element={<AIEngineerRoadmap />} />
            <Route path="/cloud-architect" element={<CloudArchitectRoadmap />} />
            <Route path="/cybersecurity" element={<CybersecurityRoadmap />} />
            <Route path="/game-developer" element={<GameDeveloperRoadmap />} />
            <Route path="/ml-engineer" element={<MLEngineerRoadmap />} />
            <Route path="/mobile-ui-designer" element={<MobileUIDesignerRoadmap />} />
            
            {/* --- Coming Soon Roadmaps --- */}
            <Route path="/fullstack-developer" element={<ComingSoonRoadmap />} />
            <Route path="/ethical-hacker" element={<ComingSoonRoadmap />} />
            <Route path="/iaac-engineer" element={<ComingSoonRoadmap />} />
            <Route path="/blockchain-developer" element={<ComingSoonRoadmap />} />
            <Route path="/iot-developer" element={<ComingSoonRoadmap />} />
            <Route path="/ai-prompt-engineer" element={<ComingSoonRoadmap />} />
            <Route path="/low-code-developer" element={<ComingSoonRoadmap />} />
            
            {/* --- Main Skill-Based Roadmap Routes --- */}
            <Route path="/skills/python" element={<PythonRoadmap />} />
            <Route path="/skills/javascript" element={<JavaScriptRoadmap />} />
            <Route path="/skills/react" element={<ReactRoadmap />} />
            <Route path="/skills/sql" element={<SQLRoadmap />} />
            <Route path="/skills/docker" element={<DockerRoadmap />} />
            <Route path="/skills/cplusplus" element={<CPlusPlusRoadmap />} />
            <Route path="/skills/java" element={<JavaRoadmap />} />
            <Route path="/skills/aws" element={<AWSRoadmap />} />
            <Route path="/skills/c" element={<CRoadmap />} />
            <Route path="/skills/golang" element={<GolangRoadmap />} />
            <Route path="/skills/bash" element={<BashRoadmap />} />
            <Route path="/job-match" element={<ProtectedRoute allowedRoles={['candidate', 'admin']}><JobMatchScore /></ProtectedRoute>} />



            {/* --- All Resource Page Routes --- */}
            
            <Route path="/data-scientist/resources/:stageId" element={<GenericResourcePage />} />

            <Route path="/ai-engineer/resources/:stageId" element={<GenericResourcePage />} />
            
            <Route path="/cloud-architect/resources/:stageId" element={<GenericResourcePage />} />

            <Route path="/cybersecurity/resources/:stageId" element={<GenericResourcePage />} />

            <Route path="/game-developer/resources/:stageId" element={<GenericResourcePage />} />
            
            <Route path="/ml-engineer/resources/:stageId" element={<GenericResourcePage />} />
            
            <Route path="/mobile-ui-designer/resources/:stageId" element={<GenericResourcePage />} />


            {/* --- Generic Fallback Resource Pages for Unimplemented Stages --- */}
            <Route path="/:roadmapId/resources/:stageId" element={<GenericResourcePage />} />
            <Route path="/skills/:skillId/resources/:stageId" element={<GenericResourcePage />} />

            {/* --- Fallback Route --- */}
            <Route path="*" element={
              <div style={{ padding: '5rem', textAlign: 'center', color: '#fff' }}>
                <h1>404 - Page Not Found</h1>
              </div>
            } />
          </Routes>
        </main>
        <Footer />
        <AIChatbot />
      </div>
      </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;


