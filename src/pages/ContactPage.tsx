import { useState, type FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Seo } from '@/components/ui/Seo';
import { SITE } from '@/data/site';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [product, setProduct] = useState<string>(SITE.products[0].name);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please complete your name, a valid email address, and project message.');
      return;
    }
    setError('');
    const lines = [
      'Hello Shrivana Eco Packaging,',
      '',
      `Name: ${name.trim()}`,
      company.trim() ? `Company: ${company.trim()}` : null,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Packaging Category: ${product}`,
      `Message: ${message.trim()}`,
    ].filter(Boolean);
    const url = `https://wa.me/${SITE.brand.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n'),
    )}`;
    setWhatsappUrl(url);
    setSent(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Seo
        title="Contact Us — Shrivana Eco Packaging"
        description="Reach the Shrivana Eco Packaging team for custom quotes on biodegradable polythene bags, carry bags, plastic bottles, flexible films, and garbage bags."
      />
      <PageHeader
        number="06"
        eyebrow="Get in Touch"
        titleLead="Let's Talk"
        titleAccent="Packaging"
        description="Share your bag dimensions, thickness, bottle volume, roll width, or custom printing requirements — our team will respond promptly."
      />

      <section className="bg-kraft-paper py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <p className="font-sans text-[11px] font-semibold tracking-[0.22em] text-brass-500 uppercase">
                Studio &amp; Inquiries
              </p>
              <h2 className="mt-2 font-display text-3xl text-forest-900 sm:text-4xl">
                Direct Contacts
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                Submit the form to send your packaging brief straight to our WhatsApp business line
                (<strong>{SITE.brand.whatsappDisplay}</strong>).
              </p>
            </div>

            <ul className="space-y-6 border-t border-forest-900/12 pt-8">
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-900 text-ivory-50">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-forest-700 uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE.brand.email}`}
                    className="mt-1 block break-all font-medium text-forest-900 transition hover:text-forest-700"
                  >
                    {SITE.brand.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-900 text-ivory-50">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-forest-700 uppercase">
                    Phone / WhatsApp
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-medium text-forest-900">
                    <a
                      href={`tel:${SITE.brand.phone.replace(/\s+/g, '')}`}
                      className="transition hover:text-forest-700"
                    >
                      88218 86222
                    </a>
                    <span className="text-ink-muted/60">/</span>
                    <a
                      href={`tel:${SITE.brand.phoneSecondary.replace(/\s+/g, '')}`}
                      className="transition hover:text-forest-700"
                    >
                      88218 85222
                    </a>
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-900 text-ivory-50">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-forest-700 uppercase">
                    Facility
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-forest-900">
                    {SITE.brand.address}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-900 text-ivory-50">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-forest-700 uppercase">
                    Hours
                  </p>
                  <p className="mt-1 text-sm text-forest-900">{SITE.brand.hours}</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[32px] border border-kraft-300/45 bg-ivory-50 p-7 shadow-soft sm:p-10">
              {sent ? (
                <div className="py-12 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-leaf-500" />
                  <h2 className="mt-4 font-display text-3xl text-forest-900">
                    Ready on WhatsApp, {name}.
                  </h2>
                  <p className="mx-auto mt-3 max-w-md text-sm text-ink-muted">
                    Your inquiry regarding <strong>{product}</strong> has been formatted for{' '}
                    <strong>{SITE.brand.whatsappDisplay}</strong>. If WhatsApp did not open
                    automatically, tap the button below.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-brass-400 px-7 py-3 text-sm font-semibold text-forest-900 shadow-brass transition hover:bg-brass-300"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Open in WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setMessage('');
                      }}
                      className="rounded-full bg-forest-900 px-7 py-3 text-sm font-semibold text-ivory-50"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h2 className="font-display text-3xl text-forest-900">
                    Send a Project Brief
                  </h2>
                  <div className="grid gap-4 pt-2 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-forest-900/80 uppercase">
                        Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-forest-900/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-forest-700"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-company" className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-forest-900/80 uppercase">
                        Company
                      </label>
                      <input
                        id="c-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full rounded-xl border border-forest-900/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-forest-700"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-forest-900/80 uppercase">
                        Email *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-forest-900/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-forest-700"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-forest-900/80 uppercase">
                        Phone
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-forest-900/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-forest-700"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-product" className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-forest-900/80 uppercase">
                      Packaging Category
                    </label>
                    <select
                      id="c-product"
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      className="w-full rounded-xl border border-forest-900/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-forest-700"
                    >
                      {SITE.products.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                      <option value="Custom Branded Plastic Packaging">
                        Custom Branded Plastic Packaging
                      </option>
                      <option value="Custom Multi-Product System">
                        Custom Multi-Product System
                      </option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="c-msg" className="mb-1.5 block text-xs font-semibold tracking-[0.14em] text-forest-900/80 uppercase">
                      Message *
                    </label>
                    <textarea
                      id="c-msg"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share volume, bag size, thickness, film width, bottle capacity, or branding needs..."
                      className="w-full resize-none rounded-xl border border-forest-900/15 bg-white/80 px-4 py-3 text-sm outline-none focus:border-forest-700"
                    />
                  </div>
                  {error && <p className="text-xs font-medium text-red-700">{error}</p>}
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brass-400 px-8 py-4 text-sm font-semibold text-forest-900 shadow-brass transition hover:bg-brass-300 sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send via WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
