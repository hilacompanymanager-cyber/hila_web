const express = require('express');
const bcrypt = require('bcrypt');
const { OAuth2Client } = require('google-auth-library');
const db = require('../db');

const router = express.Router();
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID || undefined);

async function ensureGoogleColumn() {
  try {
    await db.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS google_id VARCHAR(255);");
  } catch (e) { /* ignore */ }
}
ensureGoogleColumn();

router.post('/', async (req, res) => {
  const action = req.body.action || 'register';

  try {
    if (action === 'register') {
      const { email, password, full_name, phone } = req.body;
      if (!email || !password || !full_name) return res.status(400).json({ error: 'Email, password, and full name are required' });

      const existing = await db.query('SELECT id FROM users WHERE email = $1', [email]);
      if (existing.rows.length) return res.status(409).json({ error: 'User already exists' });

      const pwHash = await bcrypt.hash(password, 10);
      const username = email.split('@')[0];
      const insert = await db.query(
        'INSERT INTO users (username, email, password_hash, full_name, phone) VALUES ($1,$2,$3,$4,$5) RETURNING id, username, email, full_name, is_admin',
        [username, email, pwHash, full_name, phone || null]
      );
      return res.json({ success: true, message: 'User registered', user: insert.rows[0] });
    }

    if (action === 'login') {
      const { email, password } = req.body;
      const r = await db.query('SELECT id, username, email, password_hash, full_name, is_admin FROM users WHERE email = $1', [email]);
      const user = r.rows[0];
      if (!user) return res.status(401).json({ error: 'Invalid credentials' });
      const ok = await bcrypt.compare(password, user.password_hash);
      if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
      delete user.password_hash;
      req.session.user = user;
      return res.json({ success: true, user });
    }

    if (action === 'logout') {
      req.session = null;
      return res.json({ success: true });
    }

    if (action === 'google') {
      const id_token = req.body.id_token;
      if (!id_token) return res.status(400).json({ error: 'Missing id_token' });

      let payload;
      try {
        const ticket = await googleClient.verifyIdToken({ idToken: id_token, audience: process.env.GOOGLE_CLIENT_ID });
        payload = ticket.getPayload();
      } catch (e) {
        return res.status(401).json({ error: 'Invalid id_token' });
      }

      const email = payload.email;
      const name = payload.name || email.split('@')[0];
      const googleId = payload.sub;

      const q = await db.query('SELECT id, username, email, full_name, is_admin FROM users WHERE google_id = $1 OR email = $2 LIMIT 1', [googleId, email]);
      let user = q.rows[0];
      if (user) {
        await db.query('UPDATE users SET google_id = $1 WHERE id = $2', [googleId, user.id]);
      } else {
        const randpw = require('crypto').randomBytes(16).toString('hex');
        const pwHash = await bcrypt.hash(randpw, 10);
        let username = email.split('@')[0].replace(/[^a-z0-9_\-]/ig, '');
        const base = username || 'user';
        let i = 1;
        while (true) {
          const check = await db.query('SELECT id FROM users WHERE username = $1', [username]);
          if (!check.rows.length) break;
          username = base + i; i++;
        }
        const ins = await db.query('INSERT INTO users (username, email, password_hash, full_name, phone, google_id) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id, username, email, full_name, is_admin', [username, email, pwHash, name, null, googleId]);
        user = ins.rows[0];
      }

      req.session.user = user;
      return res.json({ success: true, user, message: 'Signed in with Google' });
    }

    return res.status(400).json({ error: 'Unknown action' });
  } catch (err) {
    console.error('users route error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
