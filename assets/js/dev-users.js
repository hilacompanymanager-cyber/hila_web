// Dev-only mock for /api/users calls when server is unavailable
// Exports: postToUsers(data) -> { ok: boolean, json: object|null, text: string|null }

window.__DEV_USERS__ = (function(){
  function readUsers(){
    try{ return JSON.parse(localStorage.getItem('dev_users')||'[]'); }catch(e){return []}
  }
  function writeUsers(u){ localStorage.setItem('dev_users', JSON.stringify(u)); }
  function getSession(){ try{ return JSON.parse(localStorage.getItem('dev_session')||'null'); }catch(e){return null} }
  function setSession(s){ localStorage.setItem('dev_session', JSON.stringify(s)); }

  async function mockHandler(data){
    const action = data.action || 'register';
    const users = readUsers();

    if (action === 'register'){
      if (!data.email || !data.password || !data.full_name) {
        return { ok: false, json: { error: 'Email, password and full name are required' }, text: null };
      }
      if (users.find(u => u.email === data.email)){
        return { ok: false, json: { error: 'User already exists' }, text: null };
      }
      const user = {
        id: Date.now(),
        username: data.email.split('@')[0],
        email: data.email,
        password: data.password,
        full_name: data.full_name,
        phone: data.phone || null,
        is_admin: false
      };
      users.push(user); writeUsers(users);
      return { ok: true, json: { success: true, message: 'User registered successfully' }, text: null };
    }

    if (action === 'login'){
      const user = users.find(u => u.email === data.email && u.password === data.password);
      if (user){
        const copy = Object.assign({}, user); delete copy.password;
        setSession(copy);
        return { ok: true, json: { success: true, user: copy }, text: null };
      }
      return { ok: false, json: { error: 'Invalid credentials' }, text: null };
    }

    if (action === 'logout'){
      localStorage.removeItem('dev_session');
      return { ok: true, json: { success: true }, text: null };
    }

    return { ok: false, json: { error: 'Unknown action' }, text: null };
  }

  async function postToUsers(data){
    // Try real server first
    try{
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const text = await res.text();
      let json = null; try { json = JSON.parse(text); } catch (e) { json = null; }
      return { ok: res.ok, json, text: json?null:text };
    } catch (err) {
      // Fallback to mock
      return await mockHandler(data);
    }
  }

  return { postToUsers, mockHandler };
})();
