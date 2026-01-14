const express = require('express');
const db = require('../db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const sessionId = req.query.session_id;
    if (!sessionId) return res.status(400).json({ error: 'Session ID is required' });
    const r = await db.query('SELECT * FROM chat_messages WHERE session_id = $1 ORDER BY created_at ASC', [sessionId]);
    return res.json(r.rows);
  } catch (err) {
    console.error('chat get error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const data = req.body || {};
    const stmt = 'INSERT INTO chat_messages (session_id, user_name, user_email, message, is_admin) VALUES ($1,$2,$3,$4,$5)';
    await db.query(stmt, [data.session_id, data.user_name || null, data.user_email || null, data.message, data.is_admin ? true : false]);
    return res.json({ success: true });
  } catch (err) {
    console.error('chat post error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
