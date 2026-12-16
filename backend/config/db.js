const { Pool } = require('pg');

const hasDiscreteConfig = Boolean(process.env.PGHOST);

const connectionString =
    process.env.DATABASE_URL ||
    'postgresql://postgres:postgres@localhost:5432/skillbridge';

const targetHost = hasDiscreteConfig ? process.env.PGHOST : connectionString;

const isLocalhost =
    targetHost.includes('localhost') ||
    targetHost.includes('127.0.0.1');

const useSSL =
    process.env.DATABASE_SSL === 'false'
        ? false
        : process.env.DATABASE_SSL === 'true' ||
          (!hasDiscreteConfig && connectionString.includes('sslmode=require')) ||
          !isLocalhost;

const poolConfig = hasDiscreteConfig
    ? {
          host: process.env.PGHOST,
          port: Number(process.env.PGPORT || 5432),
          user: process.env.PGUSER || 'postgres',
          password: process.env.PGPASSWORD,
          database: process.env.PGDATABASE || 'postgres',
          ssl: useSSL ? { rejectUnauthorized: false } : false,
      }
    : {
          connectionString,
          ssl: useSSL ? { rejectUnauthorized: false } : false,
      };

const pool = new Pool(poolConfig);

const initSchema = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            role VARCHAR(50) NOT NULL DEFAULT 'candidate',
            points INTEGER NOT NULL DEFAULT 100,
            streak INTEGER NOT NULL DEFAULT 1,
            last_login TIMESTAMPTZ NOT NULL DEFAULT NOW(),
            badges TEXT[] NOT NULL DEFAULT ARRAY['Newcomer 🎯']::TEXT[],
            completed_modules TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
            reset_password_token VARCHAR(255),
            reset_password_expire TIMESTAMPTZ,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
    `);

    await pool.query(`
        ALTER TABLE users
        ADD COLUMN IF NOT EXISTS role VARCHAR(50) NOT NULL DEFAULT 'candidate';
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS assessments (
            id SERIAL PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            skills TEXT,
            interests TEXT,
            analysis TEXT,
            recommendations JSONB NOT NULL DEFAULT '[]'::JSONB,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS learning_attempts (
            id SERIAL PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            attempt_type VARCHAR(50) NOT NULL,
            topic VARCHAR(255) NOT NULL,
            score INTEGER NOT NULL DEFAULT 0,
            total_questions INTEGER NOT NULL DEFAULT 1,
            details JSONB NOT NULL DEFAULT '[]'::JSONB,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS mistakes (
            id SERIAL PRIMARY KEY,
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            attempt_id INTEGER REFERENCES learning_attempts(id) ON DELETE SET NULL,
            source_type VARCHAR(50) NOT NULL,
            topic VARCHAR(255) NOT NULL,
            question TEXT NOT NULL,
            user_answer TEXT,
            correct_answer TEXT,
            explanation TEXT,
            ai_lesson TEXT,
            resolved BOOLEAN NOT NULL DEFAULT FALSE,
            resolved_at TIMESTAMPTZ,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
    `);

    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_assessments_user_id ON assessments(user_id);
        CREATE INDEX IF NOT EXISTS idx_users_points ON users(points DESC);
        CREATE INDEX IF NOT EXISTS idx_learning_attempts_user_id ON learning_attempts(user_id, created_at DESC);
        CREATE INDEX IF NOT EXISTS idx_mistakes_user_id ON mistakes(user_id, resolved, created_at DESC);
    `);

    await pool.query(`
        ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
        ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
        ALTER TABLE public.learning_attempts ENABLE ROW LEVEL SECURITY;
        ALTER TABLE public.mistakes ENABLE ROW LEVEL SECURITY;

        REVOKE ALL PRIVILEGES ON TABLE
            public.users,
            public.assessments,
            public.learning_attempts,
            public.mistakes
        FROM PUBLIC;

        DO $$
        BEGIN
            IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'anon') THEN
                EXECUTE 'REVOKE ALL PRIVILEGES ON TABLE public.users, public.assessments, public.learning_attempts, public.mistakes FROM anon';
            END IF;
            IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'authenticated') THEN
                EXECUTE 'REVOKE ALL PRIVILEGES ON TABLE public.users, public.assessments, public.learning_attempts, public.mistakes FROM authenticated';
            END IF;
        END
        $$;
    `);
};

const connectDB = async () => {
    await pool.query('SELECT 1');
    await initSchema();
    console.log('PostgreSQL Connected');
};

const disconnectDB = async () => {
    await pool.end();
};

module.exports = {
    pool,
    query: (text, params) => pool.query(text, params),
    connectDB,
    disconnectDB,
};
