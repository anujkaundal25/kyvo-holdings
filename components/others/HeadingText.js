export default function HeadingText({ text, dark = false }) {
  const words = text.trim().split(/\s+/);

  if (words.length === 1) {
    return (
      <span className={`heading-single ${dark ? 'heading-single-dark' : 'heading-single-light'}`}>
        {words[0]}
      </span>
    );
  }

  const splitAt = Math.ceil(words.length / 2);
  const firstPart = words.slice(0, splitAt).join(' ');
  const secondPart = words.slice(splitAt).join(' ');

  return (
    <>
      <span className={dark ? 'text-champagne-soft' : 'text-claret-deep'}>{firstPart}</span>
      {secondPart && (
        <>
          {' '}
          <span className={`italic ${dark ? 'text-champagne' : 'text-brass'}`}>{secondPart}</span>
        </>
      )}
    </>
  );
}
