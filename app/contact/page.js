import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiUser,
  FiClock,
  FiCalendar,
  FiMessageSquare,
  FiArrowRight,
  FiArrowUpRight,
} from 'react-icons/fi';
import ContactForm from '@/components/others/ContactForm';
import SafeImage from '@/components/others/SafeImage';
import HeadingText from '@/components/others/HeadingText';
import SectionBadge from '@/components/others/SectionBadge';
import { img, site } from '@/lib/data';

export const metadata = {
  title: 'Contact Us',
  description:
    'Contact Kyvo Holdings LLC in Chicago, IL to plan your wedding, corporate event, party or celebration. Call +1 312-221-3613 or send a message.',
};

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`;

function ContactHero({ image, alt }) {
  return (
    <section className="relative overflow-hidden bg-[#1a0b1d] pt-28 pb-28 text-champagne-soft sm:pt-36 sm:pb-32">
      {/* Deep Plum & Radial Claret Background Lighting */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 72% 45%, rgba(132, 46, 88, 0.42) 0%, rgba(26, 11, 29, 0) 56%),
            radial-gradient(circle at 20% 32%, rgba(78, 24, 58, 0.48) 0%, rgba(26, 11, 29, 0) 60%),
            linear-gradient(180deg, #1c0f1f 0%, #150818 100%)
          `,
        }}
      />

      {/* Sculpted Plum Curve Behind Arch */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[18%] top-28 hidden h-[520px] w-[420px] rounded-full bg-[#38163c]/45 blur-xl lg:block"
      />

      <div className="container-x relative z-10 grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-5">
          {/* Eyebrow with Flanking Gold Lines */}
          <div className="flex items-center gap-3.5">
            <span className="h-px w-8 bg-champagne/60" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#e8c27a] sm:text-xs">
              GET IN TOUCH
            </span>
            <span className="h-px w-8 bg-champagne/60" />
          </div>

          {/* Two-Tone Serif Headline + Tapered Gold Underline */}
          <h1 className="mt-6 font-display text-4xl leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
            <span className="block font-normal">Let us talk about</span>
            <span className="relative mt-1 inline-block italic font-normal text-[#e8c27a]">
              your event
              {/* Tapered Gold Brush Swoosh */}
              <svg
                aria-hidden
                viewBox="0 0 280 18"
                fill="none"
                className="mx-auto mt-2 w-[88%] text-[#e8c27a]"
              >
                <path
                  d="M2 12C82 3.5 198 3.5 278 12C198 8.5 82 8.5 2 12Z"
                  fill="url(#contactSwoosh)"
                />
                <defs>
                  <linearGradient
                    id="contactSwoosh"
                    x1="2"
                    y1="8"
                    x2="278"
                    y2="8"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stopColor="#e8c27a" stopOpacity="0.1" />
                    <stop offset="0.5" stopColor="#ffe7b3" />
                    <stop offset="1" stopColor="#e8c27a" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-md text-base leading-relaxed text-champagne-soft/80 sm:text-lg">
            Send a message or call. We will reply within one business day with ideas and next steps.
          </p>

          {/* Dual CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#inquiry-form"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#dfba74] via-[#edd093] to-[#d6ae63] px-6 py-3.5 text-sm font-medium text-[#1c0f1f] shadow-[0_10px_28px_-6px_rgba(232,194,122,0.45)] transition duration-300 hover:brightness-105"
            >
              <FiCalendar size={16} aria-hidden />
              <span>Plan a Consultation</span>
              <FiArrowRight
                size={16}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#inquiry-form"
              className="inline-flex items-center gap-2.5 rounded-lg border border-champagne/40 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-champagne-soft transition duration-300 hover:border-champagne hover:bg-white/[0.08] hover:text-white"
            >
              <FiMessageSquare size={16} className="text-[#e8c27a]" aria-hidden />
              <span>Send a Message</span>
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: ARCH SHOWCASE + BOTANICAL ACCENT + FLOATING CONTACT PILLS */}
        <div className="relative mx-auto w-full max-w-[600px] lg:col-span-7 lg:max-w-none">
          <div className="relative mx-auto flex flex-col items-center lg:flex-row lg:items-center lg:justify-end">
            {/* Botanical Olive Leaf Accent on Left Edge of Arch */}
            <svg
              aria-hidden
              viewBox="0 0 110 220"
              fill="none"
              className="pointer-events-none absolute -left-2 bottom-16 z-30 hidden w-24 opacity-85 sm:block lg:left-6"
            >
              <path
                d="M78 210C68 152 58 92 42 24"
                stroke="#9a8b56"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M58 145C36 136 22 118 26 98C44 106 56 124 58 145Z"
                fill="#736a42"
                fillOpacity="0.85"
              />
              <path
                d="M66 172C42 170 24 156 22 138C42 140 58 152 66 172Z"
                fill="#8a7d4e"
                fillOpacity="0.8"
              />
              <path
                d="M50 105C30 94 18 76 24 56C40 66 50 84 50 105Z"
                fill="#68603c"
                fillOpacity="0.85"
              />
              <path
                d="M44 65C28 52 22 36 30 18C42 30 48 46 44 65Z"
                fill="#8f8354"
                fillOpacity="0.8"
              />
              <path
                d="M55 122C74 110 88 92 86 72C70 82 58 100 55 122Z"
                fill="#5c5435"
                fillOpacity="0.75"
              />
            </svg>

            {/* Main Tall Arch Frame */}
            <div className="relative z-10 h-[430px] w-[290px] overflow-hidden rounded-t-full border-2 border-[#e8c27a]/90 bg-[#2a122e] shadow-[0_25px_65px_rgba(0,0,0,0.75)] sm:h-[500px] sm:w-[345px] lg:mr-36 lg:h-[520px] lg:w-[360px]">
              <SafeImage
                src={image}
                alt={alt}
                className="h-full w-full object-cover object-center transition duration-700 hover:scale-105"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a0b1d]/30 via-transparent to-transparent"
              />
            </div>

            {/* Sweeping Luminous Gold Orbital Curves */}
            <svg
              aria-hidden
              viewBox="0 0 620 520"
              fill="none"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
            >
              {/* Sweeping Left-to-Bottom Gold Arc */}
              <path
                d="M115 265C28 335 45 435 195 455C345 475 510 395 615 345"
                stroke="url(#contactArcGlow)"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Right Crest Gold Glow Behind Contact Pills */}
              <path
                d="M415 110C485 52 565 72 595 140"
                stroke="url(#contactTopGlow)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient
                  id="contactArcGlow"
                  x1="45"
                  y1="380"
                  x2="615"
                  y2="345"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#e8c27a" stopOpacity="0.3" />
                  <stop offset="0.35" stopColor="#ffe7b3" stopOpacity="0.95" />
                  <stop offset="0.75" stopColor="#e8c27a" stopOpacity="0.9" />
                  <stop offset="1" stopColor="#e8c27a" stopOpacity="0.25" />
                </linearGradient>
                <linearGradient
                  id="contactTopGlow"
                  x1="415"
                  y1="110"
                  x2="595"
                  y2="140"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#e8c27a" stopOpacity="0.1" />
                  <stop offset="0.5" stopColor="#ffe7b3" stopOpacity="0.95" />
                  <stop offset="1" stopColor="#e8c27a" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>

            {/* Right Stacked Glassmorphic Contact Pills */}
            <div className="relative z-30 mt-6 flex w-full max-w-xs flex-col gap-3.5 lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:w-[255px] lg:-translate-y-1/2">
              {/* Phone Pill */}
              <a
                href={site.phoneHref}
                className="group flex items-center gap-3.5 rounded-xl border border-[#e8c27a]/45 bg-[#230e28]/90 px-4 py-3.5 shadow-[0_14px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition duration-300 hover:-translate-x-1 hover:border-[#e8c27a]"
                style={{ transform: 'perspective(800px) rotateY(-8deg)' }}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e8c27a]/60 bg-white/[0.04] text-[#e8c27a] transition group-hover:bg-[#e8c27a] group-hover:text-[#1c0f1f]">
                  <FiPhone size={15} aria-hidden />
                </span>
                <span className="text-xs font-medium tracking-wide text-champagne-soft group-hover:text-white sm:text-sm">
                  {site.phone}
                </span>
              </a>

              {/* Email Pill */}
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-3.5 rounded-xl border border-[#e8c27a]/45 bg-[#230e28]/90 px-4 py-3.5 shadow-[0_14px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition duration-300 hover:-translate-x-1 hover:border-[#e8c27a]"
                style={{ transform: 'perspective(800px) rotateY(-8deg)' }}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e8c27a]/60 bg-white/[0.04] text-[#e8c27a] transition group-hover:bg-[#e8c27a] group-hover:text-[#1c0f1f]">
                  <FiMail size={15} aria-hidden />
                </span>
                <span className="truncate text-xs tracking-wide text-champagne-soft group-hover:text-white">
                  {site.email}
                </span>
              </a>

              {/* Address Pill */}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3.5 rounded-xl border border-[#e8c27a]/45 bg-[#230e28]/90 px-4 py-3.5 shadow-[0_14px_30px_rgba(0,0,0,0.55)] backdrop-blur-md transition duration-300 hover:-translate-x-1 hover:border-[#e8c27a]"
                style={{ transform: 'perspective(800px) rotateY(-8deg)' }}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e8c27a]/60 bg-white/[0.04] text-[#e8c27a] transition group-hover:bg-[#e8c27a] group-hover:text-[#1c0f1f]">
                  <FiMapPin size={15} aria-hidden />
                </span>
                <span className="text-xs leading-snug tracking-wide text-champagne-soft group-hover:text-white">
                  {site.street}
                  <br />
                  {site.cityLine}
                </span>
              </a>
            </div>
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
              stroke="url(#contactSkylineGold)"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 98H42V84H54V72H68V98" />
              <path d="M74 98V64H92V76H104V52H122V98" />
              <path d="M128 98V46H146V58H156V38H172V98" />
              {/* Willis Tower */}
              <path d="M180 98V26H188V14H194V3M200 14V3M194 14H204V26H212V98" />
              <line x1="188" y1="26" x2="188" y2="98" />
              <line x1="204" y1="26" x2="204" y2="98" />
              {/* Right Towers */}
              <path d="M220 98V48H238V34H254V98" />
              <path d="M262 98L268 38H282L288 98" />
              <line x1="271" y1="38" x2="271" y2="26" />
              <line x1="279" y1="38" x2="279" y2="26" />
              <path d="M294 98V58H314V68H328V52H344V98" />
              <path d="M350 98V74H372V82H395V90H435" />
            </g>
            <defs>
              <linearGradient
                id="contactSkylineGold"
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
            stroke="url(#contactWaveGold)"
            strokeWidth="1.6"
          />
          <path
            d="M0 84C310 108 660 58 1020 76C1220 86 1350 68 1440 58V110H0V84Z"
            fill="#150818"
          />
          <defs>
            <linearGradient
              id="contactWaveGold"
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

export default function ContactPage({ searchParams }) {
  const selectedService =
    typeof searchParams?.service === 'string' ? searchParams.service : '';

  const details = [
    { icon: FiUser, label: 'Contact person', value: site.contactPerson },
    {
      icon: FiMapPin,
      label: 'Address',
      value: `${site.street}, ${site.cityLine}`,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`,
    },
    { icon: FiPhone, label: 'Phone', value: site.phone, href: site.phoneHref },
    { icon: FiMail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: FiClock, label: 'Response time', value: 'Within one business day' },
  ];

  return (
    <main className="overflow-x-clip bg-pearl">
      {/* 1. CONTACT HERO */}
      <ContactHero
        image={img.pageHero.contact}
        alt="Outdoor wedding ceremony aisle lined with lush florals"
      />

      {/* 2. EDITORIAL CONTACT DETAILS & INQUIRY FORM */}
      <section id="inquiry-form" className="section relative scroll-mt-24">
        {/* Faint Ambient Champagne Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-28 h-96 w-96 rounded-full bg-champagne/20 blur-3xl"
        />

        <div className="container-x relative z-10 grid items-start gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
          {/* LEFT: CONCIERGE CONTACT DIRECTORY */}
          <div>
            <div className="mb-4">
              <SectionBadge>Get in touch</SectionBadge>
            </div>
            <h2 className="text-3xl sm:text-4xl">
              <HeadingText text="Contact details" />
            </h2>
            <p className="mt-4 leading-relaxed text-plum/85">
              Reach out directly by phone or email, or share your event details using our inquiry form.
            </p>

            {/* Structured Contact Card List */}
            <ul className="mt-8 divide-y divide-plum/15 border-y border-plum/15">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li
                  key={label}
                  className="group flex items-start gap-4 py-5 transition-colors duration-300 hover:bg-white/60 sm:px-2"
                >
                  <span className="flex h-12 w-11 shrink-0 items-center justify-center rounded-t-full border border-brass/40 bg-claret-deep text-champagne transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Icon size={18} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-brass">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 break-all font-display text-lg text-claret-deep transition hover:text-brass sm:text-xl"
                      >
                        <span>{value}</span>
                        <FiArrowUpRight size={14} className="shrink-0 opacity-65" aria-hidden />
                      </a>
                    ) : (
                      <p className="mt-1 font-display text-lg text-claret-deep sm:text-xl">
                        {value}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            {/* Direct Concierge Note */}
            <div className="mt-8 border border-brass/30 bg-white/85 p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-brass">
                Personal Consultation
              </p>
              <p className="mt-2 font-display text-lg italic text-claret-deep">
                “Every great celebration starts with a relaxed, honest conversation.”
              </p>
              <p className="mt-1.5 text-xs text-plum/75">
                — {site.contactPerson}, Kyvo Holdings LLC
              </p>
            </div>
          </div>

          {/* RIGHT: FRAMED INQUIRY FORM */}
          <div className="relative border border-brass/30 bg-white p-2 shadow-[0_24px_55px_-15px_rgba(28,15,31,0.14)] sm:p-3">
            <div className="border border-plum/10 p-6 sm:p-10">
              <div className="mb-6 border-b border-plum/10 pb-5">
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                  Event Inquiry
                </span>
                <h3 className="mt-1 font-display text-2xl text-claret-deep sm:text-3xl">
                  Tell us about your occasion
                </h3>
              </div>
              <ContactForm selectedService={selectedService} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. ARCHITECTURAL GOOGLE MAPS SECTION */}
      <section className="pb-20 sm:pb-28">
        <div className="container-x">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-plum/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3">
                <SectionBadge>Visit us</SectionBadge>
              </div>
              <h2 className="text-3xl sm:text-4xl">
                <HeadingText text="Find us in Chicago" />
              </h2>
            </div>
            <p className="font-display text-base italic text-plum/80">
              {site.street}, {site.cityLine}
            </p>
          </div>

          {/* Double-Bordered Map Frame */}
          <div className="border border-brass/35 bg-white p-2 shadow-[0_20px_50px_-15px_rgba(28,15,31,0.18)] sm:p-3">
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
        </div>
      </section>
    </main>
  );
}