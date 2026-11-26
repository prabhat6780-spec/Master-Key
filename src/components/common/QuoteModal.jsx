import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import EnquiryForm from './EnquiryForm';

export default function QuoteModal({
  isOpen,
  onClose,
  initialProductSlug = '',
  initialSelectedModels = [],
  enquirySource = 'Quote Modal',
}) {
  const prefersReduced = useReducedMotion();
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const timer = window.setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 20);
      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = prevOverflow;
        if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
          previousFocusRef.current.focus();
          previousFocusRef.current = null;
        }
      };
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-[#071526]/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quote-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative max-h-[92dvh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-8"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close quote request dialog"
              className="absolute top-3.5 right-3.5 inline-flex h-11 w-11 items-center justify-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-[#071526]"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="pr-10 text-xs font-bold tracking-wider text-[#082B78] uppercase">
              Maruti Sales & Service · Bharuch
            </p>
            <h2 id="quote-modal-title" className="mt-1 pr-10 text-2xl font-bold text-[#071526]">
              Request a Product Quote
            </h2>
            <p className="mt-1.5 mb-5 text-sm text-slate-600">
              Share your details to send an enquiry via WhatsApp or EmailJS directly to Maruti Sales
              & Service.
            </p>

            <EnquiryForm
              formType="quote"
              enquirySource={enquirySource}
              initialProductSlug={initialProductSlug}
              initialSelectedModels={initialSelectedModels}
              compact
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
