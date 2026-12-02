import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import HeadingText from '@/components/others/HeadingText';
import SectionHeading from '@/components/others/SectionHeading';
import { process } from '@/lib/data';

export default function ProcessSection() {
  return (
    <section className="section relative overflow-hidden bg-pearl">
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 h-80 w-[640px] -translate-x-1/2 rounded-full bg-champagne/20 blur-3xl"
      />

      <div className="container-x relative z-10">
        {/* CENTERED EDITORIAL HEADER */}
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading
            badge="Our process"
            align="center"
            title="How we work with you"
            text="A clear path from first conversation to event day."
          />
        </div>

        {/* CONNECTED 4-STEP ARCHITECTURAL TIMELINE */}
        <div className="relative mt-16">
          {/* Horizontal Connecting Brass Line (Desktop) */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-[12%] right-[12%] top-7 hidden h-px bg-gradient-to-r from-brass/20 via-brass/60 to-brass/20 md:block"
          />

          <ol className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-6 lg:gap-8">
            {process.map((step, index) => (
              <li
                key={step.title}
                className="group relative flex flex-col items-center text-center"
              >
                {/* Arched Medallion with Outer Brass Halo */}
                <div className="relative z-10 flex h-14 w-12 items-center justify-center rounded-t-full border border-brass/50 bg-pearl p-1 transition-transform duration-500 group-hover:-translate-y-1">
                  <span className="flex h-full w-full items-center justify-center rounded-t-full bg-claret-deep font-display text-base tracking-wider text-champagne transition-colors duration-300 group-hover:bg-brass group-hover:text-white">
                    0{index + 1}
                  </span>
                </div>

                {/* Phase Label */}
                <span className="mt-4 text-[10px] font-medium uppercase tracking-[0.24em] text-brass">
                  Phase 0{index + 1}
                </span>

                {/* Step Card Container */}
                <div className="relative mt-3 flex w-full flex-1 flex-col justify-between border border-plum/10 bg-white/85 px-6 py-7 shadow-[0_12px_35px_-15px_rgba(28,15,31,0.12)] transition-all duration-500 group-hover:border-brass/45 group-hover:bg-white group-hover:shadow-[0_20px_45px_-15px_rgba(28,15,31,0.2)]">
                  {/* Subtle Watermark Numeral */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-3 top-2 select-none font-display text-4xl italic text-claret-deep/[0.05]"
                  >
                    0{index + 1}
                  </span>

                  <div>
                    <h3 className="text-xl leading-snug sm:text-2xl">
                      <HeadingText text={step.title} />
                    </h3>

                    {/* Expanding Center Gold Divider */}
                    <div className="mx-auto my-3.5 h-px w-8 bg-brass/40 transition-all duration-500 group-hover:w-16 group-hover:bg-brass" />

                    <p className="text-sm leading-relaxed text-plum/85 sm:text-base">
                      {step.text}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* BOTTOM TIMELINE CTA STRIP */}
        <div className="mt-14 flex flex-col items-center justify-center gap-4 text-center sm:flex-row sm:gap-6">
          <p className="font-display text-lg italic text-plum">
            Ready to begin Phase 01?
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2.5 border border-claret-deep bg-claret-deep px-6 py-3 text-sm font-medium text-champagne-soft transition-all duration-300 hover:bg-transparent hover:text-claret-deep"
          >
            <span>Book your initial consultation</span>
            <FiArrowRight
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}