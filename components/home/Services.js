import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import SectionHeading from '@/components/others/SectionHeading';
import ServiceCard from '@/components/others/ServiceCard';
import { services } from '@/lib/data';

export default function Services() {
  return (
    <section id="services" className="section relative scroll-mt-28 overflow-hidden bg-mist/60">
      {/* Subtle Top & Bottom Architectural Hairlines */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/35 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brass/35 to-transparent" />

      {/* Faint Ambient Radial Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-champagne/20 blur-3xl"
      />

      <div className="container-x relative z-10">
        {/* TOP EDITORIAL HEADER */}
        <div className="flex flex-col justify-between gap-8 border-b border-plum/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionHeading
              badge="Our services"
              title="Services for every kind of occasion"
              text="Choose a complete plan or the support you need most. Each service is shaped around your guests, your venue and your budget."
            />
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-plum/60">
              01 — 0{services.length} Curated Offerings
            </span>
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 border border-claret/30 bg-white/80 px-6 py-3 text-sm font-medium text-claret-deep transition-all duration-300 hover:border-claret-deep hover:bg-claret-deep hover:text-champagne-soft"
            >
              <span>Explore all services</span>
              <FiArrowRight
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* STAGGERED ARCHITECTURAL SERVICE GRID */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:pb-6">
          {services.map((service, index) => (
            <div
              key={service.slug}
              id={service.slug}
              className={`group relative transition-transform duration-500 ${
                index % 3 === 1 ? 'lg:translate-y-6' : ''
              }`}
            >
              {/* Subtle Floating Index Tag Above Card */}
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="font-display text-sm italic text-brass">
                  0{index + 1}.
                </span>
                <span className="h-px flex-1 mx-3 bg-plum/10 transition-colors duration-300 group-hover:bg-brass/40" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-plum/50">
                  Kyvo Atelier
                </span>
              </div>

              {/* Card Wrapper with Subtle Hover Lift & Brass Frame Accent */}
              <div className="relative h-full transition-all duration-300 group-hover:-translate-y-1">
                <ServiceCard service={service} />
              </div>
            </div>
          ))}
        </div>

        {/* BOTTOM BESPOKE CONCIERGE CALLOUT STRIP */}
        <div className="mt-16 border border-brass/30 bg-white/85 p-6 backdrop-blur-sm sm:mt-20 sm:px-10 sm:py-7">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4 sm:items-center">
              <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-t-full border border-brass/50 bg-claret-deep font-display text-sm text-champagne sm:flex">
                K
              </span>
              <div>
                <p className="font-display text-xl text-claret-deep">
                  Not sure which level of support fits your event?
                </p>
                <p className="mt-0.5 text-sm text-plum/80">
                  We tailor custom proposals around your timeline, venue, and guest list.
                </p>
              </div>
            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-2 border-b border-claret-deep pb-1 text-sm font-medium text-claret-deep transition-colors hover:border-brass hover:text-brass"
            >
              <span>Request a custom quote</span>
              <FiArrowUpRight
                aria-hidden
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}