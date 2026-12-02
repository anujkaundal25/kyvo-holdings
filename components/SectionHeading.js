export default function SectionHeading({ title, text, align = 'left', dark = false, className = '' }) {
  const center = align === 'center';
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      <h2 className={`text-3xl leading-tight sm:text-4xl lg:text-[2.75rem] ${dark ? 'text-champagne-soft' : 'text-claret-deep'}`}>
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? 'text-champagne-soft/75' : 'text-plum'}`}>
          {text}
        </p>
      )}
    </div>
  );
}
