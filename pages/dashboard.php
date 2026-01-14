<?php
session_start();
if (!isset($_SESSION['user'])) {
    header('Location: /pages/login.php');
    exit;
}
$user = $_SESSION['user'];
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dashboard - Hila</title>
  <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
  <div class="container" style="max-width:1000px;margin:40px auto;">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <h1>Welcome, <?php echo htmlspecialchars($user['full_name']); ?></h1>
      <div>
        <a href="/" class="btn">Home</a>
        <button id="logoutBtn" class="btn btn-outline">Logout</button>
      </div>
    </div>

    <section style="margin-top:20px;">
      <h2>Select Services</h2>
      <div id="servicesList">Loading services...</div>
      <div style="margin-top:12px;">
        <button id="createOrderBtn" class="btn btn-primary">Create Request & Pay</button>
      </div>
      <div id="orderMsg" style="margin-top:10px;color:green"></div>
    </section>

    <section style="margin-top:30px;">
      <h2>Your Requests</h2>
      <div id="ordersList">Loading...</div>
    </section>
  </div>

<script>
async function fetchServices(){
  const res = await fetch('/api/services');
  const services = await res.json();
  const container = document.getElementById('servicesList');
  container.innerHTML = '';
  services.forEach(s => {
    const el = document.createElement('div');
    el.className = 'serviceRow';
    el.innerHTML = `
      <label style="display:flex;align-items:center;gap:12px;">
        <input type="checkbox" data-id="${s.id}" class="serviceCb"> <strong>${s.name_en}</strong>
        <span style="color:#666;margin-left:8px;">${s.price_range || ''}</span>
        <input type="number" min="0" step="0.01" placeholder="Price" class="servicePrice" data-id="${s.id}" style="width:110px;margin-left:8px;">
        <input type="number" min="1" value="1" class="serviceQty" data-id="${s.id}" style="width:80px;margin-left:8px;">
      </label>
    `;
    container.appendChild(el);
  });
}

async function fetchOrders(){
  const res = await fetch('/api/orders?user_id=<?php echo $user['id']; ?>');
  const orders = await res.json();
  const container = document.getElementById('ordersList');
  if (!Array.isArray(orders)) { container.innerHTML = 'No orders'; return; }
  container.innerHTML = orders.map(o => `
    <div class="orderCard" style="border:1px solid #eee;padding:12px;margin-bottom:8px;">
      <div><strong>Order #${o.id}</strong> — ${o.status} — ${o.total_amount} ${o.currency} — ${o.created_at}</div>
      <div><a href="/pages/order.php?id=${o.id}">View details</a></div>
    </div>
  `).join('');
}

async function createOrder(){
  const selected = Array.from(document.querySelectorAll('.serviceCb:checked')).map(cb=>cb.getAttribute('data-id'));
  if (selected.length === 0) { document.getElementById('orderMsg').style.color='red'; document.getElementById('orderMsg').textContent='Please select at least one service.'; return; }

  const items = selected.map(id => {
    const priceEl = document.querySelector('.servicePrice[data-id="'+id+'"]');
    const qtyEl = document.querySelector('.serviceQty[data-id="'+id+'"]');
    return { service_id: parseInt(id), price: parseFloat(priceEl.value || 0), quantity: parseInt(qtyEl.value || 1) };
  });

  const res = await fetch('/api/orders', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ items })
  });
  const json = await res.json();
  const msg = document.getElementById('orderMsg');
  if (res.ok && json.success) {
    msg.style.color='green';
    msg.textContent = 'Order created. Redirecting to payment...';
    setTimeout(()=> location.href = json.payment_url, 800);
  } else {
    msg.style.color='red';
    msg.textContent = json.error || 'Failed to create order';
  }
}

document.getElementById('createOrderBtn').addEventListener('click', createOrder);

fetchServices();
fetchOrders();

// Logout
document.getElementById('logoutBtn').addEventListener('click', async ()=>{
  const res = await fetch('/api/users', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ action: 'logout' }) });
  if (res.ok) location.href = '/';
});
</script>
</body>
</html>