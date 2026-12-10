const { Pool } = require('pg');

const hasDiscreteConfig = Boolean(process.env.PGHOST);

const connectionString =
    process.env.DATABASE_URL ||
    'postgresql://postgres:postgres@localhost:5432/careercraft';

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
        CREATE INDEX IF NOT EXISTS idx_assessments_user_id ON assessments(user_id);
        CREATE INDEX IF NOT EXISTS idx_users_points ON users(points DESC);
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
