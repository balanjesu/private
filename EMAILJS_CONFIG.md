# EmailJS Configuration for New Buddha

## Your Credentials
- **Public Key**: KCx30R6lfcLq22tlu ✅ (Already configured in script.js)
- **Recipient Email**: todaylux@hotmail.com

## Required Setup in EmailJS Dashboard

### 1. Create Email Service
- Go to https://dashboard.emailjs.com/
- Click "Email Services"
- Add a new service (Gmail or your email provider)
- **Service ID**: `service_newbuddha`

### 2. Create Template 1 - Admin Notification
- **Template ID**: `template_newbuddha`
- **To Email**: `todaylux@hotmail.com`
- **Subject**: `New Buddha - Nouvelle Réservation / New Booking`
- **Email Body**:
```
Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Service: {{service}}
Date: {{date}}
Language: {{language}}
Message: {{message}}
```

### 3. Create Template 2 - Customer Confirmation
- **Template ID**: `template_confirmation`
- **To Email**: `{{to_email}}`
- **Subject**: `New Buddha - Booking Confirmation`
- **Email Body**:
```
Dear {{customer_name}},

Thank you for your booking with New Buddha!

We have received your request and will contact you soon to confirm your session.

Best regards,
New Buddha Team

---

Cher(e) {{customer_name}},

Merci pour votre réservation chez New Buddha!

Nous avons reçu votre demande et nous vous contacterons bientôt pour confirmer votre séance.

Cordialement,
L'équipe New Buddha
```

## Testing

1. Open index.html in your browser
2. Fill out the booking form
3. Click "Book" / "Réserver"
4. Check your email at todaylux@hotmail.com
5. Verify customer receives confirmation email

## No CORS Issues
✅ EmailJS handles all requests server-side, so there are NO CORS errors
✅ Public Key is already configured
✅ Ready to use!

## Troubleshooting

If emails don't arrive:
1. Check spam/junk folder
2. Verify Service ID matches exactly: `service_newbuddha`
3. Verify Template IDs match exactly: `template_newbuddha` and `template_confirmation`
4. Check EmailJS dashboard for any errors
5. Make sure email service is connected and verified
