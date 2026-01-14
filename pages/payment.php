<?php
session_start();
$orderId = intval($_GET['order_id'] ?? 0);
if (!$orderId) { echo 'Invalid order id'; exit; }
?>
<!doctype html>
<html>
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Payment - Order #<?php echo $orderId; ?></title>
  <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
  <div class="container" style="max-width:600px;margin:40px auto;">
    <h1>Payment</h1>
    <div id="info">Loading order...</div>
    <button id="payBtn" class="btn btn-primary" style="margin-top:12px;">Pay Now (simulate)</button>
  </div>
<script>
(async function(){
  const res = await fetch('/api/orders/<?php echo $orderId; ?>');
  const json = await res.json();
  const info = document.getElementById('info');
  if (!res.ok) { info.textContent = json.error || 'Failed to fetch order'; return; }
  info.innerHTML = `<p>Order #${json.id} — ${json.status}</p><p>Total: ${json.total_amount} ${json.currency}</p>`;

  document.getElementById('payBtn').addEventListener('click', async ()=>{
    // Create payment (mock)
    const payRes = await fetch('/api/payments', {
      method: 'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ user_id: json.user_id, amount: json.total_amount, payment_method: 'mock' })
    });
    const payJson = await payRes.json();
    if (!payRes.ok) { alert(payJson.error || 'Payment failed'); return; }

    // Update order status
    const upd = await fetch('/api/orders/<?php echo $orderId; ?>', { method: 'PUT', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ status: 'paid' }) });
    if (!upd.ok) { alert('Payment recorded but failed to update order status'); }

    alert('Payment successful. Redirecting to dashboard.');
    location.href = '/pages/dashboard.php';
  });
})();
</script>
</body>
</html>