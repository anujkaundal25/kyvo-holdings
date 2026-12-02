import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Kyvo Holdings LLC | Event Planning in Chicago',
    template: '%s | Kyvo Holdings LLC',
  },
  description:
    'Kyvo Holdings LLC plans weddings, corporate events, private parties and celebrations in Chicago, IL. Full-service event planning and management.',
  keywords: ['event planning Chicago', 'wedding planner Chicago', 'corporate events Chicago', 'private party planner', 'event management'],
  openGraph: {
    type: 'website',
    siteName: 'Kyvo Holdings LLC',
    title: 'Kyvo Holdings LLC | Event Planning in Chicago',
    description: 'Weddings, corporate events, private parties and celebrations planned with care.',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { themeColor: '#1c0f1f' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EventPlanner',
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.street,
    addressLocality: 'Chicago',
    addressRegion: 'IL',
    postalCode: '60626',
    addressCountry: 'US',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-champagne focus:px-4 focus:py-2">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
