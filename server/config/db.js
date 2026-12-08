import 'dotenv/config';
import { Pool } from 'pg';
import 'colors';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const connectDB = async () => {
  try {
    await pool.query('SELECT 1');
    console.log('PostgreSQL Connected'.cyan.underline.bold);
  } catch (err) {
    console.error(`PostgreSQL Connection Error: ${err.message}`.red.bold);
    process.exit(1);
  }
};

export { pool, connectDB };