const { Pool } = require('pg');
const dotenv = require('dotenv');

// Load environment variables before creating the database pool.
dotenv.config();

// Reuse one connection pool for the whole app.
const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  max: Number(process.env.DB_POOL_MAX) || 10,
});

module.exports = pool;
