import { useEffect, useState } from 'react';
import { Pause, Play, X } from 'lucide-react';
import { LogoEmblem } from '@/components/brand/Logo';

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
}

const CHAPTERS = [
  {
    index: '01',
    title: 'Biodegradable Polymer Technology',
    caption: 'Formulating flexible resins and eco-friendly blends for responsible plastic packaging.',
    image: '/images/material-bagasse.webp',
  },
  {
    index: '02',
    title: 'Built for Everyday Strength',
    caption: 'Polythene bags, carry bags, plastic bottles, flexible films, and waste management bags.',
    image: '/images/p-bottles.webp',
  },
  {
    index: '03',
    title: 'Designed for Modern Brands',
    caption: 'Customised sizes, thicknesses, colours, and clean brand printing across formats.',
    image: '/images/about-hands.webp',
  },
];

export function VideoModal({ open, onClose }: VideoModalProps) {
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!open) return;
    setChapter(0);
    setPlaying(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !playing) return;
    const timer = window.setInterval(() => {
      setChapter((c) => (c + 1) % CHAPTERS.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [open, playing]);

  if (!open) return null;
  const current = CHAPTERS[chapter];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shrivana brand film preview"
      className="fixed inset-0 z-[105] flex items-center justify-center bg-forest-900/90 p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative aspect-[16/10] w-full max-w-3xl overflow-hidden rounded-2xl border border-ivory-50/15 bg-forest-900 shadow-editorial"
      >
        <img
          src={current.image}
          alt={current.title}
          className="absolute inset-0 h-full w-full object-cover opacity-60 transition-opacity duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/45 to-forest-900/35" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close video modal"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-ivory-50/25 bg-forest-900/75 text-ivory-50 transition hover:bg-brass-400 hover:text-forest-900"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="absolute top-4 left-5 flex items-center gap-2 text-ivory-50/90">
          <LogoEmblem variant="white-on-green" className="h-6 w-6" />
          <span className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase">
            Brand Film Preview · Replace with MP4
          </span>
        </div>

        <div className="absolute inset-x-5 bottom-5 flex flex-col justify-between gap-4 sm:inset-x-8 sm:bottom-7 sm:flex-row sm:items-end">
          <div className="max-w-md">
            <p className="font-sans text-[10px] font-semibold tracking-[0.2em] text-brass-400 uppercase">
              Chapter {current.index} / 03
            </p>
            <h3 className="mt-1 font-display text-2xl text-ivory-50 sm:text-3xl">
              {current.title}
            </h3>
            <p className="mt-1 text-xs text-ivory-50/80 sm:text-sm">{current.caption}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {CHAPTERS.map((c, idx) => (
                <button
                  key={c.index}
                  type="button"
                  onClick={() => setChapter(idx)}
                  aria-label={`Play chapter ${c.index}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === chapter ? 'w-7 bg-brass-400' : 'w-2 bg-ivory-50/35 hover:bg-ivory-50/60'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause reel' : 'Play reel'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory-50/25 bg-forest-900/70 text-ivory-50 transition hover:bg-brass-400 hover:text-forest-900"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
