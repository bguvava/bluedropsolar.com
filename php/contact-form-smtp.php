<?php
/**
 * Bluedrop Solar & Irrigation — Contact Form Handler (SMTP Version)
 * 
 * This version uses PHPMailer with SMTP authentication for CyberPanel
 * Use this if the basic mail() function in contact-form.php doesn't work
 * 
 * SETUP INSTRUCTIONS:
 * 1. Install PHPMailer: composer require phpmailer/phpmailer
 * 2. In CyberPanel, go to Email > Create Email and create: noreply@bluedropsolar.com
 * 3. Update the SMTP credentials below with your actual password
 * 4. Rename this file to contact-form.php to use it
 */

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Load Composer's autoloader (adjust path if needed)
require __DIR__ . '/../vendor/autoload.php';

header('Content-Type: application/json');
header('X-Content-Type-Options: nosniff');

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// Honeypot check
if (!empty($_POST['website_url'])) {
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

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

// SMTP Configuration for CyberPanel
// CyberPanel SMTP settings (default):
// - Host: mail.yourdomain.com (or localhost if on same server)
// - Port: 587 (TLS) or 465 (SSL)
// - Username: your full email (e.g., noreply@bluedropsolar.com)
// - Password: the password you set in CyberPanel

$mail = new PHPMailer(true);

try {
    //Server settings
    $mail->isSMTP();
    $mail->Host       = 'mail.bluedropsolar.com'; // or 'localhost' if on same server
    $mail->SMTPAuth   = true;
    $mail->Username   = 'noreply@bluedropsolar.com'; // Email you created in CyberPanel
    $mail->Password   = 'YOUR_EMAIL_PASSWORD_HERE';   // REPLACE with actual password
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS; // or PHPMailer::ENCRYPTION_SMTPS for port 465
    $mail->Port       = 587; // or 465 for SSL
    $mail->CharSet    = 'UTF-8';

    //Recipients
    $mail->setFrom('noreply@bluedropsolar.com', 'Bluedrop Website');
    $mail->addAddress('sales@bluedropsolar.com', 'Bluedrop Sales');
    $mail->addReplyTo($email, $name); // Customer's email for replies

    //Content
    $mail->isHTML(true);
    $mail->Subject = "New Enquiry: {$subject} — from {$name}";
    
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
    
    $mail->Body = $emailBody;
    $mail->AltBody = strip_tags($message); // Plain text version

    $mail->send();
    echo json_encode(['success' => true, 'message' => 'Thank you! Your message has been sent. We will be in touch shortly.']);

} catch (Exception $e) {
    error_log("Contact form PHPMailer error: {$mail->ErrorInfo}");
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Mail server error. Please try again or contact us directly at sales@bluedropsolar.com.']);
}
