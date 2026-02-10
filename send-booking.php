<?php
// Simple email sending script

$name = isset($_POST['name']) ? htmlspecialchars($_POST['name']) : '';
$email = isset($_POST['email']) ? htmlspecialchars($_POST['email']) : '';
$phone = isset($_POST['phone']) ? htmlspecialchars($_POST['phone']) : '';
$service = isset($_POST['service']) ? htmlspecialchars($_POST['service']) : '';
$date = isset($_POST['date']) ? htmlspecialchars($_POST['date']) : '';
$message = isset($_POST['message']) ? htmlspecialchars($_POST['message']) : 'None';

// Recipient email
$to = 'todaylux@hotmail.com';

// Email subject
$subject = 'New Buddha - New Booking from ' . $name;

// Email body
$body = "NEW BOOKING RECEIVED\n\n";
$body .= "Customer Name: " . $name . "\n";
$body .= "Email: " . $email . "\n";
$body .= "Phone: " . $phone . "\n";
$body .= "Service: " . $service . "\n";
$body .= "Date: " . $date . "\n";
$body .= "Message: " . $message . "\n\n";
$body .= "---\n";
$body .= "This is an automated booking from the New Buddha website.\n";

// Headers
$headers = "From: " . $email . "\r\n";
$headers .= "Reply-To: " . $email . "\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// Send email to admin
$mail_sent = mail($to, $subject, $body, $headers);

// Send confirmation to customer
$customer_subject = 'New Buddha - Booking Confirmation';
$customer_body = "Thank you for your booking!\n\n";
$customer_body .= "We have received your request and will contact you soon to confirm your session.\n\n";
$customer_body .= "Best regards,\n";
$customer_body .= "New Buddha Team\n\n";
$customer_body .= "---\n\n";
$customer_body .= "Merci pour votre réservation!\n\n";
$customer_body .= "Nous avons reçu votre demande et nous vous contacterons bientôt pour confirmer votre séance.\n\n";
$customer_body .= "Cordialement,\n";
$customer_body .= "L'équipe New Buddha";

$customer_headers = "From: noreply@newbuddha.fr\r\n";
$customer_headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

mail($email, $customer_subject, $customer_body, $customer_headers);

// Return success
echo "success";
?>
