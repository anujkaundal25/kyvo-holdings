'use client';

import { useCallback, useEffect, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiX, FiMaximize2 } from 'react-icons/fi';
import SafeImage from './SafeImage';

export default function GalleryGrid({ items }) {
  const categories = ['All', ...Array.from(new Set(items.map((i) => i.cat)))];
  const [active, setActive] = useState('All');
  const [lightbox, setLightbox] = useState(null); // index within visible

  const visible = active === 'All' ? items : items.filter((i) => i.cat === active);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir) => setLightbox((i) => (i === null ? i : (i + dir + visible.length) % visible.length)),
    [visible.length]
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, close, step]);

  const current = lightbox !== null ? visible[lightbox] : null;

  return (
    <>
      <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter gallery by event type">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`rounded-sm border px-5 py-2.5 text-sm transition ${
              active === c
                ? 'border-claret bg-claret text-champagne-soft'
                : 'border-claret/30 text-claret hover:border-claret hover:bg-claret/5'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
        {visible.map((item, idx) => (
          <li key={item.id} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => setLightbox(idx)}
              className="group relative block w-full overflow-hidden bg-claret-deep text-left"
              aria-label={`Open photo: ${item.caption}`}
            >
              <SafeImage
                src={item.src}
                alt={item.caption}
                className={`w-full transition duration-700 group-hover:scale-105 ${item.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}
              />
              <span className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/80 via-transparent to-transparent p-5 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="text-xs text-champagne">{item.cat}</span>
                <span className="font-display text-lg text-white">{item.caption}</span>
              </span>
              <FiMaximize2 className="absolute right-4 top-4 text-white opacity-0 transition group-hover:opacity-100" aria-hidden />
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4"
          onClick={close}
        >
          <button onClick={close} aria-label="Close" className="absolute right-4 top-4 rounded-sm p-3 text-white hover:bg-white/10"><FiX size={28} /></button>
          <button onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className="absolute left-2 rounded-sm p-3 text-white hover:bg-white/10 sm:left-6"><FiChevronLeft size={34} /></button>
          <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <SafeImage src={current.src} alt={current.caption} loading="eager" className="max-h-[78vh] w-auto max-w-full" />
            <figcaption className="mt-4 text-center text-champagne-soft">
              <span className="font-display text-xl">{current.caption}</span>
              <span className="ml-3 text-sm text-champagne/70">{current.cat}</span>
            </figcaption>
          </figure>
          <button onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next photo" className="absolute right-2 rounded-sm p-3 text-white hover:bg-white/10 sm:right-6"><FiChevronRight size={34} /></button>
        </div>
      )}
    </>
  );
}
