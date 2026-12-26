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

$firstName = $sanitizeHeader($data['firstName'] ?? '');
$lastName = $sanitizeHeader($data['lastName'] ?? '');
$email = $sanitizeHeader($data['email'] ?? '');
$description = trim((string) ($data['description'] ?? ''));

if ($firstName === '' || $lastName === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $description === '') {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => 'Please fill in all fields with a valid email address.']);
    exit;
}

$to = 'skypcreativestudio@gmail.com';
$fullName = trim($firstName . ' ' . $lastName);
$subject = 'New Project Inquiry — ' . $fullName . ' (SKYP Studio)';

$body = "New project inquiry from SKYP Creative Studio website:\n\n"
    . "First Name: {$firstName}\n"
    . "Last Name: {$lastName}\n"
    . "Email: {$email}\n\n"
    . "Project Description:\n{$description}\n";

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: SKYP Studio <no-reply@skypcreativestudio.com>',
    'Reply-To: ' . $fullName . ' <' . $email . '>',
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));
if (!$sent) {
    http_response_code(502);
    echo json_encode(['success' => false, 'message' => 'Mail server could not send the inquiry.']);
    exit;
}

echo json_encode(['success' => true, 'message' => 'Inquiry sent.']);
