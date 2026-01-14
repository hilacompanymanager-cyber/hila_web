<?php
session_start();
$user = $_SESSION['user'] ?? null;
if (!$user || empty($user['is_admin'])) {
    // show a message and link to admin login (use main login)
    header('Location: /pages/login.php');
    exit;
}
?>
<!doctype html>
<html>
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Admin - Orders</title>
  <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
  <div class="container" style="max-width:1000px;margin:40px auto;">
    <h1>Admin - Orders</h1>
    <div id="orders">Loading...</div>
  </div>
<script>
async function load(){
  const res = await fetch('/api/orders?admin=1');
  const orders = await res.json();
  const container = document.getElementById('orders');
  if (!res.ok) { container.textContent = orders.error || 'Failed to load orders'; return; }
  container.innerHTML = orders.map(o => `
    <div style="border:1px solid #ddd;padding:12px;margin-bottom:8px;">
      <div><strong>Order #${o.id}</strong> — ${o.status} — ${o.total_amount} ${o.currency}</div>
      <div style="margin-top:8px;">
        <select data-id="${o.id}" class="statusSel">
          <option value="pending" ${o.status=='pending'?'selected':''}>pending</option>
          <option value="paid" ${o.status=='paid'?'selected':''}>paid</option>
          <option value="cancelled" ${o.status=='cancelled'?'selected':''}>cancelled</option>
          <option value="completed" ${o.status=='completed'?'selected':''}>completed</option>
        </select>
        <button class="updateBtn" data-id="${o.id}">Update</button>
        <a href="/pages/order.php?id=${o.id}" style="margin-left:8px;">View</a>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('.updateBtn').forEach(btn=>btn.addEventListener('click', async e=>{
    const id = btn.getAttribute('data-id');
    const sel = document.querySelector('.statusSel[data-id="'+id+'"]');
    const status = sel.value;
    const res = await fetch('/api/orders/'+id, { method: 'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ status }) });
    if (res.ok) alert('Updated'); else alert('Failed');
    load();
  }));
}
load();
</script>
</body>
</html>