<?php
/* ========================================
   FORM HANDLER - BLUEDROP SOLAR
   ======================================== */

// Set headers for JSON response
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

// Initialize response array
$response = [
    'success' => false,
    'message' => ''
];

// Check if request is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $response['message'] = 'Invalid request method.';
    echo json_encode($response);
    exit;
}

// Honeypot check - if filled, it's a bot
if (!empty($_POST['website'])) {
    $response['message'] = 'Spam detected.';
    echo json_encode($response);
    exit;
}

// Sanitize and validate inputs
$name = isset($_POST['name']) ? trim(strip_tags($_POST['name'])) : '';
$email = isset($_POST['email']) ? trim(filter_var($_POST['email'], FILTER_SANITIZE_EMAIL)) : '';
$phone = isset($_POST['phone']) ? trim(strip_tags($_POST['phone'])) : '';
$service = isset($_POST['service']) ? trim(strip_tags($_POST['service'])) : '';
$message = isset($_POST['message']) ? trim(strip_tags($_POST['message'])) : '';

// Validation
$errors = [];

if (empty($name) || strlen($name) < 2) {
    $errors[] = 'Please provide a valid name.';
}

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please provide a valid email address.';
}

if (empty($phone) || strlen($phone) < 10) {
    $errors[] = 'Please provide a valid phone number.';
}

if (empty($service)) {
    $errors[] = 'Please select a service type.';
}

if (empty($message) || strlen($message) < 10) {
    $errors[] = 'Please provide a detailed message (minimum 10 characters).';
}

// If there are validation errors, return them
if (!empty($errors)) {
    $response['message'] = implode(' ', $errors);
    echo json_encode($response);
    exit;
}

// Prepare email
$to = 'sales@bluedropsolar.com'; // Change to your email
$subject = 'New Web Quote Request from ' . $name;

// Email body
$email_body = "
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f5f9fc; }
        .header { background: linear-gradient(135deg, #1E9FD8 0%, #4CBB3C 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; }
        .field { margin-bottom: 20px; padding-bottom: 20px; border-bottom: 1px solid #eee; }
        .label { font-weight: bold; color: #1E9FD8; margin-bottom: 5px; }
        .value { color: #4A4A4A; }
        .footer { text-align: center; margin-top: 30px; padding-top: 20px; border-top: 2px solid #1E9FD8; color: #7A8A99; font-size: 14px; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h1 style='margin: 0;'>New Web Quote Request</h1>
            <p style='margin: 10px 0 0;'>Bluedrop Solar & Irrigation</p>
        </div>
        <div class='content'>
            <div class='field'>
                <div class='label'>Name:</div>
                <div class='value'>{$name}</div>
            </div>
            <div class='field'>
                <div class='label'>Email:</div>
                <div class='value'>{$email}</div>
            </div>
            <div class='field'>
                <div class='label'>Phone:</div>
                <div class='value'>{$phone}</div>
            </div>
            <div class='field'>
                <div class='label'>Service Type:</div>
                <div class='value'>{$service}</div>
            </div>
            <div class='field'>
                <div class='label'>Message:</div>
                <div class='value'>{$message}</div>
            </div>
            <div class='footer'>
                <p>This email was sent from the Bluedrop Solar & Irrigation website contact form.</p>
                <p>Website: <a href='https://bluedropsolar.com'>bluedropsolar.com</a></p>
            </div>
        </div>
    </div>
</body>
</html>
";

// Email headers
$headers = [
    'MIME-Version: 1.0',
    'Content-type: text/html; charset=utf-8',
    'From: Bluedrop Website <noreply@bluedropsolar.com>',
    'Reply-To: ' . $email,
    'X-Mailer: PHP/' . phpversion()
];

// Send email
$mail_sent = mail($to, $subject, $email_body, implode("\r\n", $headers));

if ($mail_sent) {
    $response['success'] = true;
    $response['message'] = 'Thank you for contacting us! We will get back to you within 24 hours.';
    
    // Optional: Save to database or log file
    // $log_entry = date('Y-m-d H:i:s') . " - New quote request from {$name} ({$email})\n";
    // file_put_contents('form_submissions.log', $log_entry, FILE_APPEND);
    
} else {
    $response['message'] = 'Sorry, there was an error sending your message. Please try again or contact us directly via phone or WhatsApp.';
}

echo json_encode($response);
exit;
?>
