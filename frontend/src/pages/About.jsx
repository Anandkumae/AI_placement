import React from 'react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <header className="about-header">
                <h1>About Skillbridge</h1>
                <p>Your guide to navigating the future of tech careers.</p>
            </header>

            <section className="about-section application-info">
                <h2>About the Application</h2>
                <p>
                    Skillbridge is an AI-powered career guidance platform designed to help students and career switchers explore and build successful careers in the tech industry. The platform provides AI-driven career recommendations, structured learning roadmaps, skill development resources, resume support, mock interviews, and job preparation tools in a single platform.
                </p>
                <p style={{ marginTop: '1rem' }}>
                    Skillbridge helps users choose the right technology career path through personalized guidance and step-by-step learning plans. The main objective of the platform is to reduce confusion in career selection and help users become job-ready with the required technical skills and industry knowledge.
                </p>
            </section>
        </div>
    );
};

export default About;