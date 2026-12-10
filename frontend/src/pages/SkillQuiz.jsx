import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
    BrainCircuit,
    Target,
    Trophy,
    BookOpen,
    Award,
    CheckCircle2,
    XCircle,
    Lightbulb,
    ArrowRight,
} from 'lucide-react';
import { generateSkillQuiz, submitSkillQuiz } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import './SkillQuiz.css';

const SkillQuiz = () => {
    const [searchParams] = useSearchParams();
    const { refreshUser } = useContext(AuthContext);

    const [topic, setTopic] = useState(searchParams.get('topic') || '');
    const [focusMistakes, setFocusMistakes] = useState(searchParams.get('focus') === 'mistakes');
    const [quiz, setQuiz] = useState(null);
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState({});
    const [isGenerating, setIsGenerating] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const [score, setScore] = useState(0);
    const [review, setReview] = useState([]);
    const [pointsAwarded, setPointsAwarded] = useState(0);
    const [mistakesCreated, setMistakesCreated] = useState(0);
    const [error, setError] = useState('');

    useEffect(() => {
        const paramTopic = searchParams.get('topic');
        const paramFocus = searchParams.get('focus') === 'mistakes';
        if (paramTopic) setTopic(paramTopic);
        setFocusMistakes(paramFocus);
    }, [searchParams]);

    const handleStart = async (e) => {
        e.preventDefault();
        if (!topic.trim()) return;

        setIsGenerating(true);
        setError('');
        setQuiz(null);
        setCurrentStep(0);
        setAnswers({});
        setIsFinished(false);
        setReview([]);

        try {
            const response = await generateSkillQuiz(topic.trim(), focusMistakes);
            if (response.success) {
                setQuiz(response.quiz);
            } else {
                setError('Failed to generate quiz.');
            }
        } catch (err) {
            setError('AI service unavailable. Try again.');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleAnswer = (optionIndex) => {
        setAnswers({ ...answers, [currentStep]: optionIndex });
    };

    const handleNext = () => {
        if (currentStep < quiz.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            calculateAndSubmitScore();
        }
    };

    const calculateAndSubmitScore = async () => {
        setIsSubmitting(true);
        try {
            const res = await submitSkillQuiz(topic.trim(), quiz, answers);
            if (res.success) {
                setScore(res.score);
                setReview(res.review || []);
                setPointsAwarded(res.pointsAwarded || 0);
                setMistakesCreated(res.mistakesCreated || 0);
                setIsFinished(true);
                await refreshUser();
                return;
            }
        } catch (err) {
            console.error('Failed to submit quiz to server:', err);
        } finally {
            setIsSubmitting(false);
        }

        let correct = 0;
        const localReview = quiz.map((q, index) => {
            const userIdx = Number(answers[index]);
            const correctIdx = Number(q.correctAnswer);
            const isCorrect = userIdx === correctIdx;
            if (isCorrect) correct += 1;
            return {
                question: q.question,
                userAnswerText: q.options?.[userIdx] || 'No answer',
                correctAnswerText: q.options?.[correctIdx] || '',
                isCorrect,
                explanation: q.explanation || '',
            };
        });
        setScore(Math.round((correct / quiz.length) * 100));
        setReview(localReview);
        setIsFinished(true);
    };

    return (
        <div className="skill-quiz-page">
            <header className="page-header">
                <h1>
                    <BrainCircuit size={28} />
                    <span>AI Skill Assessment</span>
                </h1>
                <p>Verify your skills, track mistakes automatically, and earn XP & Gold Badges.</p>
            </header>

            {!quiz && !isFinished && (
                <div className="quiz-setup glass fade-in">
                    <h2>
                        {focusMistakes ? (
                            <><Target size={22} /><span>Practice Weak Concepts: {topic}</span></>
                        ) : (
                            'Choose a Skill to Verify'
                        )}
                    </h2>
                    <form onSubmit={handleStart}>
                        <div className="form-group">
                            <input
                                type="text"
                                placeholder="e.g. React, Python, AWS, Docker..."
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                            />
                        </div>
                        <label className="quiz-focus-checkbox">
                            <input
                                type="checkbox"
                                checked={focusMistakes}
                                onChange={(e) => setFocusMistakes(e.target.checked)}
                            />
                            <span>Focus questions on my past mistakes in this topic</span>
                        </label>
                        <button type="submit" className="start-btn" disabled={isGenerating}>
                            {isGenerating ? 'Generating Unique Quiz...' : 'Start Assessment'}
                        </button>
                    </form>
                    {error && <p className="error">{error}</p>}
                </div>
            )}

            {quiz && !isFinished && (
                <div className="quiz-box glass fade-in">
                    <div className="quiz-progress">
                        Question {currentStep + 1} of {quiz.length}
                        <div className="progress-bar">
                            <div className="progress-fill" style={{ width: `${((currentStep + 1) / quiz.length) * 100}%` }}></div>
                        </div>
                    </div>

                    <div className="question-container">
                        <h3>{quiz[currentStep].question}</h3>
                        <div className="options-grid">
                            {quiz[currentStep].options.map((option, index) => (
                                <button
                                    key={index}
                                    className={`option-btn ${answers[currentStep] === index ? 'selected' : ''}`}
                                    onClick={() => handleAnswer(index)}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        className="next-btn"
                        disabled={answers[currentStep] === undefined || isSubmitting}
                        onClick={handleNext}
                    >
                        {isSubmitting
                            ? 'Saving Results...'
                            : currentStep === quiz.length - 1
                            ? 'Finish Quiz'
                            : 'Next Question'}
                    </button>
                </div>
            )}

            {isFinished && (
                <div className="result-box glass fade-in">
                    <div className="result-icon">
                        {score >= 80 ? <Trophy size={36} /> : <BookOpen size={36} />}
                    </div>
                    <h2>Assessment Complete</h2>
                    <div className="score-display">
                        Your Score: <span>{score}%</span>
                    </div>
                    {pointsAwarded > 0 && (
                        <p className="xp-awarded mono">+{pointsAwarded} XP added to your profile</p>
                    )}
                    {score >= 80 ? (
                        <p className="success-msg">
                            <Award size={18} />
                            <span>Congratulations! You earned the <strong>{topic} Master</strong> badge.</span>
                        </p>
                    ) : (
                        <p className="fail-msg">
                            {mistakesCreated > 0
                                ? `${mistakesCreated} missed question(s) were saved to your Progress & Mistakes Hub so you can review and learn from them.`
                                : 'Great effort! Aim for 80% to earn a verified badge.'}
                        </p>
                    )}

                    {/* Question-by-Question Review */}
                    {review.length > 0 && (
                        <div className="quiz-review-list">
                            <h3>Question Review</h3>
                            {review.map((item, idx) => (
                                <div
                                    key={idx}
                                    className={`quiz-review-card ${item.isCorrect ? 'is-correct' : 'is-wrong'}`}
                                >
                                    <div className="quiz-review-question">
                                        {item.isCorrect ? (
                                            <CheckCircle2 size={18} style={{ color: '#059669', flexShrink: 0, marginTop: 2 }} />
                                        ) : (
                                            <XCircle size={18} style={{ color: '#dc2626', flexShrink: 0, marginTop: 2 }} />
                                        )}
                                        <span>Q{idx + 1}: {item.question}</span>
                                    </div>
                                    <div className={`quiz-review-answer ${item.isCorrect ? 'correct' : 'wrong'}`}>
                                        Your Answer: {item.userAnswerText}
                                    </div>
                                    {!item.isCorrect && (
                                        <div className="quiz-review-answer correct" style={{ marginTop: '0.25rem' }}>
                                            Correct Answer: {item.correctAnswerText}
                                        </div>
                                    )}
                                    {item.explanation && (
                                        <div className="quiz-review-explanation">
                                            <Lightbulb size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                                            <span>{item.explanation}</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    <div style={{ display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.25rem' }}>
                        <button className="retry-btn" onClick={() => { setQuiz(null); setIsFinished(false); }}>
                            Try Another Topic
                        </button>
                        <Link to="/my-progress" className="retry-btn primary">
                            <span>Review Mistakes & Learn</span>
                            <ArrowRight size={15} />
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SkillQuiz;
