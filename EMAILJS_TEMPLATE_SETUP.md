# EmailJS Template Setup - Step by Step

## Template 1: Admin Notification (template_newbuddha)

### Settings Tab:
- **Service ID**: service_newbuddha
- **Template ID**: template_newbuddha
- **To Email**: todaylux@hotmail.com

### Content Tab:

**Subject:**
```
New Buddha - New Booking from {{from_name}}
```

**Content (Email Body):**
```
NEW BOOKING RECEIVED

Customer Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
Service: {{service}}
Date: {{date}}
Language: {{language}}

Message:
{{message}}

---
This is an automated booking from the New Buddha website.
```

---

## Template 2: Customer Confirmation (template_confirmation)

### Settings Tab:
- **Service ID**: service_newbuddha
- **Template ID**: template_confirmation
- **To Email**: {{to_email}}

### Content Tab:

**Subject:**
```
New Buddha - Booking Confirmation / Confirmation de Réservation
```

**Content (Email Body):**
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

---

## Important Notes:

1. **Variable Names Must Match Exactly** (case-sensitive):
   - {{from_name}}
   - {{from_email}}
   - {{phone}}
   - {{service}}
   - {{date}}
   - {{language}}
   - {{message}}
   - {{customer_name}}
   - {{to_email}}

2. **Save Each Template** after creating

3. **Test It** using the "Test it" button in EmailJS dashboard

4. Your website is already configured to send these exact variables!
