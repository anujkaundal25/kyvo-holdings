import HeadingText from './HeadingText';
import SectionBadge from './SectionBadge';

export default function SectionHeading({ title, text, badge, align = 'left', dark = false, className = '' }) {
  const center = align === 'center';
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      {badge && (
        <div className="mb-4">
          <SectionBadge dark={dark}>{badge}</SectionBadge>
        </div>
      )}
      <h2 className={`text-3xl leading-tight sm:text-4xl lg:text-[2.75rem] ${dark ? 'text-champagne-soft' : 'text-claret-deep'}`}>
        <HeadingText text={title} dark={dark} />
      </h2>
      {text && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? 'text-champagne-soft/75' : 'text-plum'}`}>
          {text}
        </p>
      )}
    </div>
  );
}
