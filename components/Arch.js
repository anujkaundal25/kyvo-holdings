import SafeImage from './SafeImage';

// The arched frame is the site's signature shape: a nod to ceremony arches and doorways.
export default function Arch({ src, alt, className = '', imgClassName = '', priority = false }) {
  return (
    <div className={`arch bg-claret-deep ${className}`}>
      <SafeImage
        src={src}
        alt={alt}
        className={`h-full w-full transition duration-700 hover:scale-105 ${imgClassName}`}
        {...(priority ? { loading: 'eager', fetchPriority: 'high' } : {})}
      />
    </div>
  );
}
