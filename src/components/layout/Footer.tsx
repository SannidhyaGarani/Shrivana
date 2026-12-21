import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Facebook, Instagram, Linkedin, X, Youtube } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { SITE } from '@/data/site';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      return;
    }
    // TODO: connect newsletter subscription endpoint
    setStatus('success');
    setEmail('');
  };

  const renderSocialIcon = (id: string) => {
    switch (id) {
      case 'facebook':
        return <Facebook className="h-3.5 w-3.5" />;
      case 'instagram':
        return <Instagram className="h-3.5 w-3.5" />;
      case 'linkedin':
        return <Linkedin className="h-3.5 w-3.5" />;
      default:
        return <Youtube className="h-3.5 w-3.5" />;
    }
  };

  return (
    <footer className="relative overflow-hidden bg-forest-900 text-ivory-50">
      <div className="mx-auto max-w-7xl px-5 pt-11 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8 md:pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-12">
          {/* Brand spans full width on mobile */}
          <div className="col-span-2 lg:col-span-3">
            <div className="flex items-center justify-between gap-4 sm:block">
              <Logo variant="white-on-green" layout="horizontal" />
              <div className="flex items-center gap-1.5 sm:hidden">
                {SITE.brand.socials.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory-50/18 text-ivory-50/80"
                  >
                    {renderSocialIcon(s.id)}
                  </a>
                ))}
              </div>
            </div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-ivory-50/65">
              {SITE.brand.tagline}. Eco-friendly and biodegradable plastic packaging solutions for
              modern businesses.
            </p>
            <div className="mt-4 hidden items-center gap-2 sm:flex">
              {SITE.brand.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory-50/18 text-ivory-50/80 transition hover:border-brass-400 hover:bg-brass-400 hover:text-forest-900"
                >
                  {renderSocialIcon(s.id)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links (side-by-side with Resources on mobile!) */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-sans text-[10px] font-semibold tracking-[0.22em] text-brass-400 uppercase">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] sm:text-sm">
              {SITE.footer.quickLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-ivory-50/78 transition hover:text-brass-300">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-sans text-[10px] font-semibold tracking-[0.22em] text-brass-400 uppercase">
              Resources
            </h3>
            <ul className="mt-3 space-y-2 text-[13px] sm:text-sm">
              {SITE.footer.resourceLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-ivory-50/78 transition hover:text-brass-300">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="font-sans text-[10px] font-semibold tracking-[0.22em] text-brass-400 uppercase">
              Stay Connected
            </h3>
            <p className="mt-2.5 text-xs text-ivory-50/65">
              Product updates &amp; biodegradable plastic packaging news.
            </p>
            <form onSubmit={handleSubscribe} noValidate className="mt-3">
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <div className="flex items-center rounded-full border border-ivory-50/20 bg-ivory-50 p-1">
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email"
                  className="w-full min-w-0 bg-transparent px-3.5 text-xs text-forest-900 placeholder:text-ink-muted/70 focus:outline-none sm:text-sm"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brass-400 text-forest-900 transition hover:bg-brass-300 sm:h-8 sm:w-8"
                >
                  {status === 'success' ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
              {status === 'error' && (
                <p className="mt-1.5 text-[11px] text-brass-300">Enter a valid email address.</p>
              )}
              {status === 'success' && (
                <p className="mt-1.5 text-[11px] text-leaf-400">Subscribed — thank you.</p>
              )}
            </form>
          </div>

          {/* Script Sign-off */}
          <div className="col-span-2 flex items-center justify-center pt-1 lg:col-span-2 lg:justify-end lg:pt-0">
            <p className="text-center font-accent text-3xl leading-[1.05] italic text-kraft-200/90 lg:text-right">
              Go Green, <span className="lg:block">Go Sustainable</span>
            </p>
          </div>
        </div>

        {/* Outlined Wordmark */}
        <div
          aria-hidden="true"
          className="mt-7 select-none overflow-hidden border-t border-ivory-50/10 pt-3.5 sm:mt-8 sm:pt-4"
        >
          <p className="wordmark-outline text-center font-display text-[clamp(2.65rem,14vw,9.5rem)] leading-[0.86] font-medium tracking-[0.05em]">
            SHRIVANA
          </p>
        </div>

        {/* Legal Row */}
        <div className="mt-3.5 flex flex-col items-center justify-between gap-2 border-t border-ivory-50/10 pt-4 text-[11px] text-ivory-50/60 sm:mt-4 sm:flex-row">
          <p>© {SITE.brand.copyrightYear} Shrivana Eco Packaging. All Rights Reserved.</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLegalDoc('privacy')}
              className="transition hover:text-brass-300"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-ivory-50/25">
              |
            </span>
            <button
              type="button"
              onClick={() => setLegalDoc('terms')}
              className="transition hover:text-brass-300"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-title"
          onClick={() => setLegalDoc(null)}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-forest-900/85 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl bg-ivory-50 p-6 text-ink shadow-editorial"
          >
            <button
              type="button"
              onClick={() => setLegalDoc(null)}
              aria-label="Close legal dialog"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-forest-900/15 hover:bg-forest-900 hover:text-ivory-50"
            >
              <X className="h-4 w-4" />
            </button>
            <h2 id="legal-title" className="font-display text-2xl text-forest-900">
              {legalDoc === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {legalDoc === 'privacy'
                ? 'Shrivana Eco Packaging uses details submitted in quote and newsletter forms solely to answer packaging inquiries. Replace with counsel-approved text before launch.'
                : 'Product specifications, MOQs, environmental metrics, and lead times shown here are illustrative placeholders pending formal quotation. Replace with final terms before launch.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
