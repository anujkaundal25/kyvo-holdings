import Arch from './Arch';
import HeadingText from './HeadingText';
import SectionBadge from './SectionBadge';

export default function PageHero({ badge, title, text, image, alt }) {
  return (
    <section className="relative overflow-hidden bg-ink pt-32 sm:pt-40">
      <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-claret/40 blur-3xl" aria-hidden />
      <div className="container-x relative grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="pb-16 sm:pb-24">
          <div className="mb-5">
            <SectionBadge dark>{badge}</SectionBadge>
          </div>
          <h1 className="animate-rise text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
            <HeadingText text={title} dark />
          </h1>
          <p className="animate-rise mt-6 max-w-xl text-lg leading-relaxed text-champagne-soft/75 [animation-delay:150ms]">{text}</p>
        </div>
        <div className="hidden justify-self-end lg:block">
          <Arch src={image} alt={alt} className="h-80 w-72 animate-rise [animation-delay:300ms]" priority />
        </div>
      </div>
    </section>
  );
}
