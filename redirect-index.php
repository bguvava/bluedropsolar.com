<?php
/**
 * Simple PHP Redirect Script
 * 
 * USAGE: Replace the content of index.php on bluedropsolutions.co.zw with this code
 * This will redirect all traffic to the new website while preserving the URL path
 */

// Get the current path (e.g., /about.html or /services/solar.html)
$currentPath = $_SERVER['REQUEST_URI'];

// New domain
$newDomain = 'https://www.bluedropsolar.com';

// Build the new URL
$newUrl = $newDomain . $currentPath;

// Set proper headers for permanent redirect (301)
header("HTTP/1.1 301 Moved Permanently");
header("Location: " . $newUrl);

// Exit to prevent any further code execution
exit;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="0; url=<?php echo htmlspecialchars($newUrl); ?>">
    <link rel="canonical" href="<?php echo htmlspecialchars($newUrl); ?>">
    <title>Redirecting...</title>
</head>
<body>
    <p>Redirecting to <a href="<?php echo htmlspecialchars($newUrl); ?>"><?php echo htmlspecialchars($newUrl); ?></a>...</p>
</body>
</html>
