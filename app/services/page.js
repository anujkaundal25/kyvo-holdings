import { FiCheck, FiCalendar, FiBriefcase, FiGift, FiHeart, FiStar, FiSettings } from 'react-icons/fi';
import PageHero from '@/components/PageHero';
import SafeImage from '@/components/SafeImage';
import SectionHeading from '@/components/SectionHeading';
import HeadingText from '@/components/HeadingText';
import SectionBadge from '@/components/SectionBadge';
import CTASection from '@/components/CTASection';
import { img, services } from '@/lib/data';

export const metadata = {
  title: 'Services',
  description: 'Event planning, corporate events, private parties, weddings, celebrations and full event management in Chicago from Kyvo Holdings LLC.',
};

const extras = ['Décor and florals', 'Catering and bar service', 'Entertainment and music', 'Photography and video', 'Rentals and lighting', 'Invitations and RSVP', 'Guest transport', 'Permits and insurance'];
const icons = {
  calendar: FiCalendar,
  briefcase: FiBriefcase,
  gift: FiGift,
  heart: FiHeart,
  star: FiStar,
  settings: FiSettings,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Plan with confidence"
        title="Everything your event needs, under one roof"
        text="From a single evening to a multi-day celebration, choose the level of support that fits you."
        image={img.pageHero.services}
        alt="Beautifully set reception tables"
      />

      <section className="section">
        <div className="container-x">
          <div className="mb-12">
            <SectionBadge>Our services</SectionBadge>
          </div>
          <div className="space-y-24 sm:space-y-32">
            {services.map((s, i) => {
              const Icon = icons[s.iconName];
              const flip = i % 2 === 1;
              return (
                <article key={s.slug} id={s.slug} className="grid scroll-mt-28 items-center gap-10 lg:grid-cols-2 lg:gap-20">
                  <div className={flip ? 'lg:order-2' : ''}>
                    <div className="relative overflow-hidden bg-claret-deep">
                      <SafeImage src={s.image} alt={`${s.title} by Kyvo Holdings`} className="aspect-[4/3] w-full" />
                    </div>
                  </div>
                  <div>
                    <span className="flex h-14 w-14 items-center justify-center rounded-t-full bg-claret text-champagne"><Icon size={24} aria-hidden /></span>
                    <h2 className="mt-6 text-3xl sm:text-4xl"><HeadingText text={s.title} /></h2>
                    <p className="mt-4 text-lg leading-relaxed text-plum">{s.summary}</p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {s.features.map((f) => (
                        <li key={f} className="flex gap-3 text-plum"><FiCheck className="mt-1 shrink-0 text-brass" aria-hidden /> {f}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-claret-deep section">
        <div className="container-x">
          <SectionHeading badge="The details" dark title="Add the finishing touches" text="We coordinate these with trusted local partners, or work with vendors you already love." />
          <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {extras.map((e) => (
              <li key={e} className="border border-champagne/25 px-5 py-6 text-champagne-soft transition hover:border-champagne hover:bg-white/5">{e}</li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection title="Not sure which service fits?" text="Describe your event and we will recommend the right level of support." />
    </>
  );
}
