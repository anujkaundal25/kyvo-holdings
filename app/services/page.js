import Link from 'next/link';
import {
  FiCheck,
  FiCalendar,
  FiBriefcase,
  FiGift,
  FiHeart,
  FiStar,
  FiSettings,
  FiArrowUpRight,
  FiPlus,
} from 'react-icons/fi';
import PageHero from '@/components/others/PageHero';
import SafeImage from '@/components/others/SafeImage';
import SectionHeading from '@/components/others/SectionHeading';
import HeadingText from '@/components/others/HeadingText';
import SectionBadge from '@/components/others/SectionBadge';
import CTASection from '@/components/home/CTASection';
import { img, services } from '@/lib/data';

export const metadata = {
  title: 'Services',
  description:
    'Event planning, corporate events, private parties, weddings, celebrations and full event management in Chicago from Kyvo Holdings LLC.',
};

const extras = [
  { title: 'Décor and florals', tag: 'Atmosphere' },
  { title: 'Catering and bar service', tag: 'Hospitality' },
  { title: 'Entertainment and music', tag: 'Ambiance' },
  { title: 'Photography and video', tag: 'Documentation' },
  { title: 'Rentals and lighting', tag: 'Production' },
  { title: 'Invitations and RSVP', tag: 'Guest Care' },
  { title: 'Guest transport', tag: 'Logistics' },
  { title: 'Permits and insurance', tag: 'Compliance' },
];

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
    <main className="overflow-x-clip bg-pearl">
      {/* 1. PAGE HERO */}
      <PageHero
        badge="Plan with confidence"
        title="Everything your event needs, under one roof"
        text="From a single evening to a multi-day celebration, choose the level of support that fits you."
        image={img.pageHero.services}
        alt="Beautifully set reception tables"
      />

      {/* 2. STICKY QUICK-JUMP SERVICE INDEX BAR */}
      <nav
        aria-label="Service directory"
        className="sticky top-20 z-30 border-b border-plum/15 bg-white/90 backdrop-blur-md"
      >
        <div className="container-x flex items-center gap-2 overflow-x-auto py-3.5 no-scrollbar">
          <span className="mr-3 shrink-0 text-[10px] font-medium uppercase tracking-[0.22em] text-brass">
            Directory:
          </span>
          {services.map((s, i) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="group inline-flex shrink-0 items-center gap-2 border border-plum/15 bg-pearl/60 px-3.5 py-1.5 text-xs tracking-wide text-plum transition-all duration-300 hover:border-claret-deep hover:bg-claret-deep hover:text-champagne-soft"
            >
              <span className="font-display italic text-brass group-hover:text-champagne">
                0{i + 1}
              </span>
              <span>{s.title}</span>
            </a>
          ))}
        </div>
      </nav>

      {/* 3. ALTERNATING EDITORIAL SERVICE SHOWCASES */}
      <section className="section relative">
        {/* Faint Ambient Champagne Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 top-40 h-[520px] w-[520px] rounded-full bg-champagne/20 blur-3xl"
        />

        <div className="container-x relative z-10">
          {/* Top Editorial Bar */}
          <div className="mb-16 flex flex-col justify-between gap-4 border-b border-plum/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <SectionBadge>Our services</SectionBadge>
              <p className="mt-3 font-display text-2xl italic text-claret-deep">
                Tailored planning & on-site direction across Chicago
              </p>
            </div>
            <span className="text-xs uppercase tracking-[0.22em] text-plum/60">
              01 — 0{services.length} Core Disciplines
            </span>
          </div>

          <div className="space-y-28 sm:space-y-36">
            {services.map((s, i) => {
              const Icon = icons[s.iconName] || FiStar;
              const flip = i % 2 === 1;
              const num = `0${i + 1}`;

              return (
                <article
                  key={s.slug}
                  id={s.slug}
                  className="group relative grid scroll-mt-36 items-center gap-12 lg:grid-cols-12 lg:gap-16"
                >
                  {/* IMAGE COLUMN WITH OFFSET ARCHITECTURAL FRAME */}
                  <div className={`lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
                    <div className="relative mx-auto max-w-xl lg:max-w-none">
                      {/* Offset Brass Wireframe Outline */}
                      <div
                        aria-hidden
                        className={`pointer-events-none absolute -bottom-4 h-full w-full border border-brass/45 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1 ${
                          flip ? '-left-4 sm:-left-6' : '-right-4 sm:-right-6'
                        }`}
                      />

                      {/* Main Image Container */}
                      <div className="relative overflow-hidden border border-brass/30 bg-claret-deep shadow-[0_24px_55px_-15px_rgba(28,15,31,0.25)]">
                        <SafeImage
                          src={s.image}
                          alt={`${s.title} by Kyvo Holdings`}
                          className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                        />

                        {/* Inner Champagne Hairline Border */}
                        <div
                          aria-hidden
                          className="pointer-events-none absolute inset-3 border border-champagne/30"
                        />

                        {/* Floating Plate Index Tag */}
                        <div className="absolute left-5 top-5 border border-champagne/40 bg-ink/80 px-3.5 py-1.5 backdrop-blur-sm">
                          <span className="font-display text-xs italic tracking-wider text-champagne">
                            Service {num}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CONTENT COLUMN */}
                  <div className={`relative lg:col-span-6 ${flip ? 'lg:order-1 lg:pr-4' : 'lg:pl-4'}`}>
                    {/* Oversized Faint Watermark Numeral */}
                    <span
                      aria-hidden
                      className="pointer-events-none absolute -top-10 right-0 select-none font-display text-[8rem] leading-none text-claret-deep/[0.04]"
                    >
                      {num}
                    </span>

                    {/* Arched Medallion + Eyebrow Row */}
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-12 items-center justify-center rounded-t-full border border-brass/40 bg-claret-deep text-champagne shadow-md transition-transform duration-300 group-hover:-translate-y-0.5">
                        <Icon size={22} aria-hidden />
                      </span>
                      <div>
                        <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-brass">
                          Discipline {num}
                        </span>
                        <span className="font-display text-sm italic text-plum/75">
                          Kyvo Holdings LLC
                        </span>
                      </div>
                    </div>

                    {/* Service Title */}
                    <h2 className="mt-6 text-3xl leading-[1.15] sm:text-4xl">
                      <HeadingText text={s.title} />
                    </h2>

                    {/* Gold Hairline Rule */}
                    <div className="mt-4 h-px w-14 bg-brass/50 transition-all duration-500 group-hover:w-24" />

                    {/* Summary */}
                    <p className="mt-5 text-base leading-relaxed text-plum/90 sm:text-lg">
                      {s.summary}
                    </p>

                    {/* Structured Feature Checklist Box */}
                    <div className="mt-7 border border-plum/12 bg-white/85 p-6 shadow-sm">
                      <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.22em] text-brass">
                        What’s Included
                      </p>
                      <ul className="grid gap-3.5 sm:grid-cols-2">
                        {s.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-sm text-plum">
                            <FiCheck className="mt-0.5 shrink-0 text-brass" aria-hidden />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Direct Inquiry Link */}
                    <div className="mt-7">
                      <Link
                        href={`/contact?service=${encodeURIComponent(s.title)}`}
                        className="group/link inline-flex items-center gap-2 border-b border-claret-deep pb-1 text-sm font-medium text-claret-deep transition-colors hover:border-brass hover:text-brass"
                      >
                        <span>Inquire about {s.title.toLowerCase()}</span>
                        <FiArrowUpRight
                          size={15}
                          aria-hidden
                          className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ENGRAVED "FINISHING TOUCHES" DARK SHOWCASE */}
      <section className="section relative overflow-hidden bg-claret-deep text-champagne-soft">
        {/* Radial Plum & Champagne Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 80% 20%, rgba(232, 194, 122, 0.12) 0%, rgba(26, 11, 29, 0) 50%),
              radial-gradient(circle at 15% 85%, rgba(122, 46, 86, 0.32) 0%, rgba(26, 11, 29, 0) 55%)
            `,
          }}
        />

        <div className="container-x relative z-10">
          <div className="flex flex-col justify-between gap-6 border-b border-champagne/15 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionHeading
                badge="The details"
                dark
                title="Add the finishing touches"
                text="We coordinate these with trusted local partners, or work with vendors you already love."
              />
            </div>
            <p className="font-display text-base italic text-champagne/80">
              Vetted Chicago vendor network
            </p>
          </div>

          <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {extras.map(({ title, tag }, idx) => (
              <li
                key={title}
                className="group relative border border-champagne/25 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-champagne/60 hover:bg-white/[0.05]"
              >
                {/* Inner Subtle Hairline */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-1.5 border border-champagne/5 transition-colors duration-300 group-hover:border-champagne/20"
                />

                <div className="flex items-center justify-between">
                  <span className="font-display text-xs italic text-champagne/75">
                    0{idx + 1}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-champagne/50">
                    {tag}
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-3">
                  <span className="font-display text-xl leading-snug text-champagne-soft group-hover:text-white">
                    {title}
                  </span>
                  <FiPlus
                    size={15}
                    aria-hidden
                    className="mt-1 shrink-0 text-champagne/50 transition-transform duration-300 group-hover:rotate-90 group-hover:text-champagne"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <CTASection
        title="Not sure which service fits?"
        text="Describe your event and we will recommend the right level of support."
      />
    </main>
  );
}