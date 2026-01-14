const express = require('express');
const db = require('../db');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const data = req.body || {};
    if (!data.name || !data.email || !data.message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }

    const stmt = 'INSERT INTO contact_messages (name, email, phone, subject, message, service_type) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id';
    const params = [data.name, data.email, data.phone || null, data.subject || null, data.message, data.service_type || null];
    const r = await db.query(stmt, params);
    if (r.rows && r.rows[0]) {
      return res.json({ success: true, message: 'Message sent successfully' });
    }
    return res.status(500).json({ error: 'Failed to send message' });
  } catch (err) {
    console.error('contact route error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
