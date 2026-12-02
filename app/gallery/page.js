'use client';

import { useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiImage } from 'react-icons/fi';
import { GiLinkedRings } from 'react-icons/gi';
import { BsBuilding } from 'react-icons/bs';
import { RiDrinks2Line } from 'react-icons/ri';
import { LuPartyPopper } from 'react-icons/lu';

const DEFAULT_SLIDES = [
  {
    src: '/images/gallery-tent.jpg',
    alt: 'Tented candlelit reception with string lights and floral centerpieces',
    caption: 'Tented Evening Reception',
  },
  {
    src: '/images/gallery-florals.jpg',
    alt: 'Candlelit wedding table centerpiece with vibrant florals',
    caption: 'Candlelit Floral Table',
  },
  {
    src: '/images/gallery-confetti.jpg',
    alt: 'Evening party celebration with confetti and dynamic lighting',
    caption: 'Late-Night Celebration',
  },
  {
    src: '/images/gallery-banquet.jpg',
    alt: 'Grand banquet room prepared for an event',
    caption: 'Ballroom & Banquet Styling',
  },
  {
    src: '/images/gallery-gala.jpg',
    alt: 'Corporate gala dinner with warm ambient lighting',
    caption: 'Corporate Gala Evening',
  },
  {
    src: '/images/gallery-cocktail.jpg',
    alt: 'Cocktail reception setup with glassware and warm glow',
    caption: 'Cocktail Hour & Lounge',
  },
  {
    src: '/images/gallery-arch.jpg',
    alt: 'Floral ceremony arch for a wedding celebration',
    caption: 'Ceremony Floral Arch',
  },
];

export default function GalleryHero({
  eyebrow = 'THE GALLERY',
  titleTop = 'A Visual Journey',
  titleBottomPrefix = 'Through ',
  titleAccent = 'Our Events',
  text = 'Explore a collection of unforgettable celebrations, from elegant weddings to dynamic corporate events.',
  ctaLabel = 'Explore the Gallery',
  ctaHref = '#portfolio-grid',
  slides = [],
}) {
  const items =
    slides && slides.length > 0
      ? slides.map((s, idx) => ({
          src: s.src,
          alt: s.caption || s.alt || `Event highlight ${idx + 1}`,
          caption: s.caption || s.cat || `Event ${idx + 1}`,
        }))
      : DEFAULT_SLIDES;

  const [activeIndex, setActiveIndex] = useState(0);
  const total = items.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const getItem = (offset) => items[(activeIndex + offset + total) % total];

  const farLeft = getItem(-2);
  const nearLeft = getItem(-1);
  const center = getItem(0);
  const nearRight = getItem(1);
  const farRight = getItem(2);

  return (
    <section className="relative overflow-hidden bg-[#19091c] pt-28 pb-24 text-champagne-soft sm:pt-36 sm:pb-28">
      {/* Deep Plum & Radial Claret Stage Lighting */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 72% 48%, rgba(138, 48, 92, 0.36) 0%, rgba(25, 9, 28, 0) 58%),
            radial-gradient(circle at 22% 35%, rgba(78, 22, 56, 0.45) 0%, rgba(25, 9, 28, 0) 60%),
            linear-gradient(180deg, #1b0b1e 0%, #140717 100%)
          `,
        }}
      />

      {/* Left & Right Draped Burgundy Stage Curtains */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-8 top-0 z-20 hidden h-full w-32 opacity-75 sm:block lg:w-44"
        style={{
          background: `
            repeating-linear-gradient(
              90deg,
              rgba(46, 11, 28, 0.92) 0px,
              rgba(104, 26, 58, 0.78) 14px,
              rgba(31, 7, 19, 0.96) 28px
            )
          `,
          clipPath: 'polygon(0 0, 100% 0, 68% 100%, 0 100%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 top-0 z-20 hidden h-full w-32 opacity-75 sm:block lg:w-44"
        style={{
          background: `
            repeating-linear-gradient(
              90deg,
              rgba(31, 7, 19, 0.96) 0px,
              rgba(104, 26, 58, 0.78) 14px,
              rgba(46, 11, 28, 0.92) 28px
            )
          `,
          clipPath: 'polygon(32% 0, 100% 0, 100% 100%, 0 100%)',
        }}
      />

      <div className="container-x relative z-10 grid items-center gap-14 lg:grid-cols-12 lg:gap-6">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-5">
          {/* Eyebrow with Flanking Gold Lines */}
          <div className="flex items-center gap-3.5">
            <span className="h-px w-8 bg-champagne/60" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#e8c27a] sm:text-xs">
              {eyebrow}
            </span>
            <span className="h-px w-8 bg-champagne/60" />
          </div>

          {/* Display Serif Headline + Italic Gold Accent */}
          <h1 className="mt-6 font-display text-4xl leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
            <span className="block font-normal">{titleTop}</span>
            <span className="mt-1 block font-normal">
              {titleBottomPrefix}
              <span className="italic text-[#e8c27a]">{titleAccent}</span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-md text-base leading-relaxed text-champagne-soft/80">
            {text}
          </p>

          {/* 4 Circular Icon Category Pills */}
          <div className="mt-8 grid max-w-md grid-cols-4 border-t border-white/10 pt-6 sm:border-t-0 sm:pt-0">
            <div className="flex flex-col items-center pr-2 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e8c27a]/55 bg-[#260f2a]/70 text-[#e8c27a]">
                <GiLinkedRings size={20} aria-hidden />
              </span>
              <span className="mt-2.5 text-xs text-champagne-soft/90">Weddings</span>
            </div>

            <div className="flex flex-col items-center border-l border-white/15 px-2 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e8c27a]/55 bg-[#260f2a]/70 text-[#e8c27a]">
                <BsBuilding size={18} aria-hidden />
              </span>
              <span className="mt-2.5 text-xs text-champagne-soft/90">Corporate</span>
            </div>

            <div className="flex flex-col items-center border-l border-white/15 px-2 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e8c27a]/55 bg-[#260f2a]/70 text-[#e8c27a]">
                <RiDrinks2Line size={19} aria-hidden />
              </span>
              <span className="mt-2.5 text-xs text-champagne-soft/90">Parties</span>
            </div>

            <div className="flex flex-col items-center border-l border-white/15 pl-2 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e8c27a]/55 bg-[#260f2a]/70 text-[#e8c27a]">
                <LuPartyPopper size={19} aria-hidden />
              </span>
              <span className="mt-2.5 text-xs text-champagne-soft/90">Celebrations</span>
            </div>
          </div>

          {/* Gold CTA Button */}
          <div className="mt-9">
            <a
              href={ctaHref}
              className="group inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-[#dfba74] via-[#edd093] to-[#d6ae63] px-6 py-3.5 text-sm font-medium text-[#1c0f1f] shadow-[0_10px_28px_-6px_rgba(232,194,122,0.45)] transition duration-300 hover:brightness-105"
            >
              <FiImage size={16} aria-hidden />
              <span>{ctaLabel}</span>
              <FiArrowRight
                size={16}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: 3D STAGE CAROUSEL + GLOWING GOLD RING + CONTROLS */}
        <div className="relative lg:col-span-7">
          <div className="relative mx-auto flex max-w-[680px] flex-col items-center">
            {/* Stage Platform & Cards Container */}
            <div className="relative flex h-[380px] w-full items-center justify-center sm:h-[430px]">
              {/* Glowing Elliptical Gold Stage Ring */}
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-1 h-28 w-[92%] max-w-[580px] rounded-[100%] border-2 border-[#f3d494]/90 shadow-[0_0_35px_rgba(232,194,122,0.45),inset_0_0_24px_rgba(232,194,122,0.25)]"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(168, 72, 118, 0.22) 0%, rgba(25, 9, 28, 0.05) 70%)',
                }}
              />

              {/* Floor Reflection Glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-8 h-24 w-[82%] max-w-[520px] rounded-[100%] bg-[#e8c27a]/10 blur-xl"
              />

              {/* Far Left Depth Card */}
              <button
                type="button"
                onClick={prev}
                aria-label={`View ${farLeft.caption}`}
                className="absolute left-1 bottom-12 z-10 hidden h-[210px] w-[110px] -translate-x-2 scale-90 overflow-hidden rounded-xl border border-[#e8c27a]/45 bg-[#260f2a] opacity-55 shadow-2xl transition duration-500 hover:opacity-80 sm:block"
              >
                <img
                  src={farLeft.src}
                  alt={farLeft.alt}
                  className="h-full w-full object-cover"
                />
              </button>

              {/* Near Left Angled Card */}
              <button
                type="button"
                onClick={prev}
                aria-label={`View ${nearLeft.caption}`}
                className="group/card relative z-20 -mr-5 mb-4 h-[250px] w-[135px] overflow-hidden rounded-2xl border-2 border-[#e8c27a]/80 bg-[#260f2a] opacity-90 shadow-[0_18px_40px_rgba(0,0,0,0.75)] transition duration-500 hover:opacity-100 sm:-mr-6 sm:h-[305px] sm:w-[175px]"
                style={{
                  transform: 'perspective(900px) rotateY(16deg)',
                }}
              >
                <img
                  src={nearLeft.src}
                  alt={nearLeft.alt}
                  className="h-full w-full object-cover transition duration-700 group-hover/card:scale-105"
                />
              </button>

              {/* Center Hero Spotlight Card */}
              <div className="relative z-30 h-[310px] w-[205px] overflow-hidden rounded-2xl border-2 border-[#f7dfa8] bg-[#260f2a] shadow-[0_0_40px_rgba(232,194,122,0.28),0_28px_60px_rgba(0,0,0,0.85)] transition-all duration-500 sm:h-[370px] sm:w-[270px]">
                <img
                  src={center.src}
                  alt={center.alt}
                  className="h-full w-full object-cover transition duration-700"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#19091c]/55 via-transparent to-transparent"
                />
              </div>

              {/* Near Right Angled Card */}
              <button
                type="button"
                onClick={next}
                aria-label={`View ${nearRight.caption}`}
                className="group/card relative z-20 -ml-5 mb-4 h-[250px] w-[135px] overflow-hidden rounded-2xl border-2 border-[#e8c27a]/80 bg-[#260f2a] opacity-90 shadow-[0_18px_40px_rgba(0,0,0,0.75)] transition duration-500 hover:opacity-100 sm:-ml-6 sm:h-[305px] sm:w-[175px]"
                style={{
                  transform: 'perspective(900px) rotateY(-16deg)',
                }}
              >
                <img
                  src={nearRight.src}
                  alt={nearRight.alt}
                  className="h-full w-full object-cover transition duration-700 group-hover/card:scale-105"
                />
              </button>

              {/* Far Right Depth Card */}
              <button
                type="button"
                onClick={next}
                aria-label={`View ${farRight.caption}`}
                className="absolute right-1 bottom-12 z-10 hidden h-[210px] w-[110px] translate-x-2 scale-90 overflow-hidden rounded-xl border border-[#e8c27a]/45 bg-[#260f2a] opacity-55 shadow-2xl transition duration-500 hover:opacity-80 sm:block"
              >
                <img
                  src={farRight.src}
                  alt={farRight.alt}
                  className="h-full w-full object-cover"
                />
              </button>
            </div>

            {/* Carousel Controls & Pagination Dots Below Stage */}
            <div className="relative z-30 mt-6 flex items-center justify-center gap-6">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous gallery highlight"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e8c27a]/55 bg-[#230d28]/80 text-[#e8c27a] transition hover:border-[#e8c27a] hover:bg-[#e8c27a] hover:text-[#1c0f1f]"
              >
                <FiArrowLeft size={15} aria-hidden />
              </button>

              <div className="flex items-center gap-2" role="tablist" aria-label="Gallery slides">
                {items.map((slide, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={`${slide.caption}-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        active
                          ? 'w-2.5 bg-[#e8c27a] shadow-[0_0_8px_rgba(232,194,122,0.8)]'
                          : 'w-2 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Next gallery highlight"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e8c27a]/55 bg-[#230d28]/80 text-[#e8c27a] transition hover:border-[#e8c27a] hover:bg-[#e8c27a] hover:text-[#1c0f1f]"
              >
                <FiArrowRight size={15} aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM FLOWING WAVE RIBBON */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          preserveAspectRatio="none"
          className="h-14 w-full sm:h-20"
        >
          <path
            d="M0 76C220 45 430 92 740 72C1050 52 1270 18 1440 8V100H0V76Z"
            fill="#280e2d"
            fillOpacity="0.8"
          />
          <path
            d="M0 76C220 45 430 92 740 72C1050 52 1270 18 1440 8"
            stroke="url(#galleryWaveGold)"
            strokeWidth="1.4"
          />
          <path
            d="M0 88C340 104 680 65 1040 78C1240 85 1360 72 1440 66V100H0V88Z"
            fill="#140717"
          />
          <defs>
            <linearGradient
              id="galleryWaveGold"
              x1="0"
              y1="45"
              x2="1440"
              y2="45"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#e8c27a" stopOpacity="0.45" />
              <stop offset="0.35" stopColor="#f5d99b" stopOpacity="0.85" />
              <stop offset="0.75" stopColor="#e8c27a" stopOpacity="0.4" />
              <stop offset="1" stopColor="#e8c27a" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}