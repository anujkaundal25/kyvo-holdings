import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import HeadingText from '@/components/others/HeadingText';
import SectionHeading from '@/components/others/SectionHeading';
import { reasons } from '@/lib/data';

export default function WhyChooseUs() {
  return (
    <section className="section relative overflow-hidden bg-claret-deep text-champagne-soft">
      {/* Ambient Radial Plum & Warm Champagne Lighting */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 82% 18%, rgba(232, 194, 122, 0.12) 0%, rgba(26, 11, 29, 0) 50%),
            radial-gradient(circle at 14% 85%, rgba(122, 46, 86, 0.32) 0%, rgba(26, 11, 29, 0) 55%)
          `,
        }}
      />

      {/* Subtle Top & Bottom Gold Hairlines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-champagne/35 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-champagne/35 to-transparent"
      />

      <div className="container-x relative z-10">
        {/* TOP EDITORIAL HEADER */}
        <div className="flex flex-col justify-between gap-8 border-b border-champagne/15 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionHeading
              badge="Why Kyvo"
              dark
              title="Why clients choose Kyvo Holdings"
              text="Planning an event is a lot to carry. Here is how we make it lighter."
            />
          </div>

          {/* Right Editorial Callout Pill */}
          <div className="flex items-center gap-4 border border-champagne/20 bg-white/[0.03] px-5 py-3.5 backdrop-blur-sm">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-t-full border border-champagne/50 font-display text-sm text-champagne">
              K
            </span>
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-champagne">
                The Kyvo Standard
              </p>
              <p className="font-display text-sm italic text-champagne-soft/85">
                Calm oversight • Honest budgets
              </p>
            </div>
          </div>
        </div>

        {/* ARCHITECTURAL ENGRAVED CARDS GRID */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group relative flex flex-col justify-between border border-champagne/20 bg-white/[0.02] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-champagne/55 hover:bg-white/[0.045] sm:p-9"
            >
              {/* Inner Hairline Frame */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-2 border border-champagne/5 transition-colors duration-500 group-hover:border-champagne/20"
              />

              {/* Subtle Corner Accent */}
              <span
                aria-hidden
                className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-champagne/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div>
                {/* Top Index Row */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-champagne/30 font-display text-xs tracking-wider text-champagne transition-colors duration-300 group-hover:border-champagne group-hover:bg-champagne group-hover:text-claret-deep">
                    0{index + 1}
                  </span>

                  <span className="font-display text-4xl italic leading-none text-champagne/[0.08] transition-colors duration-300 group-hover:text-champagne/15">
                    0{index + 1}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-7 text-2xl leading-snug">
                  <HeadingText text={reason.title} dark />
                </h3>

                {/* Expanding Gold Divider */}
                <div className="mt-4 h-px w-10 bg-champagne/45 transition-all duration-500 group-hover:w-20 group-hover:bg-champagne" />

                {/* Description */}
                <p className="mt-5 leading-relaxed text-champagne-soft/75 transition-colors duration-300 group-hover:text-champagne-soft/90">
                  {reason.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM SIGNATURE ASSURANCE BAR */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-champagne/15 pt-8 text-sm text-champagne-soft/75 sm:flex-row sm:items-center">
          <p className="font-display text-lg italic text-champagne-soft/90">
            “Every detail accounted for—so you can be fully present as a host.”
          </p>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-champagne transition-colors hover:text-white"
          >
            <span>Start a conversation</span>
            <FiArrowUpRight
              size={15}
              aria-hidden
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}