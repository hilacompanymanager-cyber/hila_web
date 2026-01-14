// server/llm-proxy.js - Minimal example proxy to an LLM provider (OpenAI)
// Usage:
//   1) set OPENAI_API_KEY in your environment
//   2) node server/llm-proxy.js

const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json({ limit: '2mb' }));

const OPENAI_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_KEY) console.warn('OPENAI_API_KEY is not set — configure it in your environment for production use.');

app.post('/api/design', async (req, res) => {
  try {
    const payload = req.body; // expect { submit_project: { summary, answers, attachments } }

    // Build a minimal prompt summarizing the submission (truncate attachments if too large)
    const bodySummary = JSON.stringify(payload.submit_project || {}).slice(0, 3000);

    const openaiResp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are an expert interior design assistant. Provide a concise analysis, suggestions for style, materials, rough cost ranges and next steps based on the user submission.' },
          { role: 'user', content: `Analyze project submission:\n${bodySummary}` }
        ],
        max_tokens: 800
      })
    });

    const data = await openaiResp.json();
    const reply = (data.choices && data.choices[0] && (data.choices[0].message && data.choices[0].message.content)) || JSON.stringify(data).slice(0,500);
    return res.json({ reply });
  } catch (err) {
    console.error('LLM proxy error:', err);
    res.status(500).json({ error: err.message || String(err) });
  }
});

app.listen(4000, () => console.log('LLM proxy running on http://localhost:4000'));
