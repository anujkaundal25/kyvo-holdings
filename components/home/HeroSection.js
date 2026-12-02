
import Link from "next/link";
import {
  FiArrowRight,
  FiImage,
} from "react-icons/fi";
import { GiLinkedRings } from "react-icons/gi";
import { BsBuilding } from "react-icons/bs";
import { LuPartyPopper } from "react-icons/lu";
import SectionBadge from '@/components/others/SectionBadge';

export default function HeroSection() {
  const images = {
    left: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&q=90",
    center: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900&q=90",
    right: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=90",
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#190817] text-white">

      {/* BACKGROUND LIGHTING */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 78% 42%, rgba(125,38,83,.40), transparent 48%),
            radial-gradient(ellipse at 15% 35%, rgba(87,28,65,.42), transparent 50%),
            linear-gradient(135deg,#1c0b19 0%,#210d21 50%,#160715 100%)
          `,
        }}
      />

      {/* HERO CONTENT */}
      <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-12 px-5 pb-32 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-2 lg:gap-8 lg:px-12 lg:pb-36">

        {/* LEFT CONTENT */}
        <div className="relative z-20 max-w-[650px]">

          {/* EYEBROW */}
          <div className="mb-7">
            <SectionBadge dark>Event planning in Chicago</SectionBadge>
          </div>

          {/* HEADING */}
          <h1 className="font-display text-[42px] font-normal leading-[1.13] tracking-[-1.5px] text-white sm:text-5xl lg:text-[58px] xl:text-[64px]">
            Gatherings people talk about
            <br />

            long after the{" "}
            <span className="relative inline-block italic text-[#e8c27a]">
              last toast

              <svg
                viewBox="0 0 240 16"
                className="absolute -bottom-3 left-0 w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 13C66 4.5 168 3 237 9.5"
                  stroke="#e8c27a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-9 max-w-[570px] text-base leading-8 text-[#e4d5dd]/85 sm:text-lg">
            Kyvo Holdings plans weddings, corporate events, private parties
            and celebrations, handling every detail so you can enjoy your
            own event.
          </p>

          {/* BUTTONS */}
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-lg bg-gradient-to-r from-[#e8c27a] via-[#f5dda5] to-[#dfb76b] px-7 py-4 text-sm font-semibold text-[#211020] shadow-[0_10px_30px_rgba(232,194,122,.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(232,194,122,.4)]"
            >
              Plan your event

              <FiArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-3 rounded-lg border border-[#e8c27a]/70 bg-white/[0.03] px-7 py-4 text-sm font-medium text-white transition duration-300 hover:bg-[#e8c27a]/10"
            >
              <FiImage size={18} className="text-[#e8c27a]" />
              View our gallery
            </Link>
          </div>

          {/* EVENT CATEGORIES */}
          <div className="mt-12 grid max-w-[580px] grid-cols-3 border-t border-white/10 pt-7">

            <div className="flex flex-col items-center text-center">
              <GiLinkedRings size={30} className="text-[#e8c27a]" />

              <span className="mt-3 text-xs text-[#f0e6ed] sm:text-sm">
                Weddings
              </span>
            </div>

            <div className="flex flex-col items-center border-x border-white/20 text-center">
              <BsBuilding size={29} className="text-[#e8c27a]" />

              <span className="mt-3 text-xs text-[#f0e6ed] sm:text-sm">
                Corporate Events
              </span>
            </div>

            <div className="flex flex-col items-center text-center">
              <LuPartyPopper size={30} className="text-[#e8c27a]" />

              <span className="mt-3 text-xs text-[#f0e6ed] sm:text-sm">
                Private Celebrations
              </span>
            </div>

          </div>
        </div>

        {/* RIGHT IMAGE COLLAGE */}
        <div className="relative mx-auto flex h-[390px] w-full max-w-[650px] items-center justify-center sm:h-[510px] lg:h-[620px]">

          {/* GOLD AMBIENT GLOW */}
          <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d38b48]/20 blur-[100px]" />

          {/* LEFT IMAGE */}
          <div className="relative z-10 -mr-7 mt-10 h-[260px] w-[115px] rotate-[11deg] overflow-hidden rounded-tl-[65px] rounded-tr-2xl rounded-b-2xl border-2 border-[#e8c27a]/80 bg-[#30152b] shadow-[0_20px_55px_rgba(0,0,0,.65)] sm:-mr-9 sm:h-[355px] sm:w-[190px] sm:rounded-tl-[100px]">
            <img
              src={images.left}
              alt="Elegant wedding banquet hall"
              className="h-full w-full object-cover transition duration-700 hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#190817]/40 to-transparent" />
          </div>

          {/* CENTER IMAGE */}
          <div className="relative z-20 h-[325px] w-[145px] rotate-[11deg] overflow-hidden rounded-[24px] border-2 border-[#f3d494] bg-[#30152b] shadow-[0_25px_65px_rgba(0,0,0,.75)] sm:h-[465px] sm:w-[240px]">
            <img
              src={images.center}
              alt="Luxury floral wedding table arrangement"
              className="h-full w-full object-cover transition duration-700 hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#190817]/35 to-transparent" />
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative z-10 -ml-7 mt-12 h-[245px] w-[110px] rotate-[11deg] overflow-hidden rounded-2xl border-2 border-[#e8c27a]/80 bg-[#30152b] shadow-[0_20px_55px_rgba(0,0,0,.65)] sm:-ml-9 sm:h-[340px] sm:w-[185px]">
            <img
              src={images.right}
              alt="Live event celebration with colorful lights"
              className="h-full w-full object-cover transition duration-700 hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#190817]/45 to-transparent" />
          </div>

          {/* GOLD ORBITAL RIBBON */}
          <svg
            viewBox="0 0 650 520"
            className="pointer-events-none absolute inset-0 z-30 h-full w-full overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="goldRibbon" x1="50" y1="400" x2="600" y2="120">
                <stop offset="0" stopColor="#e8c27a" stopOpacity="0.05" />
                <stop offset="0.35" stopColor="#ffe9b5" />
                <stop offset="0.7" stopColor="#e8c27a" />
                <stop offset="1" stopColor="#e8c27a" stopOpacity="0.1" />
              </linearGradient>

              <filter id="ribbonGlow">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              d="M75 330 C10 410 90 475 260 450 C440 425 615 310 605 205 C600 155 555 125 505 115"
              stroke="url(#goldRibbon)"
              strokeWidth="2"
            />

            <path
              d="M65 355 C45 425 145 465 300 445 C465 425 625 310 600 220"
              stroke="url(#goldRibbon)"
              strokeWidth="4"
              strokeLinecap="round"
              filter="url(#ribbonGlow)"
            />
          </svg>
        </div>
      </div>

      {/* BOTTOM CHICAGO SKYLINE */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">

        <div className="mx-auto max-w-[1440px] px-5 sm:px-12">
          <svg
            viewBox="0 0 460 110"
            className="mb-[-3px] w-[220px] opacity-80 sm:w-[360px]"
            fill="none"
            aria-hidden="true"
          >
            <g
              stroke="#e8c27a"
              strokeWidth="1.2"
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
              <path d="M294 98V58H314V68H328V52H344V98" />
              <path d="M350 98V74H372V82H395V90H435" />
            </g>
          </svg>
        </div>

        {/* BOTTOM GOLD WAVE */}
        <svg
          viewBox="0 0 1440 110"
          className="h-[55px] w-full sm:h-[90px]"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bottomGold" x1="0" y1="50" x2="1440" y2="50">
              <stop offset="0" stopColor="#e8c27a" stopOpacity=".2" />
              <stop offset=".3" stopColor="#ffe5ad" />
              <stop offset=".7" stopColor="#e8c27a" />
              <stop offset="1" stopColor="#e8c27a" stopOpacity=".1" />
            </linearGradient>
          </defs>

          <path
            d="M0 62 C190 42 360 98 640 94 C950 89 1220 35 1440 14"
            stroke="url(#bottomGold)"
            strokeWidth="1.7"
          />

          <path
            d="M0 84 C310 108 660 58 1020 76 C1220 86 1350 68 1440 58 V110 H0Z"
            fill="#150715"
          />
        </svg>
      </div>

    </section>
  );
}
