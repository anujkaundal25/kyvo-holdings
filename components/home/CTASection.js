import Link from 'next/link';
import { FiPhone, FiArrowRight, FiClock } from 'react-icons/fi';
import SafeImage from '@/components/others/SafeImage';
import HeadingText from '@/components/others/HeadingText';
import SectionBadge from '@/components/others/SectionBadge';
import { img, site } from '@/lib/data';

export default function CTASection({
  badge = 'Your next celebration',
  title = 'Tell us what you are celebrating',
  text = 'Share a few details and we will reply with ideas, availability and a clear next step.',
}) {
  return (
    <section className="relative isolate overflow-hidden bg-white py-20 text-champagne-soft sm:py-28 border-b-[5px] border-white">
      {/* Background Photography */}
      <SafeImage
        src={img.cta}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35 transition-transform duration-1000"
      />

      {/* Rich Radial Claret & Deep Ink Vignette */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(circle at 75% 30%, rgba(122, 46, 86, 0.45) 0%, rgba(22, 9, 25, 0.85) 60%),
            linear-gradient(180deg, rgba(22, 9, 25, 0.92) 0%, rgba(28, 15, 31, 0.88) 50%, rgba(18, 7, 20, 0.98) 100%)
          `,
        }}
      />

      {/* Top Gold Hairline Border */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent"
      />

      <div className="container-x relative z-10">
        {/* ENGRAVED INVITATION PANEL */}
        <div className="relative mx-auto max-w-5xl border border-champagne/30 bg-[#1a0b1d]/75 p-2.5 shadow-[0_30px_70px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-4">
          {/* Inner Hairline Frame */}
          <div className="relative border border-champagne/15 px-6 py-12 sm:px-14 sm:py-16 lg:px-16">
            {/* Decorative Gold Corner Flourishes */}
            <span aria-hidden className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 border-l border-t border-champagne/70" />
            <span aria-hidden className="pointer-events-none absolute right-2.5 top-2.5 h-3.5 w-3.5 border-r border-t border-champagne/70" />
            <span aria-hidden className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b border-l border-champagne/70" />
            <span aria-hidden className="pointer-events-none absolute bottom-2.5 right-2.5 h-3.5 w-3.5 border-b border-r border-champagne/70" />

            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              {/* LEFT: INVITATION COPY & ACTIONS */}
              <div className="lg:col-span-8">
                <div className="mb-5">
                  <SectionBadge dark>{badge}</SectionBadge>
                </div>

                <h2 className="max-w-2xl text-3xl leading-[1.15] sm:text-4xl lg:text-5xl">
                  <HeadingText text={title} dark />
                </h2>

                <div className="mt-5 h-px w-16 bg-champagne/45" />

                <p className="mt-5 max-w-xl text-base leading-relaxed text-champagne-soft/80 sm:text-lg">
                  {text}
                </p>

                {/* Action Buttons */}
                <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Link
                    href="/contact"
                    className="btn-gold group inline-flex items-center justify-center gap-2.5"
                  >
                    <span>Request a free consultation</span>
                    <FiArrowRight
                      size={16}
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>

                  <a
                    href={site.phoneHref}
                    className="btn-outline-light inline-flex items-center justify-center gap-2.5"
                  >
                    <FiPhone aria-hidden className="text-champagne" />
                    <span>Call {site.phone}</span>
                  </a>
                </div>
              </div>

              {/* RIGHT: ARCHED CONCIERGE SEAL CARD */}
              <div className="lg:col-span-4">
                <div className="mx-auto flex max-w-xs flex-col items-center rounded-t-full border border-champagne/30 bg-white/[0.03] px-6 pb-8 pt-10 text-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-t-full border border-champagne/60 bg-claret-deep font-display text-xl text-champagne">
                    K
                  </span>

                  <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.24em] text-champagne">
                    Chicago Concierge
                  </p>

                  <p className="mt-2 font-display text-xl italic text-champagne-soft">
                    Direct, personal attention
                  </p>

                  <div className="my-4 h-px w-10 bg-champagne/30" />

                  <p className="text-xs leading-relaxed text-champagne-soft/75">
                    Every inquiry is reviewed personally by {site.contactPerson || 'our lead planner'}—never an automated queue.
                  </p>

                  <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] tracking-wide text-champagne/90">
                    <FiClock size={12} aria-hidden />
                    <span>Replies within 1 business day</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SUBTLE BOTTOM CHICAGO SKYLINE HORIZON LINE */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center opacity-45">
        <svg viewBox="0 0 600 75" fill="none" className="w-[360px] sm:w-[520px]">
          <g stroke="url(#ctaSkylineGold)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 72H75V58H92V48H110V72" />
            <path d="M118 72V42H140V52H154V32H176V72" />
            <path d="M184 72V28H206V38H218V22H238V72" />
            {/* Willis Tower */}
            <path d="M248 72V18H257V9H264V2M271 9V2M264 9H276V18H285V72" />
            {/* Right Towers */}
            <path d="M295 72V30H316V20H334V72" />
            <path d="M344 72L350 24H366L372 72" />
            <path d="M380 72V40H402V50H418V36H438V72" />
            <path d="M446 72V54H475V62H510V72H580" />
          </g>
          <defs>
            <linearGradient id="ctaSkylineGold" x1="20" y1="40" x2="580" y2="40" gradientUnits="userSpaceOnUse">
              <stop stopColor="#e8c27a" stopOpacity="0" />
              <stop offset="0.5" stopColor="#f5d99b" stopOpacity="0.85" />
              <stop offset="1" stopColor="#e8c27a" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}