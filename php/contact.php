<?php
/**
 * QuickMart - Contact Form Handler (PHP Backend)
 * File: php/contact.php
 * 
 * This is the server-side PHP script that handles the contact form submission.
 * It validates input, saves to a log file, and sends an email notification.
 */

// Set response header to JSON
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// ===== SANITIZE INPUTS =====
function sanitize($input) {
    return htmlspecialchars(strip_tags(trim($input)));
}

$name    = sanitize($_POST['name']    ?? '');
$email   = sanitize($_POST['email']   ?? '');
$phone   = sanitize($_POST['phone']   ?? '');
$subject = sanitize($_POST['subject'] ?? '');
$message = sanitize($_POST['message'] ?? '');

// ===== SERVER-SIDE VALIDATION =====
$errors = [];

if (strlen($name) < 2) {
    $errors[] = 'Name must be at least 2 characters.';
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Invalid email address.';
}

if (empty($subject)) {
    $errors[] = 'Subject is required.';
}

if (strlen($message) < 10) {
    $errors[] = 'Message must be at least 10 characters.';
}

if (!empty($errors)) {
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

// ===== SAVE TO LOG FILE =====
$log_file = __DIR__ . '/../logs/messages.txt';

// Create logs directory if it doesn't exist
if (!is_dir(dirname($log_file))) {
    mkdir(dirname($log_file), 0755, true);
}

$timestamp = date('Y-m-d H:i:s');
$log_entry = "=== Message Received: $timestamp ===\n";
$log_entry .= "Name:    $name\n";
$log_entry .= "Email:   $email\n";
$log_entry .= "Phone:   $phone\n";
$log_entry .= "Subject: $subject\n";
$log_entry .= "Message: $message\n";
$log_entry .= str_repeat('-', 40) . "\n\n";

file_put_contents($log_file, $log_entry, FILE_APPEND);

// ===== SEND EMAIL (server must have mail configured) =====
$to      = 'hello@quickmart.in';
$subject_line = "QuickMart Contact: $subject from $name";
$body    = "You have a new message from the QuickMart contact form.\n\n";
$body   .= "Name: $name\n";
$body   .= "Email: $email\n";
$body   .= "Phone: $phone\n";
$body   .= "Subject: $subject\n\n";
$body   .= "Message:\n$message\n\n";
$body   .= "Received at: $timestamp\n";

$headers  = "From: noreply@quickmart.in\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// mail($to, $subject_line, $body, $headers);
// Note: Uncomment above line on a server with mail() configured.

// ===== RETURN SUCCESS RESPONSE =====
echo json_encode([
    'success' => true,
    'message' => 'Thank you, ' . $name . '! Your message has been received. We will reply within 24 hours.'
]);
?>
