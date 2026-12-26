<?php
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid request payload.']);
    exit;
}

$sanitizeHeader = static function ($value) {
    return trim(str_replace(["\r", "\n"], '', (string) $value));
};

$type = $sanitizeHeader($data['type'] ?? 'inquiry');
$firstName = $sanitizeHeader($data['firstName'] ?? '');
$lastName = $sanitizeHeader($data['lastName'] ?? '');
$email = $sanitizeHeader($data['email'] ?? '');

if ($type === 'application') {
    $expertise = $sanitizeHeader($data['expertise'] ?? '');
    $experience = $sanitizeHeader($data['experience'] ?? '');
    if ($firstName === '' || $lastName === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $expertise === '' || $experience === '') {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => 'Please fill in all fields with a valid email address.']);
        exit;
    }
} else {
    $description = trim((string) ($data['description'] ?? ''));
    if ($firstName === '' || $lastName === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $description === '') {
        http_response_code(422);
        echo json_encode(['success' => false, 'message' => 'Please fill in all fields with a valid email address.']);
        exit;
    }
}

$config = [
    'smtp_host' => getenv('SKYP_SMTP_HOST') ?: 'smtp.gmail.com',
    'smtp_port' => (int) (getenv('SKYP_SMTP_PORT') ?: 465),
    'smtp_user' => getenv('SKYP_SMTP_USER') ?: 'skypcreativestudio@gmail.com',
    'smtp_pass' => getenv('SKYP_SMTP_PASS') ?: '',
    'to_email'  => getenv('SKYP_TO_EMAIL') ?: 'skypcreativestudio@gmail.com',
];

$configCandidates = [
    dirname(__DIR__, 2) . '/skyp-mail-config.php',
    dirname(__DIR__, 1) . '/skyp-mail-config.php',
];

foreach ($configCandidates as $cfgPath) {
    if (is_file($cfgPath)) {
        $loaded = include $cfgPath;
        if (is_array($loaded)) {
            $config = array_merge($config, $loaded);
        }
        break;
    }
}

if (trim((string) $config['smtp_pass']) === '') {
    error_log('SKYP Contact: skyp-mail-config.php missing or smtp_pass is empty.');
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'SMTP credentials are not configured on the server yet.']);
    exit;
}

/**
 * Send an email over implicit TLS (SSL port 465) without external Composer dependencies.
 */
function sendSmtpSsl(array $cfg, string $replyToEmail, string $replyToName, string $subject, string $body): void
{
    $host = (string) $cfg['smtp_host'];
    $port = (int) $cfg['smtp_port'];
    $user = (string) $cfg['smtp_user'];
    $pass = (string) $cfg['smtp_pass'];
    $to   = (string) $cfg['to_email'];

    $fp = @stream_socket_client(
        'ssl://' . $host . ':' . $port,
        $errno,
        $errstr,
        15,
        STREAM_CLIENT_CONNECT
    );
    if (!$fp) {
        throw new RuntimeException("SMTP connection failed ({$errno}): {$errstr}");
    }
    stream_set_timeout($fp, 15);

    $read = static function () use ($fp): array {
        $code = 0;
        $lines = [];
        while (($line = fgets($fp, 2048)) !== false) {
            $lines[] = rtrim($line, "\r\n");
            if (strlen($line) >= 3 && is_numeric(substr($line, 0, 3))) {
                $code = (int) substr($line, 0, 3);
            }
            if (strlen($line) < 4 || $line[3] === ' ') {
                break;
            }
        }
        return [$code, implode("\n", $lines)];
    };

    $expect = static function (string $cmd, array $expectedCodes) use ($fp, $read): void {
        if ($cmd !== '') {
            fwrite($fp, $cmd . "\r\n");
        }
        [$code, $resp] = $read();
        if (!in_array($code, $expectedCodes, true)) {
            throw new RuntimeException("SMTP error (got {$code}): {$resp}");
        }
    };

    try {
        $expect('', [220]);
        $expect('EHLO skypcreativestudio.com', [250]);
        $expect('AUTH LOGIN', [334]);
        $expect(base64_encode($user), [334]);
        $expect(base64_encode($pass), [235]);
        $expect('MAIL FROM:<' . $user . '>', [250]);
        $expect('RCPT TO:<' . $to . '>', [250, 251]);
        $expect('DATA', [354]);

        $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
        $safeReplyName = str_replace('"', '', $replyToName);
        $headers = [
            'Date: ' . gmdate('D, d M Y H:i:s') . ' +0000',
            'From: "SKYP Creative Studio" <' . $user . '>',
            'To: <' . $to . '>',
            'Reply-To: "' . $safeReplyName . '" <' . $replyToEmail . '>',
            'Subject: ' . $encodedSubject,
            'MIME-Version: 1.0',
            'Content-Type: text/plain; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
        ];

        $normalizedBody = str_replace(["\r\n", "\r"], "\n", $body);
        $encodedBody = rtrim(chunk_split(base64_encode($normalizedBody), 76, "\r\n"));
        $message = implode("\r\n", $headers) . "\r\n\r\n" . $encodedBody . "\r\n.";

        $expect($message, [250]);
        @fwrite($fp, "QUIT\r\n");
    } finally {
        fclose($fp);
    }
}

$fullName = trim($firstName . ' ' . $lastName);
if ($type === 'application') {
    $subject = 'New General Application - ' . $fullName . ' (SKYP Studio)';
    $body = "New general application from SKYP Creative Studio About page:\n\n"
        . "First Name: {$firstName}\n"
        . "Last Name: {$lastName}\n"
        . "Email: {$email}\n"
        . "Expertise: {$expertise}\n"
        . "Years of Experience: {$experience}\n";
} else {
    $subject = 'New Project Inquiry - ' . $fullName . ' (SKYP Studio)';
    $body = "New project inquiry from SKYP Creative Studio website:\n\n"
        . "First Name: {$firstName}\n"
        . "Last Name: {$lastName}\n"
        . "Email: {$email}\n\n"
        . "Project Description:\n{$description}\n";
}

try {
    sendSmtpSsl($config, $email, $fullName, $subject, $body);
    echo json_encode(['success' => true, 'message' => 'Inquiry sent.']);
} catch (Throwable $e) {
    error_log('SKYP Contact SMTP Error: ' . $e->getMessage());
    http_response_code(502);
    echo json_encode(['success' => false, 'message' => 'Could not send inquiry via SMTP. Check Hostinger logs/credentials.']);
}
