const { query } = require('../config/db');

const formatAssessment = (row) => {
    if (!row) return null;

    return {
        _id: row.id,
        id: row.id,
        user: row.user_id,
        skills: row.skills,
        interests: row.interests,
        analysis: row.analysis,
        recommendations: row.recommendations || [],
        createdAt: row.created_at,
    };
};

const Assessment = {
    async create({ user, skills, interests, analysis, recommendations = [] }) {
        const userId = Number(user);
        if (!Number.isInteger(userId) || userId <= 0) {
            throw new Error('A valid user ID is required for assessment');
        }

        const { rows } = await query(
            `INSERT INTO assessments (user_id, skills, interests, analysis, recommendations)
             VALUES ($1, $2, $3, $4, $5::jsonb)
             RETURNING *`,
            [
                userId,
                skills || null,
                interests || null,
                analysis || null,
                JSON.stringify(recommendations),
            ]
        );

        return formatAssessment(rows[0]);
    },

    async findByUser(userId) {
        const numericUserId = Number(userId);
        if (!Number.isInteger(numericUserId) || numericUserId <= 0) return [];

        const { rows } = await query(
            `SELECT * FROM assessments
             WHERE user_id = $1
             ORDER BY created_at DESC`,
            [numericUserId]
        );

        return rows.map(formatAssessment);
    },

    async findRecent(limit = 5) {
        const { rows } = await query(
            `SELECT * FROM assessments
             ORDER BY created_at DESC
             LIMIT $1`,
            [limit]
        );

        return rows.map(formatAssessment);
    },
};

module.exports = Assessment;
