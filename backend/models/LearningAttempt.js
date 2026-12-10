const { query } = require('../config/db');

const formatAttempt = (row) => {
    if (!row) return null;

    return {
        _id: row.id,
        id: row.id,
        user: row.user_id,
        attemptType: row.attempt_type,
        topic: row.topic,
        score: row.score,
        totalQuestions: row.total_questions,
        details: row.details || [],
        createdAt: row.created_at,
    };
};

const LearningAttempt = {
    async create({ user, attemptType, topic, score, totalQuestions = 1, details = [] }) {
        const userId = Number(user);
        if (!Number.isInteger(userId) || userId <= 0) {
            throw new Error('A valid user ID is required');
        }

        const { rows } = await query(
            `INSERT INTO learning_attempts (user_id, attempt_type, topic, score, total_questions, details)
             VALUES ($1, $2, $3, $4, $5, $6::jsonb)
             RETURNING *`,
            [
                userId,
                attemptType,
                topic,
                Math.round(Number(score) || 0),
                Number(totalQuestions) || 1,
                JSON.stringify(details),
            ]
        );

        return formatAttempt(rows[0]);
    },

    async findByUser(userId, limit = 20) {
        const numericUserId = Number(userId);
        if (!Number.isInteger(numericUserId) || numericUserId <= 0) return [];

        const { rows } = await query(
            `SELECT * FROM learning_attempts
             WHERE user_id = $1
             ORDER BY created_at DESC
             LIMIT $2`,
            [numericUserId, limit]
        );

        return rows.map(formatAttempt);
    },

    async getSummaryByUser(userId) {
        const numericUserId = Number(userId);
        if (!Number.isInteger(numericUserId) || numericUserId <= 0) {
            return {
                quizCount: 0,
                avgQuizScore: 0,
                interviewCount: 0,
                avgInterviewScore: 0,
            };
        }

        const { rows } = await query(
            `SELECT
                COUNT(*) FILTER (WHERE attempt_type = 'quiz')::INTEGER AS quiz_count,
                COALESCE(ROUND(AVG(score) FILTER (WHERE attempt_type = 'quiz'))::INTEGER, 0) AS avg_quiz_score,
                COUNT(*) FILTER (WHERE attempt_type = 'interview')::INTEGER AS interview_count,
                COALESCE(ROUND(AVG(score) FILTER (WHERE attempt_type = 'interview'))::INTEGER, 0) AS avg_interview_score
             FROM learning_attempts
             WHERE user_id = $1`,
            [numericUserId]
        );

        const row = rows[0] || {};
        return {
            quizCount: row.quiz_count || 0,
            avgQuizScore: row.avg_quiz_score || 0,
            interviewCount: row.interview_count || 0,
            avgInterviewScore: row.avg_interview_score || 0,
        };
    },
};

module.exports = LearningAttempt;
