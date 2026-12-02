import Link from 'next/link';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { navLinks, services, site } from '@/lib/data';
import HeadingText from '../others/HeadingText';

export default function Footer() {
  return (
    <footer className="bg-ink text-champagne-soft/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <p className="font-display text-2xl text-champagne-soft">Kyvo Holdings LLC</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Event planning and management in Chicago for weddings, corporate gatherings, private parties and celebrations.
          </p>
        </div>

        <div>
          <h3 className="text-lg"><HeadingText text="Explore" dark /></h3>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-champagne">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg"><HeadingText text="Services" dark /></h3>
          <ul className="mt-4 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/#${s.slug}`} className="transition hover:text-champagne">{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-lg"><HeadingText text="Get in touch" dark /></h3>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3"><FiMapPin className="mt-0.5 shrink-0 text-champagne" aria-hidden /> <span>{site.street}<br />{site.cityLine}</span></li>
            <li className="flex gap-3"><FiPhone className="mt-0.5 shrink-0 text-champagne" aria-hidden /> <a href={site.phoneHref} className="transition hover:text-champagne">{site.phone}</a></li>
            <li className="flex gap-3"><FiMail className="mt-0.5 shrink-0 text-champagne" aria-hidden /> <a href={`mailto:${site.email}`} className="break-all transition hover:text-champagne">{site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-champagne-soft/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Kyvo Holdings LLC. All rights reserved.</p>
          <p>Contact: {site.contactPerson}</p>
        </div>
      </div>
    </footer>
  );
}
