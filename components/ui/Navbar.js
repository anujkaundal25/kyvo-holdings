'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiMenu, FiX, FiPhone } from 'react-icons/fi';
import { navLinks, site } from '@/lib/data';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hash, setHash] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu after navigating
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash);
    updateHash();
    window.addEventListener('hashchange', updateHash);
    return () => window.removeEventListener('hashchange', updateHash);
  }, [pathname]);

  // Lock page scroll and allow Escape while the menu is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (href) => {
    const [route, anchor] = href.split('#');
    const pageRoute = route || '/';
    if (anchor) return pathname === pageRoute && hash === `#${anchor}`;

    const activeAnchor = navLinks.some((link) => {
      const [linkRoute, linkAnchor] = link.href.split('#');
      return linkAnchor && pathname === (linkRoute || '/') && hash === `#${linkAnchor}`;
    });
    if (pageRoute === '/') return pathname === '/' && !activeAnchor;
    return pathname === pageRoute || pathname.startsWith(`${pageRoute}/`);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
          scrolled || open
            ? 'border-b border-transparent bg-ink shadow-lg shadow-black/20 backdrop-blur'
            : 'border-b border-white/25 bg-[#1c0f1f]'
        }`}
      >
        <div className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" className="group flex items-center gap-3" aria-label="Kyvo Holdings home">
            {/* <span className="flex h-10 w-10 items-center justify-center rounded-t-full border border-champagne/70 font-display text-lg text-champagne transition group-hover:bg-champagne group-hover:text-ink">
              K
            </span> */}
            <span className="font-display text-[30px] font-black leading-none text-champagne-soft">
              Kyvo <span className="text-champagne/70">Holdings LLC</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={`relative py-2 text-sm tracking-wide transition hover:text-champagne ${
                  isActive(l.href) ? 'text-champagne' : 'text-champagne-soft/80'
                } after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-champagne after:transition-transform after:duration-300 ${
                  isActive(l.href) ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <a href={site.phoneHref} className="flex items-center gap-2 text-sm text-champagne-soft/80 transition hover:text-champagne">
              <FiPhone aria-hidden /> {site.phone}
            </a>
            <Link href="/contact" className="btn-gold !py-2.5">Plan your event</Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 items-center justify-center rounded-sm text-champagne-soft transition hover:bg-white/10 lg:hidden"
          >
            {open ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>
      </header>

      <button
        type="button"
        aria-label="Close menu"
        aria-hidden={!open}
        disabled={!open}
        onClick={() => setOpen(false)}
        className={`fixed inset-x-0 bottom-0 top-20 z-[55] cursor-default border-0 bg-black/55 p-0 transition-opacity duration-300 ease-in-out lg:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={`fixed bottom-0 right-0 top-20 z-[60] flex w-full max-w-sm flex-col overflow-y-auto border-l border-white/10 bg-ink shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          open ? 'translate-x-0' : 'pointer-events-none translate-x-full'
        }`}
      >
        <nav className="container-x flex flex-col py-8" aria-label="Mobile">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={`border-b border-white/10 py-5 font-display text-3xl transition hover:text-champagne ${
                isActive(l.href) ? 'text-champagne' : 'text-champagne-soft'
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a href={site.phoneHref} className="mt-8 flex items-center gap-3 text-champagne-soft/80">
            <FiPhone aria-hidden /> {site.phone}
          </a>
          <Link href="/contact" className="btn-gold mt-6">Plan your event</Link>
        </nav>
      </div>
    </>
  );
}