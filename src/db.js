const path = require('node:path');
const { DatabaseSync } = require('node:sqlite'); // built into Node, no DB server needed

const db = new DatabaseSync(process.env.DB_FILE || path.join(__dirname, '..', 'candidates.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS candidates (
    id              INTEGER PRIMARY KEY AUTOINCREMENT,
    registration_no TEXT UNIQUE,
    full_name       TEXT NOT NULL,
    email           TEXT NOT NULL UNIQUE,
    phone           TEXT NOT NULL UNIQUE,
    dob             TEXT NOT NULL,
    qualification   TEXT NOT NULL,
    position        TEXT NOT NULL,
    created_at      TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;
