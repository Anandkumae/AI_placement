// src/pages/AIEngineerRoadmap.jsx

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RecommendedChannels from '../components/RecommendedChannels';

const styles = `
.ai-roadmap-container {
  background-color: var(--bg-canvas);
  color: var(--text-primary);
  min-height: 100vh;
  padding: 4rem 5%;
  font-family: 'Inter', sans-serif;
}

.ai-roadmap-header {
  text-align: center;
  margin-bottom: 3rem;
}

.ai-roadmap-header h1 {
  font-size: 2.75rem;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.ai-roadmap-header p {
  font-size: 1.1rem;
  color: var(--text-secondary);
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
}

.ai-phase-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  margin-bottom: 1.25rem;
  box-shadow: var(--shadow-sm);
}

.ai-phase-header {
  padding: 1.4rem 1.75rem;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.ai-phase-header h2 {
  font-size: 1.35rem;
  color: var(--accent);
  margin: 0;
}

.ai-phase-toggle {
  font-size: 1.8rem;
  color: var(--accent-secondary);
  transition: transform 0.2s ease;
}

.ai-phase-card.active .ai-phase-toggle {
  transform: rotate(45deg);
}

.ai-phase-content {
  padding: 0 1.75rem 1.75rem;
  border-top: 1px solid var(--border);
}

.ai-phase-content p {
  color: var(--text-secondary);
  line-height: 1.65;
}

.ai-resources-button {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.65rem 1.4rem;
  background-color: var(--accent-secondary);
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  border-radius: 8px;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.ai-resources-button:hover {
  opacity: 0.92;
  transform: translateY(-1px);
}
`;

const roadmapStages = [
    { id: 1, title: 'Stage 1: Foundation & Mindset', objective: 'Understand the AI Engineer role, its responsibilities as a specialized software engineer, and cultivate a systems-thinking mindset.' },
    { id: 2, title: 'Stage 2: Core Mathematics for AI', objective: 'Develop an intuitive understanding of Linear Algebra, Calculus, and Probability & Statistics to grasp how AI algorithms work.' },
    { id: 3, title: 'Stage 3: Programming Core', objective: 'Master Python, Object-Oriented Programming (OOP), and Data Structures & Algorithms (DSA) as a prerequisite for building robust AI systems.' },
    { id: 4, title: 'Stage 4: Data Systems & Databases', objective: 'Gain fluency in data sourcing, cleaning, transformation, and storage using tools like Pandas, NumPy, and SQL.' },
    { id: 5, title: 'Stage 5: Machine Learning Engineering', objective: 'Master the end-to-end workflow of building, evaluating, and optimizing traditional machine learning models using Scikit-learn.' },
    { id: 6, title: 'Stage 6: Deep Learning Foundations', objective: 'Move from traditional ML to the neural network architectures (CNNs, RNNs, LSTMs, Transformers) that power modern AI.' },
    { id: 7, title: 'Stage 7: Large Language Models (LLMs) & Transformers', objective: 'Learn the practical skills to build applications with LLMs, including fine-tuning, RAG, and prompt engineering.' },
    { id: 8, title: 'Stage 8: MLOps & Deployment', objective: 'Master the discipline of productionizing AI by automating the ML lifecycle with APIs (FastAPI), containers (Docker), and CI/CD.' },
    { id: 9, title: 'Stage 9: Cloud Platforms for AI', objective: 'Gain proficiency in at least one major cloud AI platform (AWS SageMaker, Google Vertex AI, or Azure ML) to streamline development and deployment.' },
    { id: 10, title: 'Stage 10: Vector Databases & Retrieval', objective: 'Understand the technology behind semantic search and RAG for building advanced LLM applications that reason over external data.' },
    { id: 11, title: 'Stage 11: AI Agents & Orchestration', objective: 'Learn to build autonomous agents that use LLMs as a reasoning engine to plan and execute multi-step tasks.' },
    { id: 12, title: 'Stage 12: Tools & Frameworks to Master', objective: 'Achieve fluency in the modern AI stack, including PyTorch/TensorFlow, Hugging Face, LangChain, and W&B.' },
    { id: 13, title: 'Stage 13: Real-World End-to-End AI System Projects', objective: 'Synthesize all knowledge into building complete, deployed AI systems to create a compelling, production-focused portfolio.' },
    { id: 14, title: 'Stage 14: Portfolio & Resume Strategy', objective: 'Craft a powerful portfolio and resume that effectively communicate your skills and project impact to employers.' },
    { id: 15, title: 'Stage 15: Interview Preparation', objective: 'Systematically prepare for the multi-stage AI Engineer interview, covering theory, coding, system design, and behavioral questions.' },
    { id: 16, title: 'Stage 16: Continuous Learning & Research Paper Habits', objective: 'Develop a sustainable, self-directed system for staying current with the rapidly evolving field of AI.' }
];

const AIEngineerRoadmap = () => {
    const [activeStage, setActiveStage] = useState(null);

    const toggleStage = (stageId) => {
        setActiveStage(activeStage === stageId ? null : stageId);
    };

    return (
        <>
            <style>{styles}</style>
            <div className="ai-roadmap-container">
                <header className="ai-roadmap-header">
                    <h1>The AI Engineer Roadmap</h1>
                    <p>A complete 16-stage guide from beginner to industry-ready AI Engineer, focusing on practical skills, system-level thinking, and operational excellence.</p>
                </header>
                <RecommendedChannels roadmapKey="ai-engineer" />
                {roadmapStages.map(stage => (
                    <div key={stage.id} className={`ai-phase-card ${activeStage === stage.id ? 'active' : ''}`}>
                        <div className="ai-phase-header" onClick={() => toggleStage(stage.id)}>
                            <h2>{stage.title}</h2>
                            <span className="ai-phase-toggle">+</span>
                        </div>
                        {activeStage === stage.id && (
                            <div className="ai-phase-content">
                                <p>{stage.objective}</p>
                                <Link to={`/ai-engineer/resources/${stage.id}`} className="ai-resources-button">
                                    View Details & Resources
                                </Link>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </>
    );
};

export default AIEngineerRoadmap;