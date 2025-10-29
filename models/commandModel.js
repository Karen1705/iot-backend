// models/commandModel.js
const pool = require('./db');

async function insertCommand(command, payload, source) {
  const sql = `INSERT INTO commands (command, payload, source, created_at) VALUES (?, ?, ?, NOW())`;
  const [res] = await pool.execute(sql, [command, JSON.stringify(payload||{}), source||'web']);
  return res.insertId;
}

module.exports = { insertCommand };
