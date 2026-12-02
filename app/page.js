import Link from 'next/link';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import Arch from '@/components/Arch';
import SafeImage from '@/components/SafeImage';
import SectionHeading from '@/components/SectionHeading';
import HeadingText from '@/components/HeadingText';
import SectionBadge from '@/components/SectionBadge';
import ServiceCard from '@/components/ServiceCard';
import CTASection from '@/components/CTASection';
import { img, services, reasons, process, galleryItems } from '@/lib/data';

export const metadata = {
  title: 'Event Planning in Chicago | Weddings, Corporate & Private Events',
  description:
    'Kyvo Holdings LLC is a Chicago event planning company for weddings, corporate events, private parties and celebrations. Request a free consultation.',
};

export default function HomePage() {
  const featured = [galleryItems[6], galleryItems[4], galleryItems[1], galleryItems[2]];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink pt-28 sm:pt-32">
        <div className="absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-claret/50 blur-3xl" aria-hidden />
        <div className="container-x relative grid items-end gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
          <div className="pb-4 lg:pb-24">
            <div className="animate-rise">
              <SectionBadge dark>Event planning in Chicago</SectionBadge>
            </div>
            <h1 className="animate-rise mt-5 text-[2.6rem] leading-[1.05] text-champagne-soft [animation-delay:120ms] sm:text-6xl lg:text-7xl">
              <HeadingText text="Gatherings people talk about long after the last toast" dark />
            </h1>
            <p className="animate-rise mt-7 max-w-lg text-lg leading-relaxed text-champagne-soft/75 [animation-delay:240ms]">
              Kyvo Holdings plans weddings, corporate events, private parties and celebrations, handling every detail so you can enjoy your own event.
            </p>
            <div className="animate-rise mt-10 flex flex-col gap-4 [animation-delay:360ms] sm:flex-row">
              <Link href="/contact" className="btn-gold">Plan your event</Link>
              <Link href="/gallery" className="btn-outline-light">View our gallery</Link>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-xl items-end justify-center gap-3 sm:gap-5 lg:max-w-none lg:justify-end">
            <Arch src={img.heroA} alt="Elegant wedding reception table setting" priority className="h-64 w-1/3 animate-rise [animation-delay:300ms] sm:h-96 lg:h-[26rem]" />
            <Arch src={img.heroB} alt="Event hall styled with chairs and florals" priority className="h-80 w-1/3 animate-rise [animation-delay:450ms] sm:h-[30rem] lg:h-[34rem]" />
            <Arch src={img.heroC} alt="Guests celebrating at a party with confetti" priority className="h-56 w-1/3 animate-rise [animation-delay:600ms] sm:h-80 lg:h-[22rem]" />
          </div>
        </div>
        <div className="h-16 sm:h-24" />
      </section>

      {/* Introduction */}
      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative mx-auto w-full max-w-md lg:mx-0">
            <Arch src={img.about} alt="Ceremony arch decorated with flowers" className="aspect-[3/4] w-full" />
            <div className="absolute -bottom-8 -right-4 hidden w-44 border-8 border-pearl sm:block">
              <SafeImage src={img.aboutB} alt="Guests enjoying a celebration dinner" className="aspect-square w-full" />
            </div>
          </div>
          <div>
            <SectionHeading
              badge="Our story"
              title="Your vision, organised and brought to life"
              text="Kyvo Holdings LLC is a Chicago event planning company built on a simple idea: a great event should feel effortless to host. We listen first, plan carefully and stay beside you from the first call to the final goodbye."
            />
            <ul className="mt-8 space-y-4 text-plum">
              {['Weddings, corporate events, private parties and celebrations', 'Full planning, partial planning or day-of management', 'Transparent budgets and one dedicated point of contact'].map((t) => (
                <li key={t} className="flex gap-3">
                  <FiCheck className="mt-1 shrink-0 text-brass" aria-hidden /> {t}
                </li>
              ))}
            </ul>
            <Link href="/about" className="btn-claret mt-10">About Kyvo Holdings</Link>
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="bg-mist/60 section">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading badge="Our services" title="Services for every kind of occasion" text="Choose a complete plan or the support you need most. Each service is shaped around your guests, your venue and your budget." />
            <Link href="/services" className="inline-flex items-center gap-2 text-claret transition hover:text-brass">
              All services <FiArrowRight aria-hidden />
            </Link>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-claret-deep section">
        <div className="container-x">
          <SectionHeading badge="Why Kyvo" dark title="Why clients choose Kyvo Holdings" text="Planning an event is a lot to carry. Here is how we make it lighter." />
          <div className="mt-14 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="border-t border-champagne/30 pt-6">
                <h3 className="text-2xl"><HeadingText text={r.title} dark /></h3>
                <p className="mt-3 leading-relaxed text-champagne-soft/75">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section">
        <div className="container-x">
          <SectionHeading badge="Our process" align="center" title="How we work with you" text="A clear path from first conversation to event day." />
          <ol className="mt-14 grid gap-8 md:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-t-full bg-claret font-display text-lg text-champagne">{i + 1}</span>
                <h3 className="mt-5 text-2xl"><HeadingText text={p.title} /></h3>
                <p className="mt-2 leading-relaxed text-plum">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="pb-20 sm:pb-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading badge="Our work" title="A look at our events" />
            <Link href="/gallery" className="inline-flex items-center gap-2 text-claret transition hover:text-brass">
              Full gallery <FiArrowRight aria-hidden />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {featured.map((f, i) => (
              <Link key={f.id} href="/gallery" className={`group relative block overflow-hidden bg-claret-deep ${i % 2 ? 'lg:mt-10' : ''}`}>
                <SafeImage src={f.src} alt={f.caption} className="aspect-[3/4] w-full transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 text-sm text-white">{f.cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
