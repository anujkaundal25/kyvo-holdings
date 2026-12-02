import Link from 'next/link';
import { FiPhone } from 'react-icons/fi';
import SafeImage from './SafeImage';
import HeadingText from './HeadingText';
import SectionBadge from './SectionBadge';
import { img, site } from '@/lib/data';

export default function CTASection({ badge = 'Your next celebration', title = 'Tell us what you are celebrating', text = 'Share a few details and we will reply with ideas, availability and a clear next step.' }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <SafeImage src={img.cta} alt="" aria-hidden className="absolute inset-0 -z-20 h-full w-full opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-claret-deep/70" />
      <div className="container-x py-20 sm:py-28">
        <div className="mb-5">
          <SectionBadge dark>{badge}</SectionBadge>
        </div>
        <h2 className="max-w-2xl text-3xl leading-tight sm:text-4xl lg:text-5xl">
          <HeadingText text={title} dark />
        </h2>
        <p className="mt-5 max-w-xl text-lg text-champagne-soft/75">{text}</p>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <Link href="/contact" className="btn-gold">Request a free consultation</Link>
          <a href={site.phoneHref} className="btn-outline-light"><FiPhone aria-hidden /> Call {site.phone}</a>
        </div>
      </div>
    </section>
  );
}
