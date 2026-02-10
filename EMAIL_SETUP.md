# Email Setup Guide for New Buddha

## Option 1: Using EmailJS (Recommended - No Backend Required)

EmailJS allows you to send emails directly from your website without needing a backend server.

### Steps:

1. **Create a free EmailJS account:**
   - Go to https://www.emailjs.com/
   - Sign up with your email

2. **Get your Public Key:**
   - After login, go to Account → API Keys
   - Copy your Public Key

3. **Create Email Service:**
   - Go to Email Services
   - Click "Add Service"
   - Choose Gmail or your email provider
   - Follow the setup instructions
   - Note your Service ID (e.g., `service_newbuddha`)

4. **Create Email Templates:**

   **Template 1 - Admin Notification (template_newbuddha):**
   ```
   Subject: New Buddha - Nouvelle Réservation / New Booking
   
   Name: {{from_name}}
   Email: {{from_email}}
   Phone: {{phone}}
   Service: {{service}}
   Date: {{date}}
   Language: {{language}}
   Message: {{message}}
   ```

   **Template 2 - Customer Confirmation (template_confirmation):**
   ```
   Subject: New Buddha - Booking Confirmation / Confirmation de Réservation
   
   French:
   Merci {{customer_name}} pour votre réservation!
   Nous avons reçu votre demande et nous vous contacterons bientôt pour confirmer votre séance.
   Cordialement,
   New Buddha
   
   English:
   Thank you {{customer_name}} for your booking!
   We have received your request and will contact you soon to confirm your session.
   Best regards,
   New Buddha
   ```

5. **Update script.js:**
   - Replace `YOUR_PUBLIC_KEY` with your actual EmailJS Public Key
   - Replace `service_newbuddha` with your Service ID
   - Replace `template_newbuddha` with your Admin Template ID
   - Replace `template_confirmation` with your Confirmation Template ID

6. **Set Email Recipient:**
   - In the Admin Template, set the "To Email" field to: `todaylux@hotmail.com`

---

## Option 2: Using PHP Backend (If you have PHP hosting)

If you prefer to use the PHP backend:

1. Make sure your hosting supports PHP
2. The `send-email.php` file is already configured
3. Upload all files to your server
4. Update `script.js` to use the PHP endpoint instead of EmailJS

---

## Testing

1. Fill out the booking form
2. Click "Book" / "Réserver"
3. You should receive an email at `todaylux@hotmail.com`
4. The customer should receive a confirmation email

---

## Troubleshooting

- **CORS Error**: Use EmailJS (Option 1) - it doesn't have CORS issues
- **Email not received**: Check spam folder
- **Template not working**: Verify template IDs match exactly
- **Public Key error**: Make sure you're using the Public Key, not Private Key
