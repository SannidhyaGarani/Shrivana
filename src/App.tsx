import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ModalProvider, useModals } from '@/context/ModalContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { QuoteModal } from '@/components/ui/QuoteModal';
import { VideoModal } from '@/components/ui/VideoModal';
import { WhatsAppFloat } from '@/components/ui/WhatsAppFloat';

const HomePage = lazy(() => import('@/pages/HomePage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ProductsPage = lazy(() => import('@/pages/ProductsPage'));
const ProductDetailPage = lazy(() => import('@/pages/ProductDetailPage'));
const SustainabilityPage = lazy(() => import('@/pages/SustainabilityPage'));
const IndustriesPage = lazy(() => import('@/pages/IndustriesPage'));
const GalleryPage = lazy(() => import('@/pages/GalleryPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

function GlobalModals() {
  const { quoteOpen, quoteProduct, closeQuote, videoOpen, closeVideo } = useModals();
  return (
    <>
      <QuoteModal open={quoteOpen} onClose={closeQuote} defaultProduct={quoteProduct} />
      <VideoModal open={videoOpen} onClose={closeVideo} />
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ModalProvider>
        <BrowserRouter>
          <a
            href="#main-content"
            className="sr-only fixed top-3 left-3 z-[200] rounded-full bg-brass-400 px-4 py-2 text-xs font-semibold text-forest-900 focus:not-sr-only"
          >
            Skip to main content
          </a>
          <ScrollToTop />
          <Navbar />
          <main id="main-content" className="min-h-[70svh]">
            <Suspense
              fallback={
                <div className="flex min-h-[60svh] items-center justify-center bg-ivory-50 text-forest-700">
                  <span className="font-sans text-xs font-medium tracking-[0.22em] uppercase">
                    Loading…
                  </span>
                </div>
              }
            >
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:slug" element={<ProductDetailPage />} />
                <Route path="/sustainability" element={<SustainabilityPage />} />
                <Route path="/industries" element={<IndustriesPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<HomePage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          <WhatsAppFloat />
          <GlobalModals />
        </BrowserRouter>
      </ModalProvider>
    </MotionConfig>
  );
}

export default App;
