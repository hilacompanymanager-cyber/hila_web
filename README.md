# Hila Architecture & Interior Design Website

A complete professional website for Hila Architecture & Interior Design company with multilingual support (English, Arabic, German) and comprehensive features.

## 🌟 Features

### Core Features
- **Multilingual Support**: English, Arabic, German with RTL support for Arabic
- **Responsive Design**: Mobile-first approach with modern CSS Grid and Flexbox
- **Interactive Portfolio**: Project showcase with filtering and modal views
- **Before/After Comparisons**: Interactive slider for transformation showcases
- **Live Chat System**: Real-time chat widget with database storage
- **User Authentication**: Registration and login system
- **Contact Forms**: Professional contact forms with validation
- **Payment Integration**: Support for Visa, MasterCard, PayPal, and Cryptocurrency

### Technical Features
- **Database**: PostgreSQL with complete schema
- **API**: RESTful PHP API for all backend operations
- **Modern CSS**: Custom CSS framework with Hila brand colors
- **JavaScript**: Vanilla JS with modular architecture
- **SEO Optimized**: Proper meta tags and semantic HTML

## 🏗️ Project Structure

```
hila-website/
├── api/
│   └── database.php          # PHP API endpoints
├── assets/
│   ├── css/
│   │   └── style.css         # Main stylesheet
│   ├── images/
│   │   ├── logo1.png         # Original logos
│   │   ├── logo2.png
│   │   ├── logo3.jpg
│   │   ├── logo4.png         # New Hila logos
│   │   ├── logo5.png         # Main logo (hilaEn.png)
│   │   └── logo6.jpg         # Alternative logo
│   └── js/
│       ├── main.js           # Main JavaScript functionality
│       └── portfolio.js      # Portfolio-specific features
├── database/
│   └── schema.sql            # Complete database schema
├── pages/
│   ├── before-after.html     # Before/After comparisons
│   ├── login.html            # User login page
│   ├── portfolio.html        # Portfolio showcase
│   └── register.html         # User registration
├── index.html                # Main homepage
└── README.md                 # This file
```

## 🚀 Installation & Setup

### Prerequisites
- Web server (Apache/Nginx)
- PHP 7.4+
- PostgreSQL 12+
- Modern web browser

### Database Setup
1. Create PostgreSQL database:
```bash
createdb -h localhost hila_website
```

2. Import schema:
```bash
psql -h localhost -d hila_website -f database/schema.sql
```

3. Set environment variables:
```bash
export PGUSER=your_username
export PGPASSWORD=your_password
```

### Web Server Setup
1. Copy files to web server directory
2. Configure web server to serve static files
3. Ensure PHP can connect to PostgreSQL
4. Set proper file permissions

### Local Development
For quick testing, use Python's built-in server:
```bash
python3 -m http.server 8000
```

## 🎨 Design System

### Brand Colors
- **Primary Red**: #dc2626
- **Primary Blue**: #1e40af
- **White**: #ffffff
- **Gray Scale**: #f9fafb to #111827

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- Responsive grid system
- Modern button styles
- Card components
- Form elements
- Navigation components
- Modal dialogs

## 🌐 Multilingual Support

### Supported Languages
- **English (EN)**: Default language
- **Arabic (AR)**: RTL support included
- **German (DE)**: Full translation

### Adding New Languages
1. Add translations to `assets/js/main.js`
2. Add language button to header
3. Update `updateDirection()` function if RTL needed

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Features
- Mobile-first approach
- Touch-friendly interactions
- Optimized images
- Collapsible navigation

## 🔧 API Endpoints

### Live Chat Backend (Optional)
You can configure the Live Chat widget to forward messages to an AI backend (for example an LLM-powered service or your support API). Configuration is done in the chat widget settings (click ⚙️) and requires:
- Backend URL (POST) — endpoint that accepts JSON: `{ "message": "<user message>", "session_id": "<session>" }`
- Optional API key (put in the `x-api-key` header)

Expected response (JSON):
- `{ "reply": "Text reply to show in chat" }`

If no backend is configured, the widget uses a local interactive fallback called "AI Designer" that asks a short questionnaire (project type, space, area, style, budget, timeline, contact) and can optionally submit the collected project to your backend (if enabled).

To add a simple server-side pass-through using Node/Express and OpenAI, you can use the following minimal example (replace with your provider):
```js
const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());
app.post('/api/chat', async (req, res) => {
  const { message } = req.body;
  // Call your LLM or internal logic here and return JSON
  // Example: call OpenAI or another LLM provider
  // const reply = await callLLM(message);
  return res.json({ reply: `Echo: ${message}` });
});
app.listen(4000);
```

If you prefer us to wire a real LLM integration, provide your desired provider (OpenAI, Anthropic, Azure OpenAI, etc.) and credentials and we can add a secure server-side implementation.

### Chat widget testing & features
- Start the site locally and open the chat widget (bottom-right button).  
- Click ⚙️ to open settings and enter a backend URL (optional). Use the Test Backend button to verify connectivity.  
- You can set a WhatsApp number (international format, no leading +) in the settings using the **WhatsApp number** field — this will be used for all handoffs.  
- Click **Start AI Designer** to trigger the questionnaire assistant — all questions that have options will render as selectable buttons; image uploads are supported for inspiration files.  
- After the questionnaire finishes you'll get a summary, the design assistant's response (if backend is configured), and a WhatsApp link that pre-fills the summary and AI notes.  
- Use 🧹 to clear chat history (localStorage).  

### LLM proxy server example
If you want a secure server-side integration with an LLM (recommended), here's a minimal Node/Express example you can adapt and deploy. The server acts as a small proxy that accepts a JSON payload and forwards it to an LLM provider using an API key stored in an environment variable.

```js
// server/llm-proxy.js (minimal example)
// Usage: set OPENAI_API_KEY in env and run `node server/llm-proxy.js`
const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json({limit: '2mb'}));

const OPENAI_KEY = process.env.OPENAI_API_KEY;
if (!OPENAI_KEY) console.warn('OPENAI_API_KEY is not set.');

app.post('/api/design', async (req, res) => {
  try {
    const payload = req.body; // expect { submit_project: { summary, answers, attachments } }
    // build prompt or call Chat Completions API accordingly
    const openaiResp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages: [{ role: 'system', content: 'You are an interior design assistant.' }, { role: 'user', content: `Analyze project:\n${JSON.stringify(payload.submit_project).slice(0,2000)}`}],
        max_tokens: 800
      })
    });
    const data = await openaiResp.json();
    return res.json({ reply: data.choices && data.choices[0] && data.choices[0].message ? data.choices[0].message.content : JSON.stringify(data).slice(0,500) });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error: ' + (err.message || err));
  }
});

app.listen(4000, () => console.log('LLM proxy running on http://localhost:4000'));
```

Notes:
- This is a minimal example for local testing. For production you should add authentication, request validation, rate limiting, logging, and secure storage for API keys (don't commit them to repo).  
- The endpoint `/api/design` accepts the Designer payload and returns a short AI-generated reply in JSON: { reply: string }.

### Running E2E tests (Playwright)
1. Install dev deps: `npm install --save-dev @playwright/test`  
2. Install browser binaries: `npx playwright install`  
3. Run a local server from the repository root (Playwright config will start a simple `python -m http.server 8000` if not running).  
4. Run the E2E tests: `npm run test:e2e`  

The E2E tests verify three important flows: contact->WhatsApp handoff, Designer question flow (options + file upload), and backend submission (mocked).
## 🔧 API Endpoints

### Services
- `GET /api/services` - Get all services
- `GET /api/services/{id}` - Get specific service

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/{id}` - Get specific project
- `GET /api/projects?category=residential` - Filter by category

### Contact
- `POST /api/contact` - Submit contact form

### Users
- `POST /api/users` - Register/Login user

### Chat
- `GET /api/chat?session_id={id}` - Get chat messages
- `POST /api/chat` - Send chat message

### Payments
- `POST /api/payments` - Process payment
- `GET /api/payments` - Get payment history

## 🎯 Key Features Explained

### Before/After Slider
Interactive comparison slider allowing users to drag and see transformations:
- Touch and mouse support
- Smooth animations
- Responsive design

### Live Chat
Real-time chat system with:
- Session management
- Message persistence
- Admin responses
- Mobile-friendly interface

### Portfolio Filtering
Dynamic portfolio filtering with:
- Category-based filtering
- Smooth animations
- Modal project views
- Load more functionality

### User Authentication
Complete auth system with:
- Registration validation
- Password hashing
- Session management
- Form validation

## 🔒 Security Features

- SQL injection prevention
- XSS protection
- CSRF protection
- Password hashing
- Input validation
- Secure headers

## 🌟 Performance Optimizations

- Optimized images
- Minified CSS/JS (production ready)
- Lazy loading
- Efficient database queries
- Caching strategies
- CDN ready

## 📞 Support & Contact

For technical support or customization requests:
- **Email**: ghasemseifibusiness@gmail.com
- **Website**: [Live Demo](https://hila-design-2.lindy.site)

## 📄 License

This project is created for Hila Architecture & Interior Design company.
All rights reserved © 2025 Hila Architecture & Interior Design.

## 🚀 Deployment

### Production Checklist
- [ ] Update database credentials
- [ ] Configure web server
- [ ] Set up SSL certificate
- [ ] Configure email service
- [ ] Set up payment gateways
- [ ] Test all functionality
- [ ] Set up monitoring
- [ ] Configure backups

### Environment Variables
```bash
PGUSER=your_db_user
PGPASSWORD=your_db_password
PGDATABASE=hila_website
PGHOST=localhost
PGPORT=5432
```

## 🔄 Updates & Maintenance

### Regular Tasks
- Database backups
- Security updates
- Content updates
- Performance monitoring
- User feedback review

### Version History
- **v1.0.0** - Initial release with all core features
- Complete multilingual support
- Full responsive design
- Database integration
- API implementation

---

**Built with ❤️ for Hila Architecture & Interior Design**
