<?php
session_start();
if (!isset($_SESSION['user'])) { header('Location: /pages/login.php'); exit; }
$orderId = intval($_GET['id'] ?? 0);
if (!$orderId) { echo 'Invalid order id'; exit; }
?>
<!doctype html>
<html>
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Order #<?php echo $orderId; ?></title>
  <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
  <div class="container" style="max-width:800px;margin:40px auto;">
    <h1>Order #<?php echo $orderId; ?></h1>
    <div id="orderDetails">Loading...</div>
    <a href="/pages/dashboard.php" class="btn">Back to dashboard</a>
  </div>
<script>
(async function(){
  const res = await fetch('/api/orders/<?php echo $orderId; ?>');
  const json = await res.json();
  const el = document.getElementById('orderDetails');
  if (!res.ok) { el.textContent = json.error || 'Failed to load order'; return; }
  let html = `<p>Status: <strong>${json.status}</strong></p><p>Total: ${json.total_amount} ${json.currency}</p>`;
  html += '<h3>Items</h3><ul>' + (json.items||[]).map(i => `<li>${i.name_en || i.service_id} — ${i.quantity} x ${i.price}</li>`).join('') + '</ul>';
  el.innerHTML = html;
})();
</script>
</body>
</html>