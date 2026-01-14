const express = require('express');
const db = require('../db');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const data = req.body || {};
    // use session user if not provided
    const userId = data.user_id || (req.session && req.session.user && req.session.user.id) || null;
    if (!userId || !Array.isArray(data.items) || data.items.length === 0) {
      return res.status(400).json({ error: 'user_id and items are required' });
    }

    const client = await db.pool.connect();
    try {
      await client.query('BEGIN');
      let total = 0;
      for (const it of data.items) {
        const price = parseFloat(it.price || 0) || 0;
        const qty = Math.max(1, parseInt(it.quantity || 1));
        total += price * qty;
      }
      const ins = await client.query('INSERT INTO orders (user_id, total_amount, currency, status, notes) VALUES ($1,$2,$3,$4,$5) RETURNING id', [userId, total, data.currency || 'USD', 'pending', data.notes || null]);
      const orderId = ins.rows[0].id;
      for (const it of data.items) {
        await client.query('INSERT INTO order_items (order_id, service_id, price, quantity) VALUES ($1,$2,$3,$4)', [orderId, it.service_id, it.price || 0, it.quantity || 1]);
      }
      await client.query('COMMIT');
      return res.json({ success: true, order_id: orderId });
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }
  } catch (err) {
    console.error('orders post error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
