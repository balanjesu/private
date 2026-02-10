<?php
// Enable CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Get JSON data
$data = json_decode(file_get_contents('php://input'), true);

// Validate required fields
if (!isset($data['name']) || !isset($data['email']) || !isset($data['phone']) || !isset($data['service']) || !isset($data['date'])) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Missing required fields']);
    exit;
}

// Email configuration
$to = 'todaylux@hotmail.com';
$subject = 'New Buddha - Nouvelle Réservation / New Booking';

// Build email content
$serviceNames = [
    'swedish' => 'Massage Suédois / Swedish Massage',
    'thai' => 'Massage Thaïlandais / Thai Massage',
    'hotstone' => 'Massage aux Pierres Chaudes / Hot Stone Massage',
    'aroma' => 'Massage Aromathérapie / Aromatherapy Massage',
    'deep' => 'Massage des Tissus Profonds / Deep Tissue Massage',
    'reflex' => 'Massage Réflexologie / Reflexology Massage',
    'launch' => 'Offre de Lancement / Launch Offer'
];

$serviceName = isset($serviceNames[$data['service']]) ? $serviceNames[$data['service']] : $data['service'];

$emailBody = "
=== NEW BUDDHA BOOKING ===\n\n
Name / Nom: {$data['name']}\n
Email: {$data['email']}\n
Phone / Téléphone: {$data['phone']}\n
Service: {$serviceName}\n
Date: {$data['date']}\n
Language / Langue: " . strtoupper($data['language']) . "\n
Message: " . (!empty($data['message']) ? $data['message'] : 'None / Aucun') . "\n\n
---\n
This is an automated booking request from the New Buddha website.\n
Ceci est une demande de réservation automatisée du site New Buddha.
";

// Email headers
$headers = "From: noreply@newbuddha.fr\r\n";
$headers .= "Reply-To: {$data['email']}\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Send email
$mailSent = mail($to, $subject, $emailBody, $headers);

if ($mailSent) {
    // Also send confirmation to customer
    $customerSubject = $data['language'] === 'fr' 
        ? 'New Buddha - Confirmation de votre réservation' 
        : 'New Buddha - Booking Confirmation';
    
    $customerBody = $data['language'] === 'fr'
        ? "Merci pour votre réservation!\n\nNous avons reçu votre demande et nous vous contacterons bientôt pour confirmer votre séance.\n\nCordialement,\nNew Buddha"
        : "Thank you for your booking!\n\nWe have received your request and will contact you soon to confirm your session.\n\nBest regards,\nNew Buddha";
    
    mail($data['email'], $customerSubject, $customerBody, $headers);
    
    http_response_code(200);
    echo json_encode(['success' => true, 'message' => 'Booking sent successfully']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to send booking']);
}
?>
