const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'dh123456789!',
  database: 'my_db'
});

module.exports = pool;

