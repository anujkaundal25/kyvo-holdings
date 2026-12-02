import Link from 'next/link';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';
import Arch from '@/components/others/Arch';
import SafeImage from '@/components/others/SafeImage';
import SectionHeading from '@/components/others/SectionHeading';
import { img } from '@/lib/data';

const highlights = [
  {
    num: '01',
    title: 'Every Occasion',
    text: 'Weddings, corporate events, private parties and celebrations',
  },
  {
    num: '02',
    title: 'Flexible Scope',
    text: 'Full planning, partial planning or day-of management',
  },
  {
    num: '03',
    title: 'Complete Clarity',
    text: 'Transparent budgets and one dedicated point of contact',
  },
];

export default function AboutUs() {
  return (
    <section className="section relative overflow-hidden bg-pearl">
      {/* Subtle Oversized Editorial Monogram Watermark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-display text-[22rem] leading-none text-claret-deep/[0.03]"
      >
        K
      </span>

      <div className="container-x relative z-10 grid items-center gap-16 lg:grid-cols-12 lg:gap-14">
        {/* LEFT: ARCHITECTURAL COLLAGE */}
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:mx-0 lg:max-w-none">
          <div className="relative mx-auto max-w-[390px] lg:mx-0">
            {/* Offset Outer Brass Arch Wireframe */}
            <div
              aria-hidden
              className="pointer-events-none absolute -left-4 -top-4 h-full w-full rounded-t-full border border-brass/45 sm:-left-6 sm:-top-6"
            />

            {/* Primary Arch Photo */}
            <Arch
              src="/about1.webp"
              alt="Ceremony arch decorated with flowers"
              className="relative z-10 aspect-[3/4] w-full shadow-[0_24px_50px_-15px_rgba(28,15,31,0.22)]"
            />

            {/* Top-Right Floating Editorial Stamp */}
            <div className="absolute -right-3 top-8 z-20 hidden border border-champagne/40 bg-claret-deep px-4 py-3 text-center text-champagne-soft shadow-lg sm:block lg:-right-8">
              <p className="text-[10px] uppercase tracking-[0.24em] text-champagne">Chicago</p>
              <p className="mt-0.5 font-display text-sm italic">Event Atelier</p>
            </div>

            {/* Bottom-Right Mat-Framed Secondary Photo */}
            <div className="absolute -bottom-8 -right-4 z-20 hidden w-44 border border-brass/30 bg-white p-2 shadow-[0_18px_40px_-10px_rgba(28,15,31,0.25)] transition-transform duration-500 hover:-translate-y-1 sm:block lg:-right-10 lg:w-48">
              <SafeImage
                src="/about2.webp"
                alt="Guests enjoying a celebration dinner"
                className="aspect-square w-full object-cover"
              />
              <p className="pt-2 text-center font-display text-xs italic text-plum/80">
                Crafted with calm precision
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT: EDITORIAL NARRATIVE & NUMBERED PILLARS */}
        <div className="lg:col-span-7 lg:pl-6">
          <SectionHeading
            badge="Our story"
            title="Your vision, organised and brought to life"
            text="Kyvo Holdings LLC is a Chicago event planning company built on a simple idea: a great event should feel effortless to host. We listen first, plan carefully and stay beside you from the first call to the final goodbye."
          />

          {/* Structured Editorial Pillars */}
          <ul className="mt-9 divide-y divide-plum/15 border-y border-plum/15">
            {highlights.map(({ num, title, text }) => (
              <li
                key={text}
                className="group flex items-start gap-4 py-4 transition-colors duration-300 hover:bg-white/60 sm:items-center sm:px-3"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brass/50 font-display text-xs font-medium text-claret-deep transition-colors duration-300 group-hover:border-claret-deep group-hover:bg-claret-deep group-hover:text-champagne sm:mt-0">
                  {num}
                </span>

                <div className="flex-1">
                  <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-brass">
                    {title}
                  </span>
                  <span className="mt-0.5 block text-base text-plum">{text}</span>
                </div>

                <FiCheck
                  className="mt-1 shrink-0 text-brass/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-claret-deep sm:mt-0"
                  aria-hidden
                />
              </li>
            ))}
          </ul>

          {/* Action Row with Subtle Secondary Cue */}
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link href="/about" className="btn-claret group inline-flex items-center gap-2.5">
              <span>About Kyvo Holdings</span>
              <FiArrowUpRight
                size={16}
                aria-hidden
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <div className="border-l border-plum/20 pl-5">
              <p className="font-display text-lg italic text-claret-deep">One dedicated contact</p>
              <p className="text-xs tracking-wide text-plum/70">From first call to final toast</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}