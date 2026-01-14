<?php
// Usage: php create_admin.php email password "Full Name"
require_once __DIR__ . '/../api/database.php';

if ($argc < 4) {
    echo "Usage: php create_admin.php email password \"Full Name\"\n";
    exit(1);
}

$email = $argv[1];
$password = $argv[2];
$fullName = $argv[3];

try {
    // Check if exists
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        echo "User with that email already exists.\n";
        exit(1);
    }

    $passwordHash = password_hash($password, PASSWORD_DEFAULT);
    $username = explode('@', $email)[0];

    $stmt = $pdo->prepare("INSERT INTO users (username, email, password_hash, full_name, is_admin) VALUES (?, ?, ?, ?, true)");
    $stmt->execute([$username, $email, $passwordHash, $fullName]);

    echo "Admin user created successfully.\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage() . "\n";
    exit(1);
}
