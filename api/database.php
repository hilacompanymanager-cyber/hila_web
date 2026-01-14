<?php
// Database connection and API endpoints for Hila Website

// Database configuration
$host = 'localhost';
$dbname = 'hila_website';
$username = $_ENV['PGUSER'] ?? 'postgres';
$password = $_ENV['PGPASSWORD'] ?? '';

try {
    $pdo = new PDO("pgsql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}

// CORS headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json');

// Start PHP session for simple auth
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Get request method and endpoint
$method = $_SERVER['REQUEST_METHOD'];
$request = $_SERVER['REQUEST_URI'];
$path = parse_url($request, PHP_URL_PATH);
$segments = explode('/', trim($path, '/'));

// Remove 'api' from segments if present
if ($segments[0] === 'api') {
    array_shift($segments);
}

$endpoint = $segments[0] ?? '';
$id = $segments[1] ?? null;

// Route requests
switch ($endpoint) {
    case 'services':
        handleServices($method, $id);
        break;
    case 'projects':
        handleProjects($method, $id);
        break;
    case 'contact':
        handleContact($method);
        break;
    case 'users':
        handleUsers($method, $id);
        break;
    case 'chat':
        handleChat($method);
        break;
    case 'orders':
        handleOrders($method, $id);
        break;
    case 'payments':
        handlePayments($method, $id);
        break;
    default:
        http_response_code(404);
        echo json_encode(['error' => 'Endpoint not found']);
        break;
}

// Services endpoints
function handleServices($method, $id) {
    global $pdo;
    
    switch ($method) {
        case 'GET':
            if ($id) {
                $stmt = $pdo->prepare("SELECT * FROM services WHERE id = ? AND active = true");
                $stmt->execute([$id]);
                $service = $stmt->fetch(PDO::FETCH_ASSOC);
                
                if ($service) {
                    echo json_encode($service);
                } else {
                    http_response_code(404);
                    echo json_encode(['error' => 'Service not found']);
                }
            } else {
                $stmt = $pdo->query("SELECT * FROM services WHERE active = true ORDER BY id");
                $services = $stmt->fetchAll(PDO::FETCH_ASSOC);
                echo json_encode($services);
            }
            break;
            
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
            break;
    }
}

// Projects endpoints
function handleProjects($method, $id) {
    global $pdo;
    
    switch ($method) {
        case 'GET':
            if ($id) {
                $stmt = $pdo->prepare("SELECT * FROM projects WHERE id = ?");
                $stmt->execute([$id]);
                $project = $stmt->fetch(PDO::FETCH_ASSOC);
                
                if ($project) {
                    echo json_encode($project);
                } else {
                    http_response_code(404);
                    echo json_encode(['error' => 'Project not found']);
                }
            } else {
                $category = $_GET['category'] ?? null;
                $featured = $_GET['featured'] ?? null;
                $limit = $_GET['limit'] ?? 20;
                $offset = $_GET['offset'] ?? 0;
                
                $sql = "SELECT * FROM projects WHERE 1=1";
                $params = [];
                
                if ($category) {
                    $sql .= " AND category = ?";
                    $params[] = $category;
                }
                
                if ($featured) {
                    $sql .= " AND featured = true";
                }
                
                $sql .= " ORDER BY created_at DESC LIMIT ? OFFSET ?";
                $params[] = $limit;
                $params[] = $offset;
                
                $stmt = $pdo->prepare($sql);
                $stmt->execute($params);
                $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);
                
                echo json_encode($projects);
            }
            break;
            
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
            break;
    }
}

// Contact endpoints
function handleContact($method) {
    global $pdo;
    
    switch ($method) {
        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);
            
            // Validate required fields
            if (!$data['name'] || !$data['email'] || !$data['message']) {
                http_response_code(400);
                echo json_encode(['error' => 'Name, email, and message are required']);
                return;
            }
            
            // Validate email
            if (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
                http_response_code(400);
                echo json_encode(['error' => 'Invalid email address']);
                return;
            }
            
            $stmt = $pdo->prepare("
                INSERT INTO contact_messages (name, email, phone, subject, message, service_type) 
                VALUES (?, ?, ?, ?, ?, ?)
            ");
            
            $result = $stmt->execute([
                $data['name'],
                $data['email'],
                $data['phone'] ?? null,
                $data['subject'] ?? null,
                $data['message'],
                $data['service_type'] ?? null
            ]);
            
            if ($result) {
                echo json_encode(['success' => true, 'message' => 'Message sent successfully']);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Failed to send message']);
            }
            break;
            
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
            break;
    }
}

// Users endpoints
function handleUsers($method, $id) {
    global $pdo;
    
    switch ($method) {
        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);
            $action = $data['action'] ?? 'register';
            
            if ($action === 'register') {
                // Validate required fields
                if (!$data['email'] || !$data['password'] || !$data['full_name']) {
                    http_response_code(400);
                    echo json_encode(['error' => 'Email, password, and full name are required']);
                    return;
                }
                
                // Check if user already exists
                $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
                $stmt->execute([$data['email']]);
                if ($stmt->fetch()) {
                    http_response_code(409);
                    echo json_encode(['error' => 'User already exists']);
                    return;
                }
                
                // Hash password
                $passwordHash = password_hash($data['password'], PASSWORD_DEFAULT);
                
                $stmt = $pdo->prepare("
                    INSERT INTO users (username, email, password_hash, full_name, phone) 
                    VALUES (?, ?, ?, ?, ?)
                ");
                
                $result = $stmt->execute([
                    explode('@', $data['email'])[0],
                    $data['email'],
                    $passwordHash,
                    $data['full_name'],
                    $data['phone'] ?? null
                ]);
                
                if ($result) {
                    echo json_encode(['success' => true, 'message' => 'User registered successfully']);
                } else {
                    http_response_code(500);
                    echo json_encode(['error' => 'Failed to register user']);
                }
                
            } elseif ($action === 'login') {
                $stmt = $pdo->prepare("SELECT id, username, email, password_hash, full_name, is_admin FROM users WHERE email = ?");
                $stmt->execute([$data['email']]);
                $user = $stmt->fetch(PDO::FETCH_ASSOC);
                
                if ($user && password_verify($data['password'], $user['password_hash'])) {
                    unset($user['password_hash']);
                    // Set session
                    $_SESSION['user'] = $user;
                    echo json_encode(['success' => true, 'user' => $user]);
                } else {
                    http_response_code(401);
                    echo json_encode(['error' => 'Invalid credentials']);
                }
} elseif ($action === 'google') {
                // Sign in / register via Google ID token
                $id_token = $data['id_token'] ?? null;
                if (!$id_token) {
                    http_response_code(400);
                    echo json_encode(['error' => 'Missing id_token']);
                    return;
                }

                // helper to fetch URL (supports allow_url_fopen off)
                $fetch = function($url){
                    $opts = stream_context_create(['http'=>['timeout'=>5]]);
                    $res = @file_get_contents($url, false, $opts);
                    if ($res !== false) return $res;
                    // fallback to curl
                    if (function_exists('curl_init')){
                        $ch = curl_init($url);
                        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
                        curl_setopt($ch, CURLOPT_TIMEOUT, 6);
                        $out = curl_exec($ch);
                        curl_close($ch);
                        return $out;
                    }
                    return false;
                };

                $tokeninfo = $fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' . urlencode($id_token));
                if (!$tokeninfo) {
                    http_response_code(401);
                    echo json_encode(['error' => 'Unable to verify token']);
                    return;
                }

                $payload = json_decode($tokeninfo, true);
                if (!$payload || empty($payload['email'])) {
                    http_response_code(401);
                    echo json_encode(['error' => 'Invalid token payload']);
                    return;
                }

                // Validate audience if configured
                $googleClient = getenv('GOOGLE_CLIENT_ID') ?: null;
                if ($googleClient && isset($payload['aud']) && $payload['aud'] !== $googleClient) {
                    http_response_code(401);
                    echo json_encode(['error' => 'Invalid token audience']);
                    return;
                }

                $email = $payload['email'];
                $name = $payload['name'] ?? explode('@', $email)[0];
                $googleId = $payload['sub'] ?? null;

                try {
                    // ensure google_id column exists
                    $pdo->exec("ALTER TABLE users ADD COLUMN IF NOT EXISTS google_id VARCHAR(255)");
                } catch (Exception $e) { /* ignore if not supported */ }

                $stmt = $pdo->prepare("SELECT id, username, email, full_name, is_admin FROM users WHERE google_id = ? OR email = ? LIMIT 1");
                $stmt->execute([$googleId, $email]);
                $user = $stmt->fetch(PDO::FETCH_ASSOC);

                if ($user) {
                    // link google_id if missing
                    $stmt = $pdo->prepare("UPDATE users SET google_id = ? WHERE id = ? AND (google_id IS NULL OR google_id = '')");
                    $stmt->execute([$googleId, $user['id']]);
                } else {
                    // create user
                    $randpw = bin2hex(random_bytes(16));
                    $pwHash = password_hash($randpw, PASSWORD_DEFAULT);
                    $username = preg_replace('/[^a-z0-9_\-]/i', '', explode('@', $email)[0]);
                    $base = $username; $i = 1;
                    while (true) {
                        $st = $pdo->prepare("SELECT id FROM users WHERE username = ?");
                        $st->execute([$username]);
                        if (!$st->fetch()) break;
                        $username = $base . $i; $i++;
                    }

                    $stmt = $pdo->prepare("INSERT INTO users (username, email, password_hash, full_name, phone, google_id) VALUES (?, ?, ?, ?, ?, ?) RETURNING id, username, email, full_name, is_admin");
                    $stmt->execute([$username, $email, $pwHash, $name, null, $googleId]);
                    $user = $stmt->fetch(PDO::FETCH_ASSOC);
                }

                // set session and return
                $_SESSION['user'] = $user;
                echo json_encode(['success' => true, 'user' => $user, 'message' => 'Signed in with Google']);

            } elseif ($action === 'logout') {
                unset($_SESSION['user']);
                session_regenerate_id(true);
                echo json_encode(['success' => true]);
            }
            break;
            
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
            break;
    }
}

// Chat endpoints
function handleChat($method) {
    global $pdo;
    
    switch ($method) {
        case 'GET':
            $sessionId = $_GET['session_id'] ?? null;
            
            if (!$sessionId) {
                http_response_code(400);
                echo json_encode(['error' => 'Session ID is required']);
                return;
            }
            
            $stmt = $pdo->prepare("
                SELECT * FROM chat_messages 
                WHERE session_id = ? 
                ORDER BY created_at ASC
            ");
            $stmt->execute([$sessionId]);
            $messages = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            echo json_encode($messages);
            break;
            
        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);
            
            $stmt = $pdo->prepare("
                INSERT INTO chat_messages (session_id, user_name, user_email, message, is_admin) 
                VALUES (?, ?, ?, ?, ?)
            ");
            
            $result = $stmt->execute([
                $data['session_id'],
                $data['user_name'] ?? null,
                $data['user_email'] ?? null,
                $data['message'],
                $data['is_admin'] ?? false
            ]);
            
            if ($result) {
                echo json_encode(['success' => true]);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Failed to send message']);
            }
            break;
            
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
            break;
    }
}

// Orders endpoints
function handleOrders($method, $id) {
    global $pdo;

    switch ($method) {
        case 'POST':
            // Create a new order: expect user_id and items array [{service_id, quantity, price?}]
            $data = json_decode(file_get_contents('php://input'), true);

            // allow using session user if user_id not provided
            if (empty($data['user_id'])) {
                $data['user_id'] = $_SESSION['user']['id'] ?? null;
            }

            if (empty($data['user_id']) || empty($data['items']) || !is_array($data['items'])) {
                http_response_code(400);
                echo json_encode(['error' => 'user_id and items are required']);
                return;
            }

            try {
                $pdo->beginTransaction();

                $total = 0;
                $items = [];
                foreach ($data['items'] as $it) {
                    $serviceId = intval($it['service_id']);
                    $quantity = max(1, intval($it['quantity'] ?? 1));

                    $stmt = $pdo->prepare("SELECT id, name_en FROM services WHERE id = ? AND active = true");
                    $stmt->execute([$serviceId]);
                    $service = $stmt->fetch(PDO::FETCH_ASSOC);

                    if (!$service) {
                        $pdo->rollBack();
                        http_response_code(400);
                        echo json_encode(['error' => 'Invalid service id: ' . $serviceId]);
                        return;
                    }

                    $price = floatval($it['price'] ?? 0);
                    $total += $price * $quantity;

                    $items[] = [
                        'service_id' => $serviceId,
                        'quantity' => $quantity,
                        'price' => $price
                    ];
                }

                $stmt = $pdo->prepare("INSERT INTO orders (user_id, total_amount, currency, status, notes) VALUES (?, ?, ?, ?, ?) RETURNING id");
                $stmt->execute([
                    intval($data['user_id']),
                    $total,
                    $data['currency'] ?? 'USD',
                    'pending',
                    $data['notes'] ?? null
                ]);

                $orderId = $stmt->fetchColumn();

                $stmtItem = $pdo->prepare("INSERT INTO order_items (order_id, service_id, price, quantity) VALUES (?, ?, ?, ?)");
                foreach ($items as $it) {
                    $stmtItem->execute([$orderId, $it['service_id'], $it['price'], $it['quantity']]);
                }

                $pdo->commit();

                $paymentUrl = "/pages/payment.php?order_id=" . $orderId;

                echo json_encode(['success' => true, 'order_id' => $orderId, 'payment_url' => $paymentUrl]);
            } catch (Exception $e) {
                $pdo->rollBack();
                http_response_code(500);
                echo json_encode(['error' => 'Failed to create order', 'detail' => $e->getMessage()]);
            }
            break;

        case 'GET':
            if ($id) {
                $stmt = $pdo->prepare("SELECT * FROM orders WHERE id = ?");
                $stmt->execute([$id]);
                $order = $stmt->fetch(PDO::FETCH_ASSOC);
                if (!$order) {
                    http_response_code(404);
                    echo json_encode(['error' => 'Order not found']);
                    return;
                }

                $stmt = $pdo->prepare("SELECT oi.*, s.name_en FROM order_items oi LEFT JOIN services s ON s.id = oi.service_id WHERE oi.order_id = ?");
                $stmt->execute([$id]);
                $items = $stmt->fetchAll(PDO::FETCH_ASSOC);

                $order['items'] = $items;
                echo json_encode($order);
                return;
            }

            $userId = $_GET['user_id'] ?? null;
            $admin = $_GET['admin'] ?? null;

            if ($userId) {
                $stmt = $pdo->prepare("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC");
                $stmt->execute([$userId]);
                $orders = $stmt->fetchAll(PDO::FETCH_ASSOC);
                echo json_encode($orders);
                return;
            }

            if ($admin == '1') {
                $stmt = $pdo->query("SELECT * FROM orders ORDER BY created_at DESC");
                $orders = $stmt->fetchAll(PDO::FETCH_ASSOC);
                echo json_encode($orders);
                return;
            }

            http_response_code(400);
            echo json_encode(['error' => 'Provide user_id or admin=1']);
            break;

        case 'PUT':
            $data = json_decode(file_get_contents('php://input'), true);
            if (empty($id) || empty($data['status'])) {
                http_response_code(400);
                echo json_encode(['error' => 'order id and status are required']);
                return;
            }

            $stmt = $pdo->prepare("UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?");
            $res = $stmt->execute([$data['status'], $id]);

            if ($res) {
                echo json_encode(['success' => true]);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Failed to update order']);
            }
            break;

        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
            break;
    }
}

// Payments endpoints
function handlePayments($method, $id) {
    global $pdo;
    
    switch ($method) {
        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);
            
            $stmt = $pdo->prepare("
                INSERT INTO payments (user_id, amount, currency, payment_method, payment_status, transaction_id) 
                VALUES (?, ?, ?, ?, ?, ?)
            ");
            
            $result = $stmt->execute([
                $data['user_id'] ?? null,
                $data['amount'],
                $data['currency'] ?? 'USD',
                $data['payment_method'],
                'completed',
                'tx_' . uniqid()
            ]);
            
            if ($result) {
                echo json_encode(['success' => true, 'message' => 'Payment processed']);
            } else {
                http_response_code(500);
                echo json_encode(['error' => 'Payment failed']);
            }
            break;
            
        default:
            http_response_code(405);
            echo json_encode(['error' => 'Method not allowed']);
            break;
    }
}
?>
