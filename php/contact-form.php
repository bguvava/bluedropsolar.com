<?php
/**
 * Bluedrop Solar & Irrigation — Contact Form Handler
 * Validates input, sends email via PHPMailer or mail(), returns JSON
 * 
 * IMPORTANT: For CyberPanel hosting, you MUST:
 * 1. Use an email address from YOUR domain (sales@bluedropsolar.com) 
 * 2. Ensure SPF/DKIM records are configured in CyberPanel DNS
 * 3. Verify the email account exists in CyberPanel > Email
 */

header('Content-Type: application/json');
header('X-Content-Type-Options: nosniff');

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// Rate limiting - prevent spam from same IP
$clientIP = $_SERVER['REMOTE_ADDR'];
$cacheFile = sys_get_temp_dir() . '/contact_form_' . md5($clientIP) . '.tmp';
$cooldownPeriod = 300; // 5 minutes

if (file_exists($cacheFile)) {
    $lastSubmitTime = (int)file_get_contents($cacheFile);
    if (time() - $lastSubmitTime < $cooldownPeriod) {
        http_response_code(429);
        echo json_encode(['success' => false, 'message' => 'Please wait a few minutes before submitting again.']);
        exit;
    }
}

// Honeypot checks (spam traps)
if (!empty($_POST['website_url']) || !empty($_POST['phone_confirm']) || !empty($_POST['website'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Spam detected.']);
    exit;
}

// Sanitise & validate
$name    = trim(strip_tags($_POST['name']    ?? ''));
$email   = trim(strip_tags($_POST['email']   ?? ''));
$phone   = trim(strip_tags($_POST['phone']   ?? ''));
$subject = trim(strip_tags($_POST['subject'] ?? ''));
$message = trim(strip_tags($_POST['message'] ?? ''));

$errors = [];
if (empty($name))                        $errors[] = 'Name is required.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Valid email is required.';
if (empty($subject))                     $errors[] = 'Please select a service.';
if (empty($message))                     $errors[] = 'Message is required.';
if (strlen($message) < 10)              $errors[] = 'Message is too short.';

// Spam pattern detection — block obvious spam, allow legitimate messages
$spamPatterns = [
    // Pure spam keywords unlikely to appear in genuine solar/water enquiries
    '/\bviagra\b|\bcialis\b|\bcasino\b|\blottery\b|\bbitcoin\b|\bcrypto\b/i',
    
    // SEO spam
    '/\bseo\s+(ranking|audit|report)\b|\bgoogle\s*search\s*index\b|\bwebsite\s+traffic\b|\bbacklink\b/i',
    '/searchregister\.org/i',
    
    // Financial/money spam
    '/\bwealth\b|\bfinancial\s+freedom\b|\bget\s+rich\b|\bbonus\b|\bcash\s+prize\b|\bearn\s+money\b/i',
    
    // Urgency/scarcity tactics
    '/\burgent\b.*\b(act|reply|respond)\b|\bhurry\b|\bexpires\b|\bdeadline\b|\bimmediate\b/i',
    
    // Too-good-to-be-true spam
    '/\bmiracle\b|\bunbelievable\b|\bfree\s+(prize|money|cash)\b|\bwinner\b|\brevolutionary\s+system\b/i',
    
    // Phishing/security spam
    '/\bverify\s+your\b|\bsecurity\s+alert\b|\bactivate\s+(account|now)\b|\bconfirm\s+password\b/i',
    
    // Mass marketing spam
    '/\bunsolicited\b|\bbulk\s+email\b|\bcongratulations.*selected\b/i',
    
    // Web development spam (offering services)
    '/\bmobile\s+apps?\s+development\b|\bwebsite\s+development\s+services?\b|\bweb\s+design\s+agency\b/i',
    
    // Messages that are ONLY a URL with no real content
    '/^\s*(https?:\/\/|www\.)[^\s]+\s*$/i',
];
foreach ($spamPatterns as $pattern) {
    if (preg_match($pattern, $message)) {
        $errors[] = 'Message contains suspicious content.';
        break;
    }
}

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

// Email configuration - CRITICAL: Use your actual domain email
$to       = 'sales@bluedropsolar.com';
// MUST use the same domain as your hosting for better deliverability
$fromEmail = 'noreply@bluedropsolar.com'; 
$fromName  = 'Bluedrop Website';
$replyTo   = $email; // Customer's email for replies

$emailSubject = "New Enquiry: {$subject} — from {$name}";

$emailBody = "
<!DOCTYPE html><html><body style='font-family:Arial,sans-serif;max-width:600px;margin:0 auto;'>
<div style='background:#0A0A0A;padding:24px;border-radius:8px 8px 0 0;'>
  <h1 style='color:#1A73E8;font-size:22px;margin:0;'>BLUE<span style='color:#4CAF50'>DROP</span></h1>
  <p style='color:#9E9E9E;font-size:12px;margin:4px 0 0;'>Solar &amp; Irrigation — New Website Enquiry</p>
</div>
<div style='background:#f8fafb;padding:24px;border:1px solid #E8F0FE;'>
  <table style='width:100%;border-collapse:collapse;font-size:14px;'>
    <tr><td style='padding:8px 0;color:#9E9E9E;width:120px;'>Name</td><td style='padding:8px 0;font-weight:600;'>" . htmlspecialchars($name) . "</td></tr>
    <tr><td style='padding:8px 0;color:#9E9E9E;'>Email</td><td style='padding:8px 0;'><a href='mailto:" . htmlspecialchars($email) . "'>" . htmlspecialchars($email) . "</a></td></tr>
    <tr><td style='padding:8px 0;color:#9E9E9E;'>Phone</td><td style='padding:8px 0;'>" . (empty($phone) ? '—' : htmlspecialchars($phone)) . "</td></tr>
    <tr><td style='padding:8px 0;color:#9E9E9E;'>Service</td><td style='padding:8px 0;font-weight:600;color:#1A73E8;'>" . htmlspecialchars($subject) . "</td></tr>
  </table>
  <hr style='border:none;border-top:1px solid #E8F0FE;margin:16px 0;'>
  <p style='color:#9E9E9E;font-size:12px;margin-bottom:8px;'>MESSAGE</p>
  <p style='line-height:1.7;color:#333;'>" . nl2br(htmlspecialchars($message)) . "</p>
</div>
<div style='background:#0A0A0A;padding:16px 24px;border-radius:0 0 8px 8px;'>
  <p style='color:#9E9E9E;font-size:11px;margin:0;'>This enquiry was submitted via www.bluedropsolutions.co.zw | " . date('Y-m-d H:i:s T') . "</p>
</div>
</body></html>";

// CRITICAL: Headers must be properly formatted for CyberPanel
$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
// Use your domain's email address here - DO NOT use external domains like Gmail
$headers .= "From: {$fromName} <{$fromEmail}>\r\n";
$headers .= "Reply-To: {$name} <{$replyTo}>\r\n";
$headers .= "Return-Path: {$fromEmail}\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
$headers .= "X-Priority: 1\r\n"; // High priority for enquiries

// Additional parameters for better deliverability
$params = "-f{$fromEmail}"; // Set envelope sender

$sent = @mail($to, $emailSubject, $emailBody, $headers, $params);

if ($sent) {
    // Record submission time for rate limiting
    file_put_contents($cacheFile, time());
    echo json_encode(['success' => true, 'message' => 'Thank you! Your message has been sent. We will be in touch shortly.']);
} else {
    // Log error for debugging
    error_log("Contact form mail() failed. To: {$to}, From: {$fromEmail}");
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Mail server error. Please try again or contact us directly at sales@bluedropsolar.com.']);
}

