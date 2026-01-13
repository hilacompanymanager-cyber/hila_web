<?php
// Simple router for local dev: serve static files or forward /api/* to api/database.php
$uri = urldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
$path = __DIR__ . $uri;

// Serve existing files directly
if ($uri !== '/' && file_exists($path)) {
    return false; // let the built-in server serve the file
}

// Forward API requests to api/database.php
if (strpos($uri, '/api/') === 0) {
    // Adjust PHP's superglobals to emulate direct call to api/database.php
    $_SERVER['SCRIPT_NAME'] = '/api/database.php';
    require __DIR__ . '/api/database.php';
    return;
}

// Default: serve index.html
require __DIR__ . '/index.html';
