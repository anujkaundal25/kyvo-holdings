import { FiMapPin, FiPhone, FiMail, FiUser, FiClock } from 'react-icons/fi';
import PageHero from '@/components/others/PageHero';
import ContactForm from '@/components/others/ContactForm';
import HeadingText from '@/components/others/HeadingText';
import SectionBadge from '@/components/others/SectionBadge';
import { img, site } from '@/lib/data';

export const metadata = {
  title: 'Contact Us',
  description: 'Contact Kyvo Holdings LLC in Chicago, IL to plan your wedding, corporate event, party or celebration. Call +1 312-221-3613 or send a message.',
};

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`;

export default function ContactPage({ searchParams }) {
  const selectedService = typeof searchParams?.service === 'string'
    ? searchParams.service
    : '';
  const details = [
    { icon: FiUser, label: 'Contact person', value: site.contactPerson },
    { icon: FiMapPin, label: 'Address', value: `${site.street}, ${site.cityLine}`, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}` },
    { icon: FiPhone, label: 'Phone', value: site.phone, href: site.phoneHref },
    { icon: FiMail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: FiClock, label: 'Response time', value: 'Within one business day' },
  ];

  return (
    <>
      <PageHero
        badge="We are here to help"
        title="Let us talk about your event"
        text="Send a message or call. We will reply within one business day with ideas and next steps."
        image={img.pageHero.contact}
        alt="Long dining table set for a celebration"
      />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <div className="mb-4"><SectionBadge>Get in touch</SectionBadge></div>
            <h2 className="text-3xl sm:text-4xl"><HeadingText text="Contact details" /></h2>
            <ul className="mt-8 space-y-7">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-t-full bg-claret text-champagne"><Icon aria-hidden /></span>
                  <div>
                    <p className="text-sm text-plum">{label}</p>
                    {href ? (
                      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="break-all text-lg text-claret-deep transition hover:text-brass">{value}</a>
                    ) : (
                      <p className="text-lg text-claret-deep">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <ContactForm selectedService={selectedService} />
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="container-x">
          <div className="mb-4"><SectionBadge>Visit us</SectionBadge></div>
          <h2 className="mb-6 text-3xl sm:text-4xl"><HeadingText text="Find us" /></h2>
          <div className="overflow-hidden bg-mist">
            <iframe
              title="Kyvo Holdings LLC location on Google Maps"
              src={mapSrc}
              className="h-[380px] w-full border-0 sm:h-[460px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
