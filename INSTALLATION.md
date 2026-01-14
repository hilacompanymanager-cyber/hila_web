# Quick Installation Guide - Hila Website

## 🚀 Quick Start (5 minutes)

### Step 1: Database Setup
```bash
# Create database
createdb -h localhost hila_website

# Import schema
psql -h localhost -d hila_website -f database/schema.sql
```

### Step 2: Web Server
```bash
# For development - Python server
python3 -m http.server 8000

# For production - Copy to web server directory
cp -r * /var/www/html/hila-website/
```

### Step 3: Configure PHP
Edit `api/database.php` and update database credentials:
```php
$host = 'localhost';
$dbname = 'hila_website';
$username = 'your_username';
$password = 'your_password';
```

### Step 4: Test
Open browser and navigate to:
- Development: `http://localhost:8000`
- Production: `http://yourdomain.com/hila-website`

## ✅ Features Working Out of the Box

- ✅ Multilingual support (EN/AR/DE)
- ✅ Responsive design
- ✅ Interactive portfolio
- ✅ Before/After slider
- ✅ Live chat widget
- ✅ Contact forms
- ✅ User registration/login
- ✅ Payment system ready

## 🔧 Production Configuration

### Apache .htaccess
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^api/(.*)$ api/database.php [QSA,L]
```

### Nginx Configuration
```nginx
location /api/ {
    try_files $uri $uri/ /api/database.php?$query_string;
}
```

### Node/Express (alternative to PHP)
If you prefer to run a Node.js API instead of the PHP `api/database.php`, the project includes a scaffolded Express server and Docker configuration.

Quick steps using Docker Compose:
```bash
# from project root
docker-compose up --build
```

The Node API will be available on port `3000` by default; the Postgres service will run on `5432`.

Environment variables for the Node API are in `.env.example`. Set `GOOGLE_CLIENT_ID` there for Google Sign-In.

### Google Sign-In
1. Create a **OAuth 2.0 Client ID** (Web application) in Google Cloud Console and add your site origin to **Authorized JavaScript origins**.
2. Set the environment variable on your server: `GOOGLE_CLIENT_ID="your-client-id.apps.googleusercontent.com"`.
3. Restart your web server/PHP-FPM so the env var is available to `api/database.php`.

## 📧 Email Configuration
Update contact form email in `api/database.php`:
```php
$to = 'info@hila-design.com'; // Change to your email
```

## 🎨 Customization
- Logo: Replace files in `assets/images/`
- Colors: Edit CSS variables in `assets/css/style.css`
- Content: Update HTML files
- Languages: Modify translations in `assets/js/main.js`

## 🆘 Troubleshooting

### Common Issues:
1. **Database connection failed**: Check credentials in `api/database.php`
2. **Images not loading**: Check file permissions
3. **API not working**: Ensure PHP has PostgreSQL extension
4. **Chat not working**: Check database connection

### Support:
Email: ghasemseifibusiness@gmail.com
