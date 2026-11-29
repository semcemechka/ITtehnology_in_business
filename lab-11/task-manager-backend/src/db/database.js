const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: String(process.env.DB_PASSWORD),
});

pool.connect((err, client, release) => {
  if (err) {
    return console.error('❌ Ошибка подключения к PostgreSQL:', err.message);
  }
  console.log('✅ Подключено к базе данных PostgreSQL');
  release();
});

module.exports = pool;