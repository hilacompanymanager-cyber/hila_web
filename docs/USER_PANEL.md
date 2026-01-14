# User & Admin Panel (PHP) — Setup & Usage

This adds a simple user panel (register/login/dashboard), order creation (select multiple services), a mock payment flow, and a lightweight admin panel to manage orders.

## What was added
- DB: `orders`, `order_items` tables + `is_admin` column (in `database/schema.sql`).
- `scripts/create_admin.php` to create an admin user with hashed password.
- API: extended `api/database.php` with `orders` endpoints (POST /api/orders, GET /api/orders, PUT /api/orders/:id).
- Pages: `pages/register.php`, `pages/login.php`, `pages/dashboard.php`, `pages/order.php`, `pages/payment.php`.
- Admin: `admin/index.php` (requires admin user logged in via main login).
- Small CSS tweaks in `assets/css/style.css`.

## Setup
1. Run your database migration with `database/schema.sql` (Postgres). Ensure DB `hila_website` exists and `api/database.php` DB credentials are correct.
2. Create an admin account from the command line:
   php scripts/create_admin.php admin@example.com "YourSecurePassword" "Admin Name"
3. Start your PHP web server that serves this project or deploy to your PHP-enabled host. Example for local testing:
   php -S localhost:8000 -t .
4. Open http://localhost:8000/pages/register.php to register a new user or login as admin using the created admin credentials.

## Testing the flow
- Register a user, login, go to Dashboard, select one or more services, enter a price per service (or 0) and click "Create Request & Pay".
- You'll be redirected to a mock payment page. Click "Pay Now" to simulate a payment; it records a payment and sets the order status to `paid`.
- Admin: Login as admin, open `/admin/index.php` to view and update orders.

## Security notes
- Passwords are hashed using PHP's `password_hash`.
- Use HTTPS in production.
- For production integrate a real payment gateway (Stripe, PayPal, Iranian gateways), verify callbacks using secrets, and do server-side price calculation rather than trusting client-provided `price`.

If you want, I can now:
- Integrate a real payment gateway (Stripe or a local Iranian provider),
- Harden auth (CSRF protection, session timeouts),
- Build a richer admin (AdminLTE),
- Add client-side validations and better UI/UX.

Tell me which of these you'd like next.