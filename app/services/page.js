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
  FiUsers,
  FiArrowRight,
  FiPlay,
  FiBell,
} from 'react-icons/fi';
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

function ServicesHero({
  eyebrow = 'Our Event Services',
  titleTop = 'Everything your event',
  titleBottomPrefix = 'needs, ',
  titleAccent = 'under one roof',
  text = 'From a single evening to a multi-day celebration, choose the level of support that fits you.',
  image,
  alt = 'Beautifully set reception tables',
  primaryCta = { label: 'Explore Our Services', href: '#services-list' },
  secondaryCta = { label: 'How We Work', href: '/#process' },
}) {
  return (
    <section className="relative overflow-hidden bg-[#1a0b1d] pt-28 pb-28 text-champagne-soft sm:pt-36 sm:pb-32">
      {/* Deep Plum & Radial Claret Background Lighting */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 74% 44%, rgba(132, 46, 88, 0.42) 0%, rgba(26, 11, 29, 0) 56%),
            radial-gradient(circle at 20% 32%, rgba(78, 24, 58, 0.48) 0%, rgba(26, 11, 29, 0) 60%),
            linear-gradient(180deg, #1c0f1f 0%, #150818 100%)
          `,
        }}
      />

      {/* Subtle Dark Plum Sculpted Shape Behind Arch */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 bottom-12 hidden h-[460px] w-[420px] rounded-full bg-[#2c1230]/45 blur-2xl lg:block"
      />

      <div className="container-x relative z-10 grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-6">
          <SectionBadge dark>{eyebrow}</SectionBadge>

          {/* Serif Headline + Italic Gold Accent + Curved Gold Underline */}
          <h1 className="mt-6 font-display text-4xl leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.45rem]">
            <span className="block font-normal">{titleTop}</span>
            <span className="mt-1 block font-normal">
              {titleBottomPrefix}
              <span className="relative inline-block italic text-[#e8c27a]">
                {titleAccent}
                <svg
                  aria-hidden
                  viewBox="0 0 280 18"
                  fill="none"
                  className="absolute -bottom-3 left-0 w-full text-[#e8c27a]"
                >
                  <path
                    d="M4 14C78 4.5 192 3 276 9.5C198 9.5 88 12 4 14Z"
                    fill="url(#servicesRoofSwoosh)"
                  />
                  <defs>
                    <linearGradient
                      id="servicesRoofSwoosh"
                      x1="4"
                      y1="8.5"
                      x2="276"
                      y2="8.5"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#e8c27a" stopOpacity="0.25" />
                      <stop offset="0.5" stopColor="#f7dfa8" />
                      <stop offset="1" stopColor="#e8c27a" stopOpacity="0.25" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-8 max-w-xl text-base leading-relaxed text-champagne-soft/80 sm:text-lg">
            {text}
          </p>

          {/* 4 Service Pillars with Vertical Dividers */}
          <div className="mt-9 grid max-w-xl grid-cols-2 gap-y-6 border-y border-white/10 py-5 sm:grid-cols-4 sm:gap-y-0 sm:border-y-0 sm:py-0">
            <div className="flex flex-col items-center pr-3 text-center">
              <FiCalendar size={23} className="text-[#e8c27a]" aria-hidden />
              <span className="mt-2.5 text-xs leading-snug tracking-wide text-champagne-soft/90">
                Event Planning
              </span>
            </div>

            <div className="flex flex-col items-center border-white/15 px-3 text-center sm:border-x">
              <FiBell size={25} className="text-[#e8c27a]" aria-hidden />
              <span className="mt-2.5 text-xs leading-snug tracking-wide text-champagne-soft/90">
                Vendor
                <br />
                Coordination
              </span>
            </div>

            <div className="flex flex-col items-center border-white/15 px-3 text-center sm:border-r">
              <FiUsers size={24} className="text-[#e8c27a]" aria-hidden />
              <span className="mt-2.5 text-xs leading-snug tracking-wide text-champagne-soft/90">
                On-Site
                <br />
                Management
              </span>
            </div>

            <div className="flex flex-col items-center pl-3 text-center">
              <FiStar size={23} className="text-[#e8c27a]" aria-hidden />
              <span className="mt-2.5 text-xs leading-snug tracking-wide text-champagne-soft/90">
                Custom
                <br />
                Experiences
              </span>
            </div>
          </div>

          {/* Dual CTA Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={primaryCta.href}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#dfba74] via-[#edd093] to-[#d6ae63] px-6 py-3.5 text-sm font-medium text-[#1c0f1f] shadow-[0_10px_28px_-6px_rgba(232,194,122,0.45)] transition duration-300 hover:brightness-105"
            >
              <span>{primaryCta.label}</span>
              <FiArrowRight
                size={16}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href={secondaryCta.href}
              className="inline-flex items-center gap-2.5 rounded-lg border border-champagne/40 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-champagne-soft transition duration-300 hover:border-champagne hover:bg-white/[0.08] hover:text-white"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#e8c27a]/80 text-[#e8c27a]">
                <FiPlay size={10} className="ml-0.5 fill-current" aria-hidden />
              </span>
              <span>{secondaryCta.label}</span>
            </Link>
          </div>
        </div>

        {/* RIGHT COLUMN: TALL ARCH PHOTO + FLOATING CLOCHE BADGE + SWEEPING GOLD ORBIT */}
        <div className="relative mx-auto w-full max-w-[500px] lg:col-span-6 lg:max-w-none">
          <div className="relative mx-auto flex justify-center">
            {/* Ambient Gold Back Glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute top-10 h-80 w-80 rounded-full bg-[#e8c27a]/15 blur-3xl"
            />

            {/* Main Tall Arch Frame */}
            <div className="relative z-10 h-[430px] w-[290px] overflow-hidden rounded-t-full border-2 border-[#e8c27a]/85 bg-[#2a122e] shadow-[0_25px_65px_rgba(0,0,0,0.75)] sm:h-[500px] sm:w-[345px] lg:h-[530px] lg:w-[365px]">
              <SafeImage
                src="/service.webp"
                alt={alt}
                className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a0b1d]/35 via-transparent to-transparent"
              />
            </div>

            {/* Floating Circular Gold Cloche Medallion on Upper-Right */}
            <div
              aria-hidden
              className="absolute right-2 top-24 z-30 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#e8c27a] bg-[#230e28] shadow-[0_12px_30px_rgba(0,0,0,0.65)] sm:right-6 sm:top-28 sm:h-24 sm:w-24 lg:right-8"
            >
              <FiBell size={34} className="text-[#e8c27a]" />
            </div>

            {/* Sweeping Luminous Gold Orbital Curves */}
            <svg
              aria-hidden
              viewBox="0 0 540 520"
              fill="none"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
            >
              <path
                d="M140 24C295 -12 455 82 478 245C496 375 395 475 235 485C110 492 38 415 58 310"
                stroke="url(#servicesArcThin)"
                strokeWidth="1.25"
              />
              <path
                d="M462 195C496 295 435 425 275 468C145 502 42 448 32 365"
                stroke="url(#servicesArcGlow)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient
                  id="servicesArcThin"
                  x1="140"
                  y1="24"
                  x2="235"
                  y2="485"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#f7dfa8" stopOpacity="0.85" />
                  <stop offset="0.55" stopColor="#e8c27a" stopOpacity="0.35" />
                  <stop offset="1" stopColor="#e8c27a" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient
                  id="servicesArcGlow"
                  x1="462"
                  y1="195"
                  x2="32"
                  y2="365"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#e8c27a" stopOpacity="0.2" />
                  <stop offset="0.35" stopColor="#ffe7b3" stopOpacity="0.95" />
                  <stop offset="0.75" stopColor="#e8c27a" stopOpacity="0.85" />
                  <stop offset="1" stopColor="#e8c27a" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>

      {/* BOTTOM CHICAGO SKYLINE & FLOWING WAVE RIBBON */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
        <div className="container-x relative">
          <svg
            viewBox="0 0 460 110"
            fill="none"
            className="mb-1 ml-2 w-[260px] opacity-85 sm:ml-14 sm:w-[360px]"
          >
            <g
              stroke="url(#servicesSkylineGold)"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 98H42V84H54V72H68V98" />
              <path d="M74 98V64H92V76H104V52H122V98" />
              <path d="M128 98V46H146V58H156V38H172V98" />
              <path d="M180 98V26H188V14H194V3M200 14V3M194 14H204V26H212V98" />
              <line x1="188" y1="26" x2="188" y2="98" />
              <line x1="204" y1="26" x2="204" y2="98" />
              <path d="M220 98V48H238V34H254V98" />
              <path d="M262 98L268 38H282L288 98" />
              <line x1="271" y1="38" x2="271" y2="26" />
              <line x1="279" y1="38" x2="279" y2="26" />
              <path d="M294 98V58H314V68H328V52H344V98" />
              <path d="M350 98V74H372V82H395V90H435" />
            </g>
            <defs>
              <linearGradient
                id="servicesSkylineGold"
                x1="10"
                y1="50"
                x2="435"
                y2="50"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#e8c27a" stopOpacity="0.15" />
                <stop offset="0.45" stopColor="#f5d99b" stopOpacity="0.95" />
                <stop offset="1" stopColor="#e8c27a" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <svg
          viewBox="0 0 1440 110"
          fill="none"
          preserveAspectRatio="none"
          className="h-16 w-full sm:h-24"
        >
          <path
            d="M0 62C190 42 360 98 640 94C950 89 1220 35 1440 14V110H0V62Z"
            fill="#230d28"
            fillOpacity="0.85"
          />
          <path
            d="M0 62C190 42 360 98 640 94C950 89 1220 35 1440 14"
            stroke="url(#servicesWaveGold)"
            strokeWidth="1.6"
          />
          <path
            d="M0 84C310 108 660 58 1020 76C1220 86 1350 68 1440 58V110H0V84Z"
            fill="#150818"
          />
          <defs>
            <linearGradient
              id="servicesWaveGold"
              x1="0"
              y1="55"
              x2="1440"
              y2="55"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#e8c27a" stopOpacity="0.25" />
              <stop offset="0.25" stopColor="#ffe5ad" stopOpacity="0.95" />
              <stop offset="0.7" stopColor="#e8c27a" stopOpacity="0.85" />
              <stop offset="1" stopColor="#e8c27a" stopOpacity="0.15" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <main className="overflow-x-clip bg-pearl">
      {/* 1. SERVICES HERO */}
      <ServicesHero
        eyebrow="OUR EVENT SERVICES"
        titleTop="Everything your event"
        titleBottomPrefix="needs, "
        titleAccent="under one roof"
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
      <section id="services-list" className="section relative scroll-mt-28">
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