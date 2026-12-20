import { createContext, useContext, useState, type ReactNode } from 'react';

interface ModalContextValue {
  openQuote: (defaultProduct?: string) => void;
  closeQuote: () => void;
  quoteOpen: boolean;
  quoteProduct: string;
  openVideo: () => void;
  closeVideo: () => void;
  videoOpen: boolean;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteProduct, setQuoteProduct] = useState('');
  const [videoOpen, setVideoOpen] = useState(false);

  const openQuote = (defaultProduct = '') => {
    setQuoteProduct(defaultProduct);
    setQuoteOpen(true);
  };

  return (
    <ModalContext.Provider
      value={{
        openQuote,
        closeQuote: () => setQuoteOpen(false),
        quoteOpen,
        quoteProduct,
        openVideo: () => setVideoOpen(true),
        closeVideo: () => setVideoOpen(false),
        videoOpen,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useModals() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModals must be used inside ModalProvider');
  return ctx;
}
