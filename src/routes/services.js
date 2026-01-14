const express = require('express');
const db = require('../db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const r = await db.query('SELECT * FROM services WHERE active = true ORDER BY id');
    return res.json(r.rows);
  } catch (err) {
    console.error('services list error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid id' });
    const r = await db.query('SELECT * FROM services WHERE id = $1 AND active = true', [id]);
    if (!r.rows.length) return res.status(404).json({ error: 'Service not found' });
    return res.json(r.rows[0]);
  } catch (err) {
    console.error('services get error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
