const bcrypt = require('bcryptjs');
const { query } = require('../config/db');

const EMAIL_REGEX = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
const ALLOWED_ROLES = ['candidate', 'recruiter'];

const formatUser = (row, { includePassword = false } = {}) => {
    if (!row) return null;

    const user = {
        _id: row.id,
        id: row.id,
        name: row.name,
        email: row.email,
        role: row.role || 'candidate',
        points: row.points,
        streak: row.streak,
        lastLogin: row.last_login,
        badges: row.badges || ['Newcomer 🎯'],
        completedModules: row.completed_modules || [],
        resetPasswordToken: row.reset_password_token,
        resetPasswordExpire: row.reset_password_expire,
        createdAt: row.created_at,
    };

    if (includePassword) {
        user.password = row.password;
    }

    return user;
};

const hashPassword = async (plainPassword) => {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(plainPassword, salt);
};

const User = {
    async create({ name, email, password, role = 'candidate' }) {
        if (!name || !String(name).trim()) {
            throw new Error('Please add a name');
        }
        if (!email || !EMAIL_REGEX.test(String(email))) {
            throw new Error('Please add a valid email');
        }
        if (!password || String(password).length < 6) {
            throw new Error('Password must be at least 6 characters');
        }

        const safeRole = ALLOWED_ROLES.includes(role) ? role : 'candidate';
        const hashedPassword = await hashPassword(password);
        const { rows } = await query(
            `INSERT INTO users (name, email, password, role)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [String(name).trim(), String(email).trim().toLowerCase(), hashedPassword, safeRole]
        );

        return formatUser(rows[0]);
    },

    async findByEmail(email, { includePassword = false } = {}) {
        if (!email) return null;
        const { rows } = await query(
            'SELECT * FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1',
            [String(email).trim()]
        );
        return formatUser(rows[0], { includePassword });
    },

    async findById(id, { includePassword = false } = {}) {
        const numericId = Number(id);
        if (!Number.isInteger(numericId) || numericId <= 0) return null;

        const { rows } = await query(
            'SELECT * FROM users WHERE id = $1 LIMIT 1',
            [numericId]
        );
        return formatUser(rows[0], { includePassword });
    },

    async findByResetToken(hashedToken) {
        const { rows } = await query(
            `SELECT * FROM users
             WHERE reset_password_token = $1
               AND reset_password_expire > NOW()
             LIMIT 1`,
            [hashedToken]
        );
        return formatUser(rows[0]);
    },

    async updateById(id, updates) {
        const numericId = Number(id);
        if (!Number.isInteger(numericId) || numericId <= 0) return null;

        const columnMap = {
            name: 'name',
            email: 'email',
            points: 'points',
            streak: 'streak',
            lastLogin: 'last_login',
            badges: 'badges',
            completedModules: 'completed_modules',
            resetPasswordToken: 'reset_password_token',
            resetPasswordExpire: 'reset_password_expire',
        };

        const setClauses = [];
        const values = [];

        if (updates.password !== undefined) {
            if (String(updates.password).length < 6) {
                throw new Error('Password must be at least 6 characters');
            }
            const hashedPassword = await hashPassword(updates.password);
            values.push(hashedPassword);
            setClauses.push(`password = $${values.length}`);
        }

        for (const [key, column] of Object.entries(columnMap)) {
            if (updates[key] !== undefined) {
                values.push(updates[key]);
                setClauses.push(`${column} = $${values.length}`);
            }
        }

        if (setClauses.length === 0) {
            return this.findById(numericId);
        }

        values.push(numericId);
        const { rows } = await query(
            `UPDATE users
             SET ${setClauses.join(', ')}
             WHERE id = $${values.length}
             RETURNING *`,
            values
        );

        return formatUser(rows[0]);
    },

    async getLeaderboard(limit = 10) {
        const { rows } = await query(
            `SELECT id, name, points, badges, streak
             FROM users
             ORDER BY points DESC
             LIMIT $1`,
            [limit]
        );

        return rows.map((row) => ({
            _id: row.id,
            id: row.id,
            name: row.name,
            points: row.points,
            badges: row.badges || ['Newcomer 🎯'],
            streak: row.streak,
        }));
    },

    async findCandidates() {
        const { rows } = await query(
            `SELECT u.id, u.name, u.email, u.role, u.points, u.streak, u.badges, u.completed_modules, u.created_at,
                    COUNT(DISTINCT a.id)::INTEGER AS assessments_count,
                    COUNT(DISTINCT la.id)::INTEGER AS attempts_count,
                    COALESCE(ROUND(AVG(la.score))::INTEGER, 0) AS avg_score
             FROM users u
             LEFT JOIN assessments a ON a.user_id = u.id
             LEFT JOIN learning_attempts la ON la.user_id = u.id
             WHERE u.role = 'candidate'
             GROUP BY u.id
             ORDER BY u.points DESC`
        );
        return rows.map((row) => ({
            ...formatUser(row),
            assessmentsCount: row.assessments_count,
            attemptsCount: row.attempts_count,
            avgScore: row.avg_score,
        }));
    },

    async findAll() {
        const { rows } = await query(
            'SELECT * FROM users ORDER BY created_at DESC'
        );
        return rows.map((row) => formatUser(row));
    },

    async matchPassword(enteredPassword, hashedPassword) {
        return bcrypt.compare(enteredPassword, hashedPassword);
    },
};

module.exports = User;
