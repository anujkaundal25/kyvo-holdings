# Kyvo Holdings LLC – Event Planning Website

Next.js 14 (App Router) · JavaScript · Tailwind CSS · React Icons

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages
`/` Home · `/about` About us · `/services` Services · `/gallery` Gallery · `/contact` Contact us

## Where to edit
- `lib/data.js` – business details, services, gallery items and **every image URL** (Unsplash IDs)
- `tailwind.config.js` – colour palette and fonts
- `components/home/` – homepage sections
- `components/others/` – shared and inner-page components
- `components/ui/` – shared Navbar and Footer

## Contact form email
The form validates in the browser and again in `app/api/contact/route.js`.
Without configuration, enquiries are logged to the server console. To email them to Kevin, copy
`.env.example` to `.env.local` and set `RESEND_API_KEY` (and a verified `CONTACT_FROM` sender).

Set `NEXT_PUBLIC_SITE_URL` to your real domain for correct sitemap and Open Graph URLs.
