# New Buddha - Massage Wellness Website

A modern, bilingual (French/English) Next.js application for New Buddha massage wellness center.

## Features

- ✅ Bilingual support (French & English)
- ✅ Responsive design
- ✅ Launch offer modal (49€ for 1-hour massage)
- ✅ Home visit/at-home massage bookings
- ✅ Formspree email integration
- ✅ TypeScript support
- ✅ Component-based architecture

## Services

- Swedish Massage
- Thai Massage
- Hot Stone Massage
- Aromatherapy Massage
- Deep Tissue Massage
- Reflexology Massage
- Home Visit Massages (all services available at home)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
new-buddha/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── Gallery.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── OfferModal.tsx
├── package.json
├── tsconfig.json
└── next.config.js
```

## Booking Form

The booking form integrates with Formspree for email submissions. Bookings are sent to: `todaylux@hotmail.com`

### Form Fields

- Name
- Email
- Phone
- Service (Studio or Home Visit)
- Date
- Address (for home visits)
- Message (optional)

## Deployment

Deploy to Vercel:

```bash
npm install -g vercel
vercel
```

Or use any Node.js hosting platform.

## License

Private - New Buddha Wellness Center
