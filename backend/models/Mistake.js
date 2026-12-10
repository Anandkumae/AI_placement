const { query } = require('../config/db');

const formatMistake = (row) => {
    if (!row) return null;

    return {
        _id: row.id,
        id: row.id,
        user: row.user_id,
        attemptId: row.attempt_id,
        sourceType: row.source_type,
        topic: row.topic,
        question: row.question,
        userAnswer: row.user_answer,
        correctAnswer: row.correct_answer,
        explanation: row.explanation,
        aiLesson: row.ai_lesson,
        resolved: row.resolved,
        resolvedAt: row.resolved_at,
        createdAt: row.created_at,
    };
};

const Mistake = {
    async create({
        user,
        attemptId = null,
        sourceType,
        topic,
        question,
        userAnswer,
        correctAnswer,
        explanation = null,
        aiLesson = null,
    }) {
        const userId = Number(user);
        if (!Number.isInteger(userId) || userId <= 0) {
            throw new Error('A valid user ID is required');
        }

        const { rows } = await query(
            `INSERT INTO mistakes (
                user_id, attempt_id, source_type, topic, question,
                user_answer, correct_answer, explanation, ai_lesson
             )
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
             RETURNING *`,
            [
                userId,
                attemptId,
                sourceType,
                topic,
                question,
                userAnswer || '',
                correctAnswer || '',
                explanation,
                aiLesson,
            ]
        );

        return formatMistake(rows[0]);
    },

    async createMany(items) {
        const created = [];
        for (const item of items) {
            created.push(await this.create(item));
        }
        return created;
    },

    async findByUser(userId, { status = 'all', topic = '' } = {}) {
        const numericUserId = Number(userId);
        if (!Number.isInteger(numericUserId) || numericUserId <= 0) return [];

        const conditions = ['user_id = $1'];
        const params = [numericUserId];

        if (status === 'unresolved') {
            conditions.push('resolved = FALSE');
        } else if (status === 'resolved') {
            conditions.push('resolved = TRUE');
        }

        if (topic && topic.trim()) {
            params.push(`%${topic.trim()}%`);
            conditions.push(`topic ILIKE $${params.length}`);
        }

        const { rows } = await query(
            `SELECT * FROM mistakes
             WHERE ${conditions.join(' AND ')}
             ORDER BY resolved ASC, created_at DESC`,
            params
        );

        return rows.map(formatMistake);
    },

    async findByIdAndUser(id, userId) {
        const numericId = Number(id);
        const numericUserId = Number(userId);
        if (!Number.isInteger(numericId) || !Number.isInteger(numericUserId)) return null;

        const { rows } = await query(
            `SELECT * FROM mistakes WHERE id = $1 AND user_id = $2 LIMIT 1`,
            [numericId, numericUserId]
        );
        return formatMistake(rows[0]);
    },

    async updateLesson(id, userId, aiLesson) {
        const { rows } = await query(
            `UPDATE mistakes
             SET ai_lesson = $1
             WHERE id = $2 AND user_id = $3
             RETURNING *`,
            [aiLesson, Number(id), Number(userId)]
        );
        return formatMistake(rows[0]);
    },

    async setResolved(id, userId, resolved) {
        const { rows } = await query(
            `UPDATE mistakes
             SET resolved = $1,
                 resolved_at = CASE WHEN $1 THEN NOW() ELSE NULL END
             WHERE id = $2 AND user_id = $3
             RETURNING *`,
            [Boolean(resolved), Number(id), Number(userId)]
        );
        return formatMistake(rows[0]);
    },

    async getSummaryByUser(userId) {
        const numericUserId = Number(userId);
        if (!Number.isInteger(numericUserId) || numericUserId <= 0) {
            return { totalMistakes: 0, unresolvedMistakes: 0, resolvedMistakes: 0, weakTopics: [] };
        }

        const countsRes = await query(
            `SELECT
                COUNT(*)::INTEGER AS total,
                COUNT(*) FILTER (WHERE resolved = FALSE)::INTEGER AS unresolved,
                COUNT(*) FILTER (WHERE resolved = TRUE)::INTEGER AS resolved
             FROM mistakes
             WHERE user_id = $1`,
            [numericUserId]
        );

        const topicsRes = await query(
            `SELECT topic,
                    COUNT(*)::INTEGER AS total,
                    COUNT(*) FILTER (WHERE resolved = FALSE)::INTEGER AS unresolved
             FROM mistakes
             WHERE user_id = $1
             GROUP BY topic
             ORDER BY unresolved DESC, total DESC
             LIMIT 6`,
            [numericUserId]
        );

        const c = countsRes.rows[0] || {};
        return {
            totalMistakes: c.total || 0,
            unresolvedMistakes: c.unresolved || 0,
            resolvedMistakes: c.resolved || 0,
            weakTopics: topicsRes.rows,
        };
    },
};

module.exports = Mistake;
