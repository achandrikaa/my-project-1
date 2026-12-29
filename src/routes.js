const express = require('express');
const db = require('./db');
const validateCandidate = require('./validate');

const router = express.Router();

// Protects the routes that expose candidates' personal data
function adminOnly(req, res, next) {
  const key = process.env.ADMIN_KEY;
  if (!key || req.get('x-admin-key') !== key) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  next();
}

// POST /api/candidates - register a candidate
router.post('/', (req, res) => {
  const { data, errors } = validateCandidate(req.body);
  if (Object.keys(errors).length) {
    return res.status(400).json({ success: false, errors });
  }

  try {
    db.exec('BEGIN');
    const { lastInsertRowid } = db
      .prepare(
        `INSERT INTO candidates (full_name, email, phone, dob, qualification, position)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(data.fullName, data.email, data.phone, data.dob, data.qualification, data.position);

    // Registration number built from the unique row id, e.g. REG-2026-000001
    const registrationNo = `REG-${new Date().getFullYear()}-${String(lastInsertRowid).padStart(6, '0')}`;
    db.prepare('UPDATE candidates SET registration_no = ? WHERE id = ?').run(registrationNo, lastInsertRowid);
    db.exec('COMMIT');

    res.status(201).json({ success: true, message: 'Registration successful', registrationNo });
  } catch (err) {
    db.exec('ROLLBACK');
    if (err.message.includes('UNIQUE')) {
      return res.status(409).json({ success: false, message: 'Email or phone is already registered' });
    }
    throw err;
  }
});

// GET /api/candidates - list all (admin)
router.get('/', adminOnly, (req, res) => {
  const rows = db.prepare('SELECT * FROM candidates ORDER BY id DESC').all();
  res.json({ success: true, count: rows.length, data: rows });
});

// GET /api/candidates/:registrationNo - one candidate (admin)
router.get('/:registrationNo', adminOnly, (req, res) => {
  const row = db.prepare('SELECT * FROM candidates WHERE registration_no = ?').get(req.params.registrationNo);
  if (!row) return res.status(404).json({ success: false, message: 'Candidate not found' });
  res.json({ success: true, data: row });
});

// DELETE /api/candidates/:registrationNo (admin)
router.delete('/:registrationNo', adminOnly, (req, res) => {
  const { changes } = db.prepare('DELETE FROM candidates WHERE registration_no = ?').run(req.params.registrationNo);
  if (!changes) return res.status(404).json({ success: false, message: 'Candidate not found' });
  res.json({ success: true, message: 'Candidate deleted' });
});

module.exports = router;
