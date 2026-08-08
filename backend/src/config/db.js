import pg from 'pg';
import dotenv from 'dotenv';
import { initializeDatabaseSchema } from '../models/schema.js';

dotenv.config();

const { Pool } = pg;

// PostgreSQL Connection Pool Setup
const isProduction = process.env.NODE_ENV === 'production';

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL || `postgresql://${process.env.PG_USER}:${process.env.PG_PASSWORD}@${process.env.PG_HOST}:${process.env.PG_PORT}/${process.env.PG_DATABASE}`,
  ssl: isProduction ? { rejectUnauthorized: false } : false,
});

export const query = (text, params) => pool.query(text, params);

export const connectDB = async () => {
  try {
    const res = await pool.query('SELECT NOW()');
    console.log(`[PostgreSQL DB] Connected successfully at ${res.rows[0].now}`);
    await initializeDatabaseSchema();
  } catch (error) {
    console.error('[PostgreSQL DB Connection Error]:', error.message);
    console.log('Note: Ensure PostgreSQL server is running or DATABASE_URL is configured in backend/.env');
  }
};

export default { pool, query, connectDB };
