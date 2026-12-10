const express = require('express');
const router = express.Router();
const careerController = require('../controllers/careerController');
const { protect, optionalAuth } = require('../middleware/authMiddleware');
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });

// Apply optional auth globally — req.user = user if logged in, null if guest
router.use(optionalAuth);

// Route to get career recommendations based on skills
router.post('/recommend', careerController.getRecommendations);

// Route for the chatbot
router.post('/chat', careerController.chat);

// Route to get jobs from JSearch API
router.get('/jobs', careerController.getJobs);

// Route to analyze resume
router.post('/resume/analyze', upload.single('resume'), careerController.analyzeResume);

// Personalized authenticated candidate progress & history routes
router.get('/history', protect, careerController.getHistory);
router.get('/progress-summary', protect, careerController.getProgressSummary);
router.get('/mistakes', protect, careerController.getMistakes);
router.post('/mistakes/:id/explain', protect, careerController.explainMistake);
router.patch('/mistakes/:id/resolve', protect, careerController.resolveMistake);

// Routes for Mock Interview
router.post('/interview/start', careerController.startInterview);
router.post('/interview/feedback', careerController.submitAnswer);

// Route for AI Cover Letter
router.post('/cover-letter', careerController.generateCoverLetter);

// Route for AI Study Plan
router.post('/study-plan', careerController.generateStudyPlan);

// Route for Daily Tip
router.get('/daily-tip', careerController.getDailyTip);

// Route for Video Resume Script
router.post('/video-script', careerController.generateVideoScript);

// Route for Company Cheat Sheet
router.post('/cheat-sheet', careerController.getCompanyCheatSheet);

// Route for Salary Insight
router.post('/salary-insight', careerController.getSalaryInsight);

// Route for Networking Outreach
router.post('/outreach', careerController.generateOutreach);

// Routes for Skill Quiz & Personalized Mistake Tracking
router.post('/skill-quiz', careerController.generateSkillQuiz);
router.post('/skill-quiz/submit', protect, careerController.submitSkillQuiz);

// Route for AI Job Match Score
router.post('/job-match', careerController.getJobMatchScore);

// Route for AI Resume Content Suggestions
router.post('/resume/suggestions', protect, careerController.getResumeSuggestions);

// Route for AI Salary Negotiation Simulator
router.post('/negotiation-simulator', careerController.negotiationSimulator);

module.exports = router;
