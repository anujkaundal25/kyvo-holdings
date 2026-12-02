import Link from 'next/link';
import { FiTarget, FiEye, FiHeart, FiShield, FiUsers, FiMail, FiPhone, FiArrowUpRight, FiCalendar, FiArrowRight } from 'react-icons/fi';
import { IoDiamondOutline } from 'react-icons/io5';
import Arch from '@/components/others/Arch';
import SectionHeading from '@/components/others/SectionHeading';
import HeadingText from '@/components/others/HeadingText';
import SectionBadge from '@/components/others/SectionBadge';
import CTASection from '@/components/home/CTASection';
import { img, process, site } from '@/lib/data';

export const metadata = {
  title: 'About Us',
  description: 'Meet Kyvo Holdings LLC, a Chicago event planning company focused on thoughtful planning, honest budgets and flawless execution.',
};

const values = [
  {
    num: '01',
    icon: FiHeart,
    title: 'Care',
    text: 'We treat your event as if it were our own family celebration, honoring every personal nuance.',
  },
  {
    num: '02',
    icon: FiShield,
    title: 'Reliability',
    text: 'We show up prepared, communicate transparently, and keep every commitment on schedule.',
  },
  {
    num: '03',
    icon: FiUsers,
    title: 'Collaboration',
    text: 'Your vision leads the way. We bring architectural structure, taste, and vetted partners.',
  },
];

function AboutHero({
  eyebrow = 'Chicago event atelier',
  titleTop = 'Planners who treat',
  titleAccent = 'every event as personal',
  text = 'Kyvo Holdings LLC helps Chicago hosts turn ideas into events that feel polished, welcoming and entirely their own.',
  primaryImage,
  secondaryImage,
  primaryAlt = 'Candlelit wedding table centerpiece with vibrant florals',
  secondaryAlt = 'Tented outdoor reception with warm string lights',
  ctaLabel = 'Get to Know Us',
  ctaHref = '#who-we-are',
}) {
  return (
    <section className="relative overflow-hidden bg-[#1a0b1d] pt-28 pb-24 text-champagne-soft sm:pt-36 sm:pb-32">
      {/* Ambient Radial Plums & Warm Champagne Glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 72% 45%, rgba(122, 46, 86, 0.38) 0%, rgba(26, 11, 29, 0) 55%),
            radial-gradient(circle at 18% 35%, rgba(74, 25, 58, 0.45) 0%, rgba(26, 11, 29, 0) 60%),
            linear-gradient(180deg, #1c0f1f 0%, #160919 100%)
          `,
        }}
      />

      {/* Decorative Large Swooping Ring Behind Arches */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 hidden h-[640px] w-[640px] -translate-y-1/2 rounded-full border border-champagne/20 bg-gradient-to-tr from-[#4b1d3f]/40 via-transparent to-transparent lg:block"
      />

      <div className="container-x relative z-10 grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* LEFT CONTENT COLUMN */}
        <div className="lg:col-span-6">
          <div className="mb-1">
            <SectionBadge dark>{eyebrow}</SectionBadge>
          </div>

          {/* Two-Tone Serif Headline + Brush Swoosh */}
          <h1 className="mt-6 font-display text-4xl leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.65rem]">
            <span className="block font-normal">{titleTop}</span>
            <span className="relative mt-1 inline-block italic font-normal text-[#e8c27a]">
              {titleAccent}
              {/* Tapered Gold Brush Swoosh under "personal" */}
              <svg
                aria-hidden
                viewBox="0 0 260 18"
                fill="none"
                className="absolute -bottom-3 right-0 w-[58%] text-[#e8c27a]"
              >
                <path
                  d="M4 13.5C68 5.5 174 3.5 256 8.5C186 9.5 84 12 4 13.5Z"
                  fill="url(#goldSwoosh)"
                />
                <defs>
                  <linearGradient id="goldSwoosh" x1="4" y1="9" x2="256" y2="9" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#e8c27a" stopOpacity="0.2" />
                    <stop offset="0.45" stopColor="#f5d99b" />
                    <stop offset="1" stopColor="#e8c27a" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>

          {/* Lead Paragraph */}
          <p className="mt-8 max-w-xl text-base leading-relaxed text-champagne-soft/80 sm:text-lg">
            {text}
          </p>

          {/* 3 Feature Pillars with Vertical Dividers */}
          <div className="mt-9 grid grid-cols-1 gap-5 border-y border-white/10 py-5 sm:grid-cols-3 sm:gap-0 sm:border-y-0 sm:py-0">
            <div className="flex items-center gap-3.5 sm:pr-5">
              <FiCalendar className="shrink-0 text-[#e8c27a]" size={22} aria-hidden />
              <span className="text-xs leading-snug tracking-wide text-champagne-soft/90 sm:text-sm">
                Thoughtful
                <br />
                Planning
              </span>
            </div>

            <div className="flex items-center gap-3.5 sm:border-x sm:border-white/15 sm:px-5">
              <FiUsers className="shrink-0 text-[#e8c27a]" size={22} aria-hidden />
              <span className="text-xs leading-snug tracking-wide text-champagne-soft/90 sm:text-sm">
                Personalized
                <br />
                Experiences
              </span>
            </div>

            <div className="flex items-center gap-3.5 sm:pl-5">
              <IoDiamondOutline className="shrink-0 text-[#e8c27a]" size={22} aria-hidden />
              <span className="text-xs leading-snug tracking-wide text-champagne-soft/90 sm:text-sm">
                Polished
                <br />
                Execution
              </span>
            </div>
          </div>

          {/* Gold Pill CTA Button */}
          <div className="mt-10">
            <Link
              href={ctaHref}
              className="group inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-[#dfba74] via-[#edd093] to-[#d6ae63] px-7 py-3.5 text-sm font-medium text-[#1c0f1f] shadow-[0_10px_30px_-8px_rgba(232,194,122,0.45)] transition duration-300 hover:brightness-105"
            >
              <span>{ctaLabel}</span>
              <FiArrowRight
                size={16}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* RIGHT DUAL-ARCH SHOWCASE */}
        <div className="relative mx-auto w-full max-w-[520px] lg:col-span-6 lg:max-w-none">
          <div className="relative mx-auto flex items-end justify-center lg:justify-end">
            {/* Offset Outer Gold Wireframe Arch */}
            <div
              aria-hidden
              className="pointer-events-none absolute -top-4 right-12 hidden h-[470px] w-[320px] rounded-t-full border border-[#e8c27a]/45 sm:block lg:right-20 lg:h-[510px] lg:w-[345px]"
            />

            {/* Main Left Tall Arch */}
            <div className="relative z-10 h-[420px] w-[280px] overflow-hidden rounded-t-full border-2 border-[#e8c27a]/80 bg-[#2a122e] shadow-[0_25px_60px_rgba(0,0,0,0.65)] sm:h-[470px] sm:w-[320px] lg:mr-20 lg:h-[510px] lg:w-[345px]">
              <img
                src={primaryImage}
                alt={primaryAlt}
                className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
              />
              {/* Subtle inner warm vignette */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a0b1d]/40 via-transparent to-transparent"
              />
            </div>

            {/* Secondary Overlapping Right Arch */}
            {secondaryImage && (
              <div className="relative z-20 -ml-16 mb-2 h-[260px] w-[175px] overflow-hidden rounded-t-full border-2 border-[#e8c27a]/80 bg-[#2a122e] shadow-[0_20px_50px_rgba(0,0,0,0.75)] sm:-ml-20 sm:h-[310px] sm:w-[210px] lg:absolute lg:bottom-4 lg:right-0 lg:ml-0 lg:h-[330px] lg:w-[220px]">
                <img
                  src={secondaryImage}
                  alt={secondaryAlt}
                  className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* BOTTOM CHICAGO SKYLINE LINE ART + LAYERED WAVES */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
        {/* Chicago Skyline Vector (Anchored Bottom-Left above wave) */}
        <div className="container-x relative">
          <svg
            viewBox="0 0 460 110"
            fill="none"
            className="mb-3 ml-4 w-[280px] opacity-80 sm:ml-20 sm:w-[380px]"
          >
            <g stroke="url(#skylineGold)" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
              {/* Left low-rises */}
              <path d="M10 98H42V84H54V72H68V98" />
              <path d="M74 98V64H92V76H104V52H122V98" />
              {/* Mid towers */}
              <path d="M128 98V46H146V58H156V38H172V98" />
              {/* Willis (Sears) Tower */}
              <path d="M180 98V26H188V14H194V3M200 14V3M194 14H204V26H212V98" />
              <line x1="188" y1="26" x2="188" y2="98" />
              <line x1="204" y1="26" x2="204" y2="98" />
              {/* Right high-rises & John Hancock style taper */}
              <path d="M220 98V48H238V34H254V98" />
              <path d="M262 98L268 38H282L288 98" />
              <line x1="271" y1="38" x2="271" y2="26" />
              <line x1="279" y1="38" x2="279" y2="26" />
              <path d="M294 98V58H314V68H328V52H344V98" />
              <path d="M350 98V74H372V82H395V90H435" />
            </g>
            {/* Horizon glow line */}
            <line x1="0" y1="98" x2="450" y2="98" stroke="url(#skylineGold)" strokeWidth="1" />
            <defs>
              <linearGradient id="skylineGold" x1="10" y1="50" x2="435" y2="50" gradientUnits="userSpaceOnUse">
                <stop stopColor="#e8c27a" stopOpacity="0.15" />
                <stop offset="0.45" stopColor="#f5d99b" stopOpacity="0.9" />
                <stop offset="1" stopColor="#e8c27a" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Flowing Silk Wave Ribbons */}
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="h-16 w-full sm:h-24"
        >
          {/* Back wave */}
          <path
            d="M0 78C260 32 480 95 790 88C1100 81 1290 25 1440 12V120H0V78Z"
            fill="#240e29"
            fillOpacity="0.85"
          />
          {/* Gold rim highlight along wave crest */}
          <path
            d="M0 78C260 32 480 95 790 88C1100 81 1290 25 1440 12"
            stroke="url(#waveGold)"
            strokeWidth="1.5"
          />
          {/* Foreground wave transition */}
          <path
            d="M0 95C340 115 640 52 990 76C1210 91 1350 72 1440 62V120H0V95Z"
            fill="#160919"
          />
          <defs>
            <linearGradient id="waveGold" x1="0" y1="60" x2="1440" y2="60" gradientUnits="userSpaceOnUse">
              <stop stopColor="#e8c27a" stopOpacity="0.1" />
              <stop offset="0.22" stopColor="#f5d99b" stopOpacity="0.85" />
              <stop offset="0.65" stopColor="#e8c27a" stopOpacity="0.95" />
              <stop offset="1" stopColor="#e8c27a" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="overflow-x-hidden selection:bg-claret selection:text-champagne-soft">
      {/* 1. HERO */}
      <AboutHero primaryImage={img.about} secondaryImage={img.aboutB} />

      {/* 2. EDITORIAL STORY & ARCH VISUAL */}
      <section id="who-we-are" className="section relative">
        <div className="container-x grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6 lg:pr-6">
            <div className="mt-4">
              <SectionHeading badge="Chicago event atelier" title="Who we are" />
            </div>

            <div className="mt-8 space-y-6 text-lg leading-relaxed text-plum/90">
              <p className="first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:leading-none first-letter:text-claret-deep">
                Kyvo Holdings LLC is an event planning and management company based in Chicago, Illinois. We design and run weddings, corporate events, private parties and celebrations of every size.
              </p>
              <p>
                Our approach is simple: understand what the occasion means to you, build a plan that fits your budget, and manage the details with calm precision. You get one dedicated contact and a team that anticipates problems before guests ever notice them.
              </p>
            </div>

            {/* Subtle Signature Highlights */}
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-plum/15 pt-8">
              <div>
                <p className="font-display text-3xl text-claret-deep">Single-Point</p>
                <p className="mt-1 text-sm tracking-wide text-plum/75">Dedicated lead oversight from day one</p>
              </div>
              <div>
                <p className="font-display text-3xl text-claret-deep">Chicago-Rooted</p>
                <p className="mt-1 text-sm tracking-wide text-plum/75">Curated local venues & trusted vendors</p>
              </div>
            </div>
          </div>

          {/* Right Architectural Image Frame */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-md">
              {/* Decorative Offset Arch Outline */}
              <div
                aria-hidden
                className="absolute -right-4 -top-4 h-full w-full rounded-t-full border border-brass/40 sm:-right-6 sm:-top-6"
              />
              <Arch
                src={img.about}
                alt="Floral ceremony arch at a wedding"
                className="relative z-10 aspect-[4/5] w-full shadow-xl"
              />
              {/* Floating Editorial Caption Pill */}
              <div className="relative z-20 -mt-8 ml-auto mr-4 max-w-[230px] border border-champagne/40 bg-claret-deep px-5 py-4 text-champagne-soft shadow-lg sm:-mr-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-champagne">Our Philosophy</p>
                <p className="mt-1 font-display text-base italic leading-snug">
                  “Calm precision behind every unforgettable gathering.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MISSION & VISION (LUXURY DOUBLE-FRAMED CARDS) */}
      <section className="section relative bg-claret-deep text-champagne-soft">
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-champagne/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <SectionBadge dark>Purpose & direction</SectionBadge>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl">
                <HeadingText text="Guided by intention" dark />
              </h2>
            </div>
            <p className="max-w-md text-sm text-champagne-soft/70">
              Every timeline, floor plan, and vendor contract is anchored in two core commitments.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
            {[
              {
                icon: FiTarget,
                label: '01 / Purpose',
                title: 'Our mission',
                text: 'To plan and deliver memorable events with honesty, creativity and care, so every client feels supported and every guest feels welcome.',
              },
              {
                icon: FiEye,
                label: '02 / Horizon',
                title: 'Our vision',
                text: 'To become the Chicago event partner people call first for the moments that matter, known for taste, trust and a calm, well-run day.',
              },
            ].map(({ icon: Icon, label, title, text }) => (
              <div
                key={title}
                className="group relative border border-champagne/25 bg-white/[0.02] p-8 transition-colors duration-300 hover:border-champagne/50 sm:p-12"
              >
                {/* Inner hairline frame */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-2 border border-champagne/10 transition-colors duration-300 group-hover:border-champagne/25"
                />

                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-champagne/30 text-champagne transition-transform duration-300 group-hover:scale-105">
                    <Icon size={22} aria-hidden />
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-champagne/60">{label}</span>
                </div>

                <h3 className="mt-8 font-display text-3xl"><HeadingText text={title} dark /></h3>
                <div className="mt-4 h-px w-12 bg-champagne/40 transition-all duration-300 group-hover:w-20" />
                <p className="mt-5 text-lg leading-relaxed text-champagne-soft/80">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONNECTED EDITORIAL PROCESS */}
      <section className="section">
        <div className="container-x">
          <div className="max-w-2xl">
            <div className="mt-2">
              <SectionHeading
                badge="How we work"
                title="Our professional approach"
                text="Good events are built on process. This is how we work from the first call to the final cleanup."
              />
            </div>
          </div>

          <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {/* Desktop connecting hairline */}
            <div
              aria-hidden
              className="absolute left-0 right-0 top-5 hidden h-px bg-brass/30 lg:block"
            />

            {process.map((p, i) => (
              <li key={p.title} className="group relative flex flex-col">
                {/* Step Node */}
                <div className="relative z-10 flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brass bg-white font-display text-sm font-medium text-claret-deep transition-colors duration-300 group-hover:bg-claret-deep group-hover:text-champagne">
                    0{i + 1}
                  </span>
                  <span className="text-xs uppercase tracking-[0.2em] text-plum/60">Phase {i + 1}</span>
                </div>

                <div className="mt-6 border-l border-brass/25 pl-5 lg:border-l-0 lg:pl-0">
                  <h3 className="font-display text-2xl"><HeadingText text={p.title} /></h3>
                  <p className="mt-3 leading-relaxed text-plum/85">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. VALUES (ARCHED TOP CARDS) */}
      <section className="section bg-mist/60">
        <div className="container-x">
          <div className="text-center">
            <div className="mt-2">
              <SectionHeading badge="Our standards" align="center" title="What we value" />
            </div>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {values.map(({ num, icon: Icon, title, text }) => (
              <div
                key={title}
                className="group relative flex flex-col items-center border border-plum/10 bg-white px-8 pb-10 pt-12 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-md"
              >
                <span className="absolute right-6 top-5 font-display text-sm italic text-plum/40">
                  {num}
                </span>

                {/* Arch-shaped Icon Medallion */}
                <span className="flex h-16 w-14 items-center justify-center rounded-t-full border border-champagne/40 bg-claret text-champagne transition-transform duration-300 group-hover:scale-105">
                  <Icon size={22} aria-hidden />
                </span>

                <h3 className="mt-6 font-display text-2xl"><HeadingText text={title} /></h3>
                <div className="my-3 h-px w-8 bg-brass/50" />
                <p className="leading-relaxed text-plum/85">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONCIERGE CONTACT CARD */}
      <section className="section">
        <div className="container-x">
          <div className="relative mx-auto max-w-4xl bg-claret-deep p-3 shadow-xl sm:p-5">
            {/* Engraved Invitation Border */}
            <div className="relative border border-champagne/30 px-6 py-12 text-center sm:px-14 sm:py-16">
              {/* Decorative Corner Flourishes */}
              <span aria-hidden className="absolute left-2 top-2 h-3 w-3 border-l border-t border-champagne/60" />
              <span aria-hidden className="absolute right-2 top-2 h-3 w-3 border-r border-t border-champagne/60" />
              <span aria-hidden className="absolute bottom-2 left-2 h-3 w-3 border-b border-l border-champagne/60" />
              <span aria-hidden className="absolute bottom-2 right-2 h-3 w-3 border-b border-r border-champagne/60" />

              <SectionBadge dark>Direct leadership</SectionBadge>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">
                <HeadingText text="Meet your point of contact" dark />
              </h2>

              <div className="mx-auto my-5 h-px w-16 bg-champagne/40" />

              <p className="font-display text-2xl italic text-champagne sm:text-3xl">
                {site.contactPerson}
              </p>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-champagne-soft/80">
                Kevin personally leads client conversations at Kyvo Holdings, so you always know who is looking after your event—from initial budgeting to final toast.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                <a
                  href={site.phoneHref}
                  className="group inline-flex w-full items-center justify-center gap-2.5 border border-champagne/40 bg-white/[0.04] px-6 py-3.5 text-sm tracking-wide text-champagne-soft transition hover:border-champagne hover:bg-champagne hover:text-claret-deep sm:w-auto"
                >
                  <FiPhone aria-hidden className="text-champagne transition group-hover:text-claret-deep" />
                  <span>{site.phone}</span>
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex w-full items-center justify-center gap-2.5 border border-champagne/40 bg-white/[0.04] px-6 py-3.5 text-sm tracking-wide text-champagne-soft transition hover:border-champagne hover:bg-champagne hover:text-claret-deep sm:w-auto"
                >
                  <FiMail aria-hidden className="text-champagne transition group-hover:text-claret-deep" />
                  <span className="break-all">{site.email}</span>
                  <FiArrowUpRight aria-hidden className="opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <CTASection title="Let us plan something worth remembering" />
    </div>
  );
}