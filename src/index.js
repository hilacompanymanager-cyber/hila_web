require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieSession = require('cookie-session');
const usersRoute = require('./routes/users');
const db = require('./db');

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieSession({ name: 'hila_sess', keys: [process.env.SESSION_SECRET || 'devsecret'], maxAge: 24 * 60 * 60 * 1000 }));

app.get('/health', (req, res) => res.json({ ok: true }));

app.use('/api/users', usersRoute);
const contactRoute = require('./routes/contact');
const servicesRoute = require('./routes/services');
app.use('/api/contact', contactRoute);
app.use('/api/services', servicesRoute);

app.get('/', (req, res) => {
  res.send('Hila API - Node/Express');
});

app.listen(PORT, () => {
  console.log(`Hila API listening on port ${PORT}`);
});
