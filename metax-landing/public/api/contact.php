<?php
/**
 * Contact form endpoint for metaxpayments.com (POST /api/contact.php).
 *
 * 1. Accepts a POST from the contact page (same origin only).
 * 2. Spam checks: hidden honeypot field, Google reCAPTCHA v2 token (verified server-side),
 *    and a small per-IP rate limit.
 * 3. Sends the enquiry to support through Brevo's transactional email API, with the visitor as reply-to.
 *
 * Secrets come from the server environment (set in .htaccess with SetEnv, never in the site's JS):
 *   BREVO_API_KEY         Brevo API v3 key
 *   RECAPTCHA_SECRET_KEY  Google reCAPTCHA v2 secret key
 * Responds with JSON: {"ok":true} or {"ok":false,"error":"..."}.
 */

declare(strict_types=1);

const MAIL_TO = 'support@metaxpayments.com';
const MAIL_TO_NAME = 'Metax Support';
const MAIL_FROM = 'no-reply@metaxpayments.com';
const MAIL_FROM_NAME = 'Metax Payments Website';
const ALLOWED_HOSTS = ['metaxpayments.com', 'www.metaxpayments.com'];
const RATE_LIMIT = 5;          // messages per IP...
const RATE_WINDOW = 600;       // ...per 10 minutes

const TOPICS = ['Business account', 'Personal account', 'Multi-currency', 'Mass payouts', 'Affiliates', 'Support', 'Appointment'];
const VOLUMES = ['Under $20,000', '$20,000 to $100,000', '$100,000 to $500,000', 'More than $500,000'];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body);
    exit;
}

/** SetEnv values reach PHP as getenv() / $_SERVER, sometimes prefixed REDIRECT_ after a rewrite. */
function env(string $name): string
{
    foreach ([getenv($name), $_SERVER[$name] ?? null, $_SERVER['REDIRECT_' . $name] ?? null, getenv('REDIRECT_' . $name)] as $v) {
        if (is_string($v) && $v !== '') return $v;
    }
    return '';
}

function field(string $name, int $max): string
{
    $v = $_POST[$name] ?? '';
    if (!is_string($v)) return '';
    $v = trim(str_replace("\0", '', $v));
    return mb_substr($v, 0, $max);
}

function post_json(string $url, array $headers, string $body, bool $json = true): array
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => $body,
        CURLOPT_HTTPHEADER => $headers,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 15,
        CURLOPT_CONNECTTIMEOUT => 8,
    ]);
    $res = curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    return [$code, is_string($res) ? (json_decode($res, true) ?? []) : []];
}

// ---- method and origin ----
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}
$origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
$originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
if (!in_array($originHost, ALLOWED_HOSTS, true)) {
    respond(403, ['ok' => false, 'error' => 'Forbidden.']);
}

// ---- honeypot: real people never fill this hidden field ----
if (field('website', 200) !== '') {
    respond(200, ['ok' => true]); // pretend success, send nothing
}

// ---- fields ----
$name = field('name', 120);
$email = field('email', 200);
$phone = field('phone', 25);
$company = field('company', 160);
$topic = field('topic', 60);
$volume = field('monthly_volume', 60);
$message = field('message', 5000);

if ($name === '' || $email === '' || $phone === '' || $message === '') {
    respond(422, ['ok' => false, 'error' => 'Please fill in your name, email, mobile number and message.']);
}
if (!preg_match('/^\+?[0-9 ()\-]{7,25}$/', $phone) || strlen(preg_replace('/\D/', '', $phone)) < 7) {
    respond(422, ['ok' => false, 'error' => 'Please enter a valid mobile number.']);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $email . $name)) {
    respond(422, ['ok' => false, 'error' => 'Please enter a valid email address.']);
}
if (!in_array($topic, TOPICS, true)) $topic = 'Other';
if (!in_array($volume, VOLUMES, true)) $volume = 'Not given';

// ---- rate limit (per IP, file based) ----
$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$rlFile = rtrim(sys_get_temp_dir(), '/\\') . '/mx_contact_' . hash('sha256', $ip) . '.json';
$now = time();
$hits = [];
if (is_file($rlFile)) {
    $hits = array_filter((array) json_decode((string) @file_get_contents($rlFile), true), fn ($t) => is_int($t) && $t > $now - RATE_WINDOW);
}
if (count($hits) >= RATE_LIMIT) {
    respond(429, ['ok' => false, 'error' => 'Too many messages. Please try again in a few minutes.']);
}

// ---- Google reCAPTCHA v2 ----
$captchaSecret = env('RECAPTCHA_SECRET_KEY');
$token = field('g-recaptcha-response', 4096);
if ($captchaSecret === '' || str_starts_with($captchaSecret, 'REPLACE_')) {
    respond(500, ['ok' => false, 'error' => 'The form is not configured yet. Please email ' . MAIL_TO . '.']);
}
if ($token === '') {
    respond(422, ['ok' => false, 'error' => 'Please tick "I\'m not a robot".']);
}
[$rcCode, $rc] = post_json(
    'https://www.google.com/recaptcha/api/siteverify',
    ['Content-Type: application/x-www-form-urlencoded'],
    http_build_query(['secret' => $captchaSecret, 'response' => $token, 'remoteip' => $ip])
);
$rcHost = strtolower((string) ($rc['hostname'] ?? ''));
if ($rcCode !== 200 || empty($rc['success']) || ($rcHost !== '' && !in_array($rcHost, ALLOWED_HOSTS, true))) {
    respond(422, ['ok' => false, 'error' => 'The security check failed. Please try again.']);
}

// ---- send through Brevo ----
$brevoKey = env('BREVO_API_KEY');
if ($brevoKey === '') {
    respond(500, ['ok' => false, 'error' => 'The form is not configured yet. Please email ' . MAIL_TO . '.']);
}

$e = fn (string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$rows = [
    'Name' => $name,
    'Email' => $email,
    'Mobile' => $phone,
    'Company' => $company !== '' ? $company : '-',
    'Topic' => $topic,
    'Monthly volume' => $volume,
];
$html = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#141217">'
    . '<h2 style="margin:0 0 12px;color:#542a74">New website enquiry</h2><table cellpadding="6" style="border-collapse:collapse">';
foreach ($rows as $k => $v) {
    $html .= '<tr><td style="color:#6b6475;padding-right:16px">' . $e($k) . '</td><td><strong>' . $e($v) . '</strong></td></tr>';
}
$html .= '</table><p style="margin:16px 0 6px;color:#6b6475">Message</p><div style="white-space:pre-wrap;border-left:3px solid #d9c4f2;padding-left:12px">'
    . nl2br($e($message)) . '</div><p style="margin-top:20px;color:#9a93a3;font-size:12px">Sent from the contact form on metaxpayments.com. Reply to this email to answer ' . $e($name) . '.</p></div>';
$text = "New website enquiry\n\n";
foreach ($rows as $k => $v) $text .= "$k: $v\n";
$text .= "\nMessage:\n$message\n";

$payload = [
    'sender' => ['name' => MAIL_FROM_NAME, 'email' => MAIL_FROM],
    'to' => [['email' => MAIL_TO, 'name' => MAIL_TO_NAME]],
    'replyTo' => ['email' => $email, 'name' => $name],
    'subject' => 'Website enquiry: ' . $topic . ' - ' . $name,
    'htmlContent' => $html,
    'textContent' => $text,
    'tags' => ['website-contact'],
];
[$bCode] = post_json(
    'https://api.brevo.com/v3/smtp/email',
    ['accept: application/json', 'content-type: application/json', 'api-key: ' . $brevoKey],
    json_encode($payload, JSON_UNESCAPED_UNICODE)
);
if ($bCode < 200 || $bCode >= 300) {
    error_log('[contact] Brevo send failed with HTTP ' . $bCode);
    respond(502, ['ok' => false, 'error' => 'We could not send your message right now. Please email ' . MAIL_TO . '.']);
}

$hits[] = $now;
@file_put_contents($rlFile, json_encode(array_values($hits)), LOCK_EX);

respond(200, ['ok' => true]);
