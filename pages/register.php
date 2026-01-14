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
  // Inline dev fallback: ensures postToUsers exists even if external script didn't load
  (function(){
    if (!window.__DEV_USERS__) {
      window.__DEV_USERS__ = {
        postToUsers: async function(data){
          const readUsers = ()=>{ try { return JSON.parse(localStorage.getItem('dev_users')||'[]'); } catch(e){ return []; } }
          const writeUsers = (u)=> localStorage.setItem('dev_users', JSON.stringify(u));
          const setSession = (s)=> localStorage.setItem('dev_session', JSON.stringify(s));
          const action = data.action || 'register';
          if (action === 'register'){
            if (!data.email || !data.password || !data.full_name) return { ok: false, json: { error: 'Email, password and full name are required' } };
            const users = readUsers();
            if (users.find(u => u.email === data.email)) return { ok: false, json: { error: 'User already exists' } };
            const user = { id: Date.now(), username: data.email.split('@')[0], email: data.email, password: data.password, full_name: data.full_name, phone: data.phone || null, is_admin: false };
            users.push(user); writeUsers(users);
            return { ok: true, json: { success: true, message: 'User registered successfully' } };
          }
          if (action === 'login'){
            const users = readUsers();
            const user = users.find(u => u.email === data.email && u.password === data.password);
            if (user){ const copy = Object.assign({}, user); delete copy.password; setSession(copy); return { ok: true, json: { success: true, user: copy } }; }
            return { ok: false, json: { error: 'Invalid credentials' } };
          }
          return { ok: false, json: { error: 'Unknown action' } };
        }
      };

      try {
        var b = document.createElement('div');
        b.id = 'dev-fallback-banner';
        b.style = 'position:fixed;bottom:12px;right:12px;background:#fff7cc;color:#333;padding:8px 12px;border:1px solid #ffd24d;border-radius:6px;z-index:99999;font-size:13px;box-shadow:0 2px 6px rgba(0,0,0,0.08)';
        b.textContent = 'Dev fallback active: API calls handled locally';
        document.addEventListener('DOMContentLoaded', function(){ document.body.appendChild(b); setTimeout(()=>{ try{ b.style.display='none' }catch(e){} },5000); });
      } catch (e) { /* ignore banner errors */ }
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

  <script src="../assets/js/dev-users.js" onload="console.log('dev-users loaded')"></script>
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
      // Use dev fallback helper if available
      if (window.__DEV_USERS__ && typeof window.__DEV_USERS__.postToUsers === 'function') {
        const result = await window.__DEV_USERS__.postToUsers(data);
        if (result.ok) {
          msg.style.color = 'green';
          msg.textContent = (result.json && (result.json.message || result.json.success)) || 'Registered. Redirecting to login...';
          setTimeout(() => location.href='/pages/login.php', 1200);
        } else {
          msg.style.color = 'red';
          msg.textContent = (result.json && (result.json.error || result.json.message)) || result.text || 'Registration failed';
        }
      } else {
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
      }
    } catch (err) {
      msg.style.color = 'red';
      msg.textContent = 'Network or server error: ' + (err.message || err);
    }
  });
  </script>
</body>
</html>