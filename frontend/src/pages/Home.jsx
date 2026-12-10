// src/pages/Home.jsx

import React from "react";
import { Link } from "react-router-dom";
import {
  DollarSign,
  Mail,
  FileText,
  Video,
  BrainCircuit,
  FileCheck2,
  Cpu,
  MessageSquare,
  Map,
  Briefcase,
  Search,
  Globe,
  Clock,
  ArrowRight,
} from "lucide-react";
import "./Home.css";

import heroImg from "../assets/images/home-hero-illustration.webp";

const TOOL_PREVIEWS = [
  {
    to: "/salary-insight",
    icon: <DollarSign size={20} strokeWidth={2} />,
    title: "Salary Coach",
    desc: "AI-powered market range and negotiation scripts.",
  },
  {
    to: "/outreach",
    icon: <Mail size={20} strokeWidth={2} />,
    title: "Networking Suite",
    desc: "Draft professional LinkedIn & email outreach.",
  },
  {
    to: "/cheat-sheet",
    icon: <FileText size={20} strokeWidth={2} />,
    title: "Company Cheat Sheets",
    desc: "Get the edge with company-specific interview prep.",
  },
  {
    to: "/video-script",
    icon: <Video size={20} strokeWidth={2} />,
    title: "Video Resume",
    desc: "Generate structured 60-second intro scripts.",
  },
  {
    to: "/skill-quiz",
    icon: <BrainCircuit size={20} strokeWidth={2} />,
    title: "Skill Assessment",
    desc: "Verify your skills, log mistakes, and earn badges.",
  },
  {
    to: "/cover-letter",
    icon: <FileCheck2 size={20} strokeWidth={2} />,
    title: "Cover Letter",
    desc: "Tailored professional letters for any target role.",
  },
];

const FEATURES = [
  {
    icon: <Cpu size={20} strokeWidth={2} />,
    title: "AI-Powered Recommendations",
    desc: "Get data-driven career recommendations tailored to your technical skills and goals.",
  },
  {
    icon: <MessageSquare size={20} strokeWidth={2} />,
    title: "24/7 AI Assistance",
    desc: "Ask career, coding, and roadmap questions anytime with the integrated assistant.",
  },
  {
    icon: <Map size={20} strokeWidth={2} />,
    title: "Personalized Roadmaps",
    desc: "Follow structured learning paths mapped to current market demand for tech roles.",
  },
  {
    icon: <FileText size={20} strokeWidth={2} />,
    title: "Resume Analyzer",
    desc: "Analyze and optimize your resume with AI to highlight strengths and fix gaps.",
  },
  {
    icon: <Briefcase size={20} strokeWidth={2} />,
    title: "Find Jobs",
    desc: "Discover openings that match your verified skills and completed roadmaps.",
  },
  {
    icon: <Video size={20} strokeWidth={2} />,
    title: "Mock Interview",
    desc: "Practice technical and behavioral questions with instant scoring and mistake tracking.",
  },
  {
    icon: <Search size={20} strokeWidth={2} />,
    title: "Skill Gap & Mistake Review",
    desc: "Review missed quiz and interview questions with AI mentor breakdowns.",
  },
  {
    icon: <Globe size={20} strokeWidth={2} />,
    title: "Structured Learning",
    desc: "Built for students, graduates, and career switchers progressing step by step.",
  },
  {
    icon: <Clock size={20} strokeWidth={2} />,
    title: "Time Effective",
    desc: "Save hours of scattered research with curated resources for every major tech track.",
  },
];

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-tagline">
            Find Your Best Career Path with AI Personalized Roadmaps.
          </h1>
          <p className="hero-subtext">
            Skillbridge analyzes your skills, tracks your quiz and interview
            mistakes, and guides your tech career with structured roadmaps.
          </p>
          <div className="hero-cta-buttons">
            <Link to="/roadmaps" className="btn btn-primary">
              Explore Roadmaps <ArrowRight size={17} />
            </Link>
            <Link to="/assessment" className="btn btn-secondary">
              Take the Assessment
            </Link>
          </div>
        </div>

        <div className="hero-illustration">
          <img
            src={heroImg}
            alt="Illustration of career planning with AI and future tech"
            className="hero-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "https://placehold.co/600x400/313262/FFFFFF?text=Career+Illustration";
            }}
          />
        </div>
      </section>

      <section className="advanced-tools-section fade-in">
        <div className="section-header">
          <h2>AI Career Toolbox</h2>
          <p>Go beyond roadmaps with specialized career preparation tools.</p>
        </div>
        <div className="tools-preview-grid">
          {TOOL_PREVIEWS.map((tool) => (
            <Link key={tool.title} to={tool.to} className="tool-mini-card">
              <div className="tool-icon-wrap">{tool.icon}</div>
              <h4>{tool.title}</h4>
              <p>{tool.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="features-section">
        <h2>Why Skillbridge?</h2>
        <div className="features-grid">
          {FEATURES.map((feat) => (
            <div key={feat.title} className="feature-card">
              <div className="icon">{feat.icon}</div>
              <h3>{feat.title}</h3>
              <p>{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bottom-cta-section">
        <h2>Start Your Career Journey Today</h2>
        <Link to="/assessment" className="btn btn-primary btn-large">
          Get Started Now <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
};

export default Home;
