import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { SITE } from '@/data/site';

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
  defaultProduct?: string;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  quantity: string;
  message: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

export function QuoteModal({ open, onClose, defaultProduct = '' }: QuoteModalProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    phone: '',
    product: defaultProduct || SITE.products[0].name,
    quantity: '5,000 – 25,000 units',
    message: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [whatsappUrl, setWhatsappUrl] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultProduct) {
      setForm((prev) => ({ ...prev, product: defaultProduct }));
    }
  }, [defaultProduct]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your work email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) {
      next.message = 'Add a brief note about your packaging requirements.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const lines = [
      'Hello Shrivana Eco Packaging,',
      '',
      `Name: ${form.name.trim()}`,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      `Email: ${form.email.trim()}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      `Product: ${form.product}`,
      `Volume: ${form.quantity}`,
      `Brief: ${form.message.trim()}`,
    ].filter(Boolean);
    const url = `https://wa.me/${SITE.brand.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n'),
    )}`;
    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-forest-900/80 p-4"
      onClick={resetAndClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90svh] w-full max-w-xl overflow-y-auto rounded-2xl border border-kraft-300/40 bg-ivory-50 p-5 shadow-editorial sm:p-7"
      >
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close quote modal"
          className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-forest-900/15 text-ink transition hover:bg-forest-900 hover:text-ivory-50"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-leaf-500/15 text-forest-700">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="font-sans text-[10px] font-semibold tracking-[0.22em] text-forest-700 uppercase">
              Inquiry Received
            </p>
            <h2
              id="quote-modal-title"
              className="mt-1.5 font-display text-3xl text-forest-900"
            >
              Thank you, <span className="italic text-forest-700">{form.name}</span>.
            </h2>
            <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-ink-muted sm:text-sm">
              Your brief for <strong>{form.product}</strong> ({form.quantity}) is ready for WhatsApp{' '}
              (<strong>{SITE.brand.whatsappDisplay}</strong>).
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brass-400 px-6 py-2.5 text-sm font-semibold text-forest-900 shadow-brass hover:bg-brass-300"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Open in WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-full bg-forest-900 px-6 py-2.5 text-sm font-medium text-ivory-50 hover:bg-forest-700"
              >
                Return to Site
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="font-sans text-[10px] font-semibold tracking-[0.22em] text-forest-700 uppercase">
              Custom Packaging Quote
            </p>
            <h2
              id="quote-modal-title"
              className="mt-1 pr-9 font-display text-2xl leading-tight text-forest-900 sm:text-3xl"
            >
              Tell us what you are <span className="italic text-forest-700">packing</span>.
            </h2>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="q-name" className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-forest-900/80">
                    Full Name *
                  </label>
                  <input
                    id="q-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Aarav Nair"
                    className="w-full rounded-lg border border-forest-900/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest-700"
                  />
                  {errors.name && <p className="mt-1 text-[11px] text-red-700">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="q-company" className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-forest-900/80">
                    Company
                  </label>
                  <input
                    id="q-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Botanica Goods"
                    className="w-full rounded-lg border border-forest-900/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest-700"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="q-email" className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-forest-900/80">
                    Email *
                  </label>
                  <input
                    id="q-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="team@company.com"
                    className="w-full rounded-lg border border-forest-900/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest-700"
                  />
                  {errors.email && <p className="mt-1 text-[11px] text-red-700">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="q-phone" className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-forest-900/80">
                    Phone
                  </label>
                  <input
                    id="q-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98000 00000"
                    className="w-full rounded-lg border border-forest-900/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest-700"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="q-product" className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-forest-900/80">
                    Product
                  </label>
                  <select
                    id="q-product"
                    value={form.product}
                    onChange={(e) => setForm({ ...form, product: e.target.value })}
                    className="w-full rounded-lg border border-forest-900/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest-700"
                  >
                    {SITE.products.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                    <option value="Custom Branded Plastic Packaging">
                      Custom Branded Plastic Packaging
                    </option>
                    <option value="Custom Multi-Product System">Custom Multi-Product System</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="q-qty" className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-forest-900/80">
                    Volume
                  </label>
                  <select
                    id="q-qty"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    className="w-full rounded-lg border border-forest-900/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest-700"
                  >
                    <option>Sample Kit / Pilot (&lt; 5,000 units)</option>
                    <option>5,000 – 25,000 units</option>
                    <option>25,000 – 100,000 units</option>
                    <option>100,000+ units / Annual Contract</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="q-message" className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.12em] text-forest-900/80">
                  Brief *
                </label>
                <textarea
                  id="q-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Bag size, thickness, film width, bottle volume, print colors..."
                  className="w-full resize-none rounded-lg border border-forest-900/15 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-forest-700"
                />
                {errors.message && <p className="mt-1 text-[11px] text-red-700">{errors.message}</p>}
              </div>

              <div className="flex flex-col-reverse items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                <p className="text-[11px] text-ink-muted">
                  Sends directly to WhatsApp ({SITE.brand.whatsappDisplay}).
                </p>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brass-400 px-6 py-2.5 text-sm font-semibold text-forest-900 shadow-brass transition hover:bg-brass-300 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
