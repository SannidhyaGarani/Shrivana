import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { SITE } from '@/data/site';
import { useModals } from '@/context/ModalContext';

export function Navbar() {
  const location = useLocation();
  const { openQuote } = useModals();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);
  const closeTimeout = useRef<number | null>(null);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        if (y > 160 && y > lastScrollY.current + 6 && !mobileOpen && !megaOpen) {
          setHidden(true);
        } else if (y < lastScrollY.current - 6 || y < 100) {
          setHidden(false);
        }
        lastScrollY.current = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen, megaOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [megaOpen]);

  const openMega = () => {
    if (closeTimeout.current) window.clearTimeout(closeTimeout.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    closeTimeout.current = window.setTimeout(() => setMegaOpen(false), 140);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] flex justify-center px-3 transition-transform duration-300 ease-out sm:px-5 ${
          scrolled ? 'pt-2 sm:pt-2.5' : 'pt-3 sm:pt-3.5'
        } ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <nav
          aria-label="Primary navigation"
          className={`relative flex w-full items-center justify-between rounded-full border transition-all duration-300 ease-out ${
            scrolled
              ? 'max-w-5xl border-ivory-50/18 bg-forest-900/95 px-3 py-1.5 shadow-editorial backdrop-blur-sm sm:px-4'
              : 'max-w-7xl border-ivory-50/14 bg-forest-900/68 px-3.5 py-1.5 backdrop-blur-sm sm:px-5 sm:py-2'
          }`}
        >
          <Link to="/" aria-label="Shrivana Eco Packaging home" className="shrink-0">
            <Logo variant="white-on-green" />
          </Link>

          {/* Desktop navigation links */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {SITE.navLinks.map((link) => {
              const isActive =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to);

              if ('hasMegaMenu' in link && link.hasMegaMenu) {
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={openMega}
                    onMouseLeave={scheduleCloseMega}
                  >
                    <button
                      type="button"
                      onClick={() => setMegaOpen((o) => !o)}
                      aria-expanded={megaOpen}
                      aria-haspopup="true"
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 font-sans text-[13px] font-medium transition-colors ${
                        isActive ? 'text-brass-300' : 'text-ivory-50/86 hover:text-ivory-50'
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-150 ${
                          megaOpen ? 'rotate-180 text-brass-400' : ''
                        }`}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={link.label}
                  to={link.to}
                  className={`relative rounded-full px-3 py-1.5 font-sans text-[13px] font-medium transition-colors ${
                    isActive ? 'text-brass-300' : 'text-ivory-50/86 hover:text-ivory-50'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-3 bottom-0.5 h-px bg-brass-400" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Compact Mobile Quote Pill */}
            <button
              type="button"
              onClick={() => openQuote()}
              className="inline-flex items-center gap-1 rounded-full bg-brass-400 px-3 py-1.5 font-sans text-[11px] font-semibold text-forest-900 shadow-brass transition hover:bg-brass-300 active:scale-95 sm:px-4 sm:py-2 sm:text-[13px]"
            >
              <span className="sm:hidden">Quote</span>
              <span className="hidden sm:inline">Get a Quote</span>
              <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory-50/22 bg-forest-800/50 text-ivory-50 transition hover:bg-ivory-50/10 active:scale-95 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>

          {/* Compact Products Mega-Menu */}
          {megaOpen && (
            <div
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
              className="absolute top-[calc(100%+10px)] left-1/2 hidden w-[min(92vw,860px)] -translate-x-1/2 overflow-hidden rounded-2xl border border-ivory-50/15 bg-forest-900/98 p-5 shadow-editorial lg:block"
            >
              <div className="mb-3.5 flex items-end justify-between border-b border-ivory-50/10 pb-2.5">
                <div>
                  <p className="font-sans text-[10px] font-semibold tracking-[0.2em] text-brass-400 uppercase">
                    Collection Index
                  </p>
                  <p className="font-display text-base text-ivory-50">
                    Sustainable Packaging Lines
                  </p>
                </div>
                <Link
                  to="/products"
                  onClick={() => setMegaOpen(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-kraft-200 transition hover:text-brass-300"
                >
                  View all collections
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-5 gap-3">
                {SITE.products.map((product) => (
                  <Link
                    key={product.id}
                    to={`/products/${product.slug}`}
                    onClick={() => setMegaOpen(false)}
                    className="group flex flex-col gap-2 rounded-xl p-1.5 transition hover:bg-ivory-50/8"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-ivory-100">
                      <img
                        src={product.image}
                        alt={product.alt}
                        loading="lazy"
                        width={260}
                        height={325}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute top-1.5 left-1.5 rounded-full bg-forest-900/88 px-1.5 py-0.5 font-sans text-[9px] font-semibold text-brass-300">
                        {product.number}
                      </span>
                    </div>
                    <div>
                      <p className="font-display text-[13px] leading-snug text-ivory-50 transition group-hover:text-brass-300">
                        {product.shortName}
                      </p>
                      <p className="mt-0.5 line-clamp-1 text-[10px] text-ivory-50/60">
                        {product.tagline}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Editorial Luxury Mobile Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-[110] flex flex-col overflow-y-auto bg-forest-deep px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-ivory-50 lg:hidden"
        >
          {/* Drawer Top Bar */}
          <div className="flex items-center justify-between border-b border-ivory-50/10 pb-3.5">
            <Link to="/" onClick={() => setMobileOpen(false)}>
              <Logo variant="white-on-green" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory-50/22 bg-forest-800/60 text-ivory-50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Primary Editorial Links */}
          <nav className="mt-4 flex flex-col">
            {SITE.navLinks.map((link, idx) => {
              const isActive =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to);
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline justify-between border-b border-ivory-50/10 py-2.5 transition hover:text-brass-300"
                >
                  <span
                    className={`font-display text-[26px] leading-tight ${
                      isActive ? 'italic text-brass-400' : 'text-ivory-50'
                    }`}
                  >
                    {link.label}
                  </span>
                  <span className="font-sans text-[10px] font-semibold tracking-[0.2em] text-brass-400/85">
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Mini Product Thumbnail Strip inside Mobile Drawer */}
          <div className="mt-5">
            <p className="mb-2.5 font-sans text-[10px] font-semibold tracking-[0.22em] text-kraft-200/80 uppercase">
              Quick Collections
            </p>
            <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-1">
              {SITE.products.map((p) => (
                <Link
                  key={p.id}
                  to={`/products/${p.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="w-24 shrink-0 overflow-hidden rounded-xl border border-ivory-50/12 bg-forest-800/60 p-1"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-ivory-100">
                    <img
                      src={p.image}
                      alt={p.alt}
                      width={120}
                      height={150}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-1 truncate px-0.5 text-center font-sans text-[10px] font-medium text-ivory-50/90">
                    {p.shortName}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Contact + Brass CTA */}
          <div className="mt-auto space-y-3 pt-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-ivory-50/65">
              <a
                href={`tel:${SITE.brand.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5"
              >
                <Phone className="h-3 w-3 text-brass-400" />
                88218 86222 / 88218 85222
              </a>
              <a
                href={`mailto:${SITE.brand.email}`}
                className="inline-flex items-center gap-1.5 break-all"
              >
                <Mail className="h-3 w-3 text-brass-400" />
                {SITE.brand.email}
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openQuote();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-brass-400 px-5 py-3.5 text-sm font-semibold text-forest-900 shadow-brass"
            >
              <span>Request a Custom Quote</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-center font-accent text-lg italic text-kraft-200/90">
              {SITE.brand.signOffScript}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
