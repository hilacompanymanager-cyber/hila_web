const express = require('express');
const db = require('../db');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const category = req.query.category || null;
    const featured = req.query.featured || null;
    const limit = parseInt(req.query.limit || '20');
    const offset = parseInt(req.query.offset || '0');

    let sql = 'SELECT * FROM projects WHERE 1=1';
    const params = [];
    if (category) { params.push(category); sql += ` AND category = $${params.length}`; }
    if (featured) { sql += ' AND featured = true'; }
    params.push(limit); params.push(offset);
    sql += ` ORDER BY created_at DESC LIMIT $${params.length-1} OFFSET $${params.length}`;

    const r = await db.query(sql, params);
    return res.json(r.rows);
  } catch (err) {
    console.error('projects list error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (!id) return res.status(400).json({ error: 'Invalid id' });
    const r = await db.query('SELECT * FROM projects WHERE id = $1', [id]);
    if (!r.rows.length) return res.status(404).json({ error: 'Project not found' });
    return res.json(r.rows[0]);
  } catch (err) {
    console.error('projects get error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
