<?php session_start(); if (isset($_SESSION['user'])) { header('Location: /pages/dashboard.php'); exit; } ?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Register - Hila</title>
  <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
  <script>
  // Google Sign-In (Identity Services)
  const GOOGLE_CLIENT_ID = "<?php echo htmlspecialchars(getenv('GOOGLE_CLIENT_ID') ?: ''); ?>";
  (function() {
    if (GOOGLE_CLIENT_ID) {
      var s = document.createElement('script');
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true; s.defer = true;
      s.onload = function() {
        try {
          window.google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: async function(res){
              try {
                const r = await fetch('/api/users', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ action: 'google', id_token: res.credential })
                });
                const text = await r.text();
                let json = null;
                try { json = JSON.parse(text); } catch(e) {}
                if (r.ok) {
                  document.getElementById('msg').style.color = 'green';
                  document.getElementById('msg').textContent = (json && (json.message || json.success)) || 'Signed in. Redirecting...';
                  setTimeout(()=>location.href='/pages/dashboard.php', 800);
                } else {
                  document.getElementById('msg').style.color = 'red';
                  document.getElementById('msg').textContent = (json && (json.error)) || text || 'Google sign-in failed';
                }
              } catch (err) {
                document.getElementById('msg').style.color = 'red';
                document.getElementById('msg').textContent = 'Error: ' + (err.message || err);
              }
            }
          });
          window.google.accounts.id.renderButton(document.getElementById('g_id_signin'), { theme: 'outline', size: 'large' });
          try { var h = document.getElementById('g_id_hint'); if (h) h.style.display='none'; } catch(e){}
        } catch (e) {
          console.error('Google Identity init failed', e);
        }
      };
      document.head.appendChild(s);
    } else {
      var place = document.getElementById('g_id_signin');
      if (place) place.style.display = 'none';
    }
  })();
  </script>
  <div class="container" style="max-width:600px;margin:40px auto;">
    <h1>Register</h1>
    <form id="registerForm">
      <div>
        <label>Full Name</label>
        <input type="text" name="full_name" required>
      </div>
      <div>
        <label>Email</label>
        <input type="email" name="email" required>
      </div>
      <div>
        <label>Phone</label>
        <input type="tel" name="phone">
      </div>
      <div>
        <label>Password</label>
        <input type="password" name="password" required>
      </div>
      <div style="margin-top:12px;">
        <button type="submit" class="btn btn-primary">Register</button>
        <a href="/pages/login.php" style="margin-left:12px;">Already have an account? Login</a>

      </div>
    </form>
    <div id="msg" style="margin-top:10px;color:red"></div>
  </div>

  <div style="max-width:600px;margin:6px auto 26px; text-align:center;">
    <div id="g_id_signin" style="display:inline-block;margin-top:12px;"></div>
    <div id="g_id_hint" style="margin-top:8px;color:#666;font-size:13px">To enable "Sign in with Google", set the server env var <code>GOOGLE_CLIENT_ID</code> and provide a Google OAuth client ID.</div>
  </div>

  <script>
  document.getElementById('registerForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const form = e.target;
    const data = {
      action: 'register',
      email: form.email.value.trim(),
      password: form.password.value,
      full_name: form['full_name'].value.trim(),
      phone: form.phone.value.trim()
    };

    const msg = document.getElementById('msg');
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch (_) { /* not JSON response */ }

      if (res.ok) {
        msg.style.color = 'green';
        msg.textContent = (json && (json.message || json.success)) || 'Registered. Redirecting to login...';
        setTimeout(() => location.href='/pages/login.php', 1200);
      } else {
        msg.style.color = 'red';
        msg.textContent = (json && (json.error || json.message)) || text || 'Registration failed';
      }
    } catch (err) {
      msg.style.color = 'red';
      msg.textContent = 'Network or server error: ' + (err.message || err);
    }
  });
  </script>
</body>
</html>