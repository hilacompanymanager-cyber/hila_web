const express = require('express');
const db = require('../db');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const data = req.body || {};
    if (!data.user_id || !data.amount || !data.payment_method) return res.status(400).json({ error: 'user_id, amount and payment_method required' });
    const r = await db.query('INSERT INTO payments (user_id, amount, currency, payment_method, payment_status, transaction_id, project_id, description) VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING id', [data.user_id, data.amount, data.currency || 'USD', data.payment_method, data.payment_status || 'pending', data.transaction_id || null, data.project_id || null, data.description || null]);
    return res.json({ success: true, payment_id: r.rows[0].id });
  } catch (err) {
    console.error('payments error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
