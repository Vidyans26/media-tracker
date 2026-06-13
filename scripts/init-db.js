const fs = require('fs');
const path = require('path');
const pool = require('../src/config/database');

const initDb = async () => {
  const sqlPath = path.join(__dirname, '..', 'src', 'db', 'init.sql');
  const schemaSql = fs.readFileSync(sqlPath, 'utf-8');

  try {
    await pool.query(schemaSql);
    console.log('Database initialized successfully.');
  } catch (error) {
    console.error('Database initialization failed:', error.message || error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
};

initDb();
