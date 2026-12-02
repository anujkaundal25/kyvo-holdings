import Link from 'next/link';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import SafeImage from '@/components/others/SafeImage';
import SectionHeading from '@/components/others/SectionHeading';
import { galleryItems } from '@/lib/data';

export default function GalleryPreview() {
  const featured = [galleryItems[6], galleryItems[4], galleryItems[1], galleryItems[2]];

  return (
    <section className="section relative overflow-hidden bg-pearl">
      {/* Subtle Top Hairline Divider */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass/35 to-transparent"
      />

      {/* Ambient Champagne Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-12 h-96 w-96 rounded-full bg-champagne/20 blur-3xl"
      />

      <div className="container-x relative z-10">
        {/* EDITORIAL HEADER */}
        <div className="flex flex-col justify-between gap-8 border-b border-plum/15 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <SectionHeading
              badge="Our work"
              title="A look at our events"
              text="Moments from weddings, private dinners, and corporate gatherings across Chicago."
            />
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-plum/60">
              Selected Portfolio • Chicago
            </span>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-3 border border-claret/30 bg-white/80 px-6 py-3 text-sm font-medium text-claret-deep transition-all duration-300 hover:border-claret-deep hover:bg-claret-deep hover:text-champagne-soft"
            >
              <span>Explore full gallery</span>
              <FiArrowRight
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* CURATED EXHIBITION GRID */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {featured.map((item, index) => {
            const isStaggered = index % 2 === 1;
            const isArched = index % 2 === 0;

            return (
              <Link
                key={item.id}
                href="/gallery"
                className={`group relative block ${isStaggered ? 'lg:mt-12' : ''}`}
              >
                {/* Top Editorial Plate Index */}
                <div className="mb-2.5 flex items-center justify-between px-1">
                  <span className="font-display text-xs italic text-brass">
                    Plate 0{index + 1}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-plum/55">
                    {item.cat}
                  </span>
                </div>

                {/* Image Frame (Alternating Arch & Classic Portrait) */}
                <div
                  className={`relative overflow-hidden border border-brass/30 bg-claret-deep shadow-[0_20px_45px_-15px_rgba(28,15,31,0.22)] transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-brass group-hover:shadow-[0_28px_55px_-15px_rgba(28,15,31,0.32)] ${
                    isArched ? 'rounded-t-full' : 'rounded-sm'
                  }`}
                >
                  <SafeImage
                    src={item.src}
                    alt={item.caption}
                    className="aspect-[3/4] w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  {/* Inner Champagne Hairline Border */}
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute inset-2.5 border border-champagne/25 transition-colors duration-500 group-hover:border-champagne/60 ${
                      isArched ? 'rounded-t-full' : ''
                    }`}
                  />

                  {/* Top-Right Hover Arrow Badge */}
                  <span className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-champagne/40 bg-ink/60 text-champagne opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <FiArrowUpRight size={15} aria-hidden />
                  </span>

                  {/* Rich Bottom Editorial Caption Overlay */}
                  <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-ink/95 via-ink/65 to-transparent p-5 pt-14 text-white">
                    <span className="inline-block border-b border-champagne/50 pb-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-champagne">
                      {item.cat}
                    </span>
                    {item.caption && (
                      <p className="mt-2 line-clamp-2 font-display text-base leading-snug text-champagne-soft/95">
                        {item.caption}
                      </p>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}