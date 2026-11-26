import { createContext, useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CompareBar from './CompareBar';
import FloatingEnquiryBar from './FloatingEnquiryBar';
import QuoteModal from '../common/QuoteModal';
import { initAnalytics } from '../../utils/analytics';

const LayoutContext = createContext({
  openQuote: () => {},
  isMobileMenuOpen: false,
  isOverlayOpen: false,
});

export function useQuoteModal() {
  return useContext(LayoutContext);
}

export function useLayoutState() {
  return useContext(LayoutContext);
}

export default function Layout({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [quoteState, setQuoteState] = useState({
    open: false,
    productSlug: '',
    selectedModels: [],
    source: 'Website',
  });
  const { pathname } = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const openQuote = (arg = '') => {
    setIsMobileMenuOpen(false);
    if (typeof arg === 'string') {
      setQuoteState({
        open: true,
        productSlug: arg,
        selectedModels: arg ? [arg] : [],
        source: 'Product Enquiry',
      });
      return;
    }
    const slug = arg?.productSlug || '';
    const models = Array.isArray(arg?.selectedModels) ? arg.selectedModels : slug ? [slug] : [];
    setQuoteState({
      open: true,
      productSlug: slug,
      selectedModels: models,
      source: arg?.source || 'Website',
    });
  };

  const closeQuote = () => {
    setQuoteState((prev) => ({ ...prev, open: false }));
  };

  const isOverlayOpen = isMobileMenuOpen || quoteState.open;

  return (
    <LayoutContext.Provider value={{ openQuote, isMobileMenuOpen, isOverlayOpen }}>
      <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#071526]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[1200] focus:rounded-lg focus:bg-[#082B78] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar
          onOpenQuote={openQuote}
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        {!isOverlayOpen && <CompareBar />}
        {!isOverlayOpen && <FloatingEnquiryBar />}
        <QuoteModal
          isOpen={quoteState.open}
          onClose={closeQuote}
          initialProductSlug={quoteState.productSlug}
          initialSelectedModels={quoteState.selectedModels}
          enquirySource={quoteState.source}
        />
      </div>
    </LayoutContext.Provider>
  );
}
