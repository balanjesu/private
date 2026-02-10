# Formspree Setup - Easy Email Solution

## Quick Setup (2 minutes)

1. Go to https://formspree.io/
2. Sign up with your email
3. Click "New Form"
4. Enter your email: `todaylux@hotmail.com`
5. You'll get a Form ID (looks like: `xyzabnop`)
6. Copy the Form ID

## Update script.js

Replace `xyzabnop` in this line with your actual Form ID:

```javascript
fetch('https://formspree.io/f/xyzabnop', {
```

Example: If your Form ID is `abc123def`, change it to:
```javascript
fetch('https://formspree.io/f/abc123def', {
```

## That's It!

Now when users submit the form:
- Email goes to `todaylux@hotmail.com`
- No CORS errors
- No server needed
- Works everywhere

## Backup Feature

Bookings are also saved locally in the browser (localStorage) as backup.

## Testing

1. Fill out the form
2. Click "Book" / "Réserver"
3. Check your email at `todaylux@hotmail.com`
4. Done!
