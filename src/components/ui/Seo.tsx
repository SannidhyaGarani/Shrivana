import { useEffect } from 'react';

interface SeoProps {
  title: string;
  description: string;
}

/**
 * Lightweight per-route document title + meta description / OG updater.
 */
export function Seo({ title, description }: SeoProps) {
  useEffect(() => {
    document.title = title;
    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
  }, [title, description]);

  return null;
}
