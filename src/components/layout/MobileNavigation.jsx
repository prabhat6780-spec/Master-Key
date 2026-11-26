import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronDown,
  X,
  Home,
  Wind,
  Scale,
  Cpu,
  Info,
  Handshake,
  LifeBuoy,
  PhoneCall,
  Download,
  MapPin,
  MessageSquare,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { MAIN_NAV_LINKS } from '../../data/navigation';
import { getProductCategories } from '../../services/productService';
import { useCompare } from '../../context/CompareContext';

const LINK_ICONS = {
  '/': Home,
  '/air-coolers': Wind,
  '/compare': Scale,
  '/cooling-technology': Cpu,
  '/about': Info,
  '/dealer-enquiry': Handshake,
  '/support': LifeBuoy,
  '/contact': PhoneCall,
};

export default function MobileNavigation({ isOpen, onClose, returnFocusRef, onOpenQuote }) {
  const prefersReduced = useReducedMotion();
  const { selectedSlugs } = useCompare();
  const { pathname } = useLocation();
  const categories = getProductCategories();

  const [coolersExpanded, setCoolersExpanded] = useState(false);
  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);
  const prevPathnameRef = useRef(pathname);

  // Close drawer automatically on route change
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      if (isOpen) onClose();
    }
  }, [pathname, isOpen, onClose]);

  // Close drawer automatically when switching to desktop breakpoint (>= 1024px)
  useEffect(() => {
    if (!isOpen) return undefined;
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        onClose();
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isOpen, onClose]);

  // Body scroll lock & clean restoration on close or unmount
  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const previousTouchAction = document.body.style.touchAction;
    document.body.style.overflow = 'hidden';
    document.body.style.touchAction = 'none';

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.touchAction = previousTouchAction;
    };
  }, [isOpen]);

  // Focus trap, Escape handler, and focus restoration
  useEffect(() => {
    if (!isOpen) return undefined;

    const returnTarget = returnFocusRef?.current;
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      if (returnTarget && typeof returnTarget.focus === 'function') {
        returnTarget.focus();
      }
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[1000] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          id="mobile-navigation-drawer"
        >
          {/* Semi-transparent Backdrop */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[#071526]/70 backdrop-blur-xs"
          />

          {/* Right-side Slide-in Drawer */}
          <motion.aside
            ref={drawerRef}
            initial={prefersReduced ? { x: 0 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 z-[1001] flex h-[100dvh] w-[min(88vw,400px)] flex-col bg-white text-[#071526] shadow-2xl"
          >
            {/* Header */}
            <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-slate-200 px-5">
              <Link to="/" onClick={onClose} className="flex items-center">
                <img
                  src="/assets/brand/master-key-logo-480.webp"
                  alt="Master Key — The Coolest Wind"
                  width={132}
                  height={48}
                  className="h-9 w-auto object-contain"
                />
              </Link>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close mobile navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-[#071526] transition hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Independently Scrollable Navigation Content */}
            <nav
              aria-label="Mobile navigation links"
              className="flex-1 overflow-y-auto overscroll-contain px-4 py-4"
            >
              <ul className="space-y-1">
                {MAIN_NAV_LINKS.map((item) => {
                  const Icon = LINK_ICONS[item.to] || Wind;

                  if (item.hasMegaMenu) {
                    return (
                      <li
                        key={item.to}
                        className="rounded-xl border border-slate-200/80 bg-[#F5F7FA]/60"
                      >
                        <div className="flex items-center">
                          <Link
                            to={item.to}
                            onClick={onClose}
                            className="flex min-h-[46px] flex-1 items-center gap-3 px-4 py-2.5 text-[15px] font-semibold text-[#071526]"
                          >
                            <Icon className="h-4 w-4 shrink-0 text-[#082B78]" />
                            <span>{item.label}</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => setCoolersExpanded((prev) => !prev)}
                            aria-expanded={coolersExpanded}
                            aria-controls="mobile-coolers-submenu"
                            aria-label="Expand Air Coolers submenu"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-r-xl text-[#082B78] hover:bg-[#EAF7FF]"
                          >
                            <ChevronDown
                              className={`h-5 w-5 transition-transform duration-200 ${
                                coolersExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {coolersExpanded && (
                          <div
                            id="mobile-coolers-submenu"
                            className="space-y-3 border-t border-slate-200/80 bg-white px-3 py-3"
                          >
                            {categories.map((group) => (
                              <div key={group.id}>
                                <Link
                                  to={`/air-coolers?capacity=${group.id}`}
                                  onClick={onClose}
                                  className="flex min-h-[44px] items-center justify-between rounded-lg bg-[#EAF7FF]/70 px-3 py-2 text-xs font-bold text-[#082B78]"
                                >
                                  <span>{group.label}</span>
                                  <span>{group.count} models</span>
                                </Link>
                                <ul className="mt-1 space-y-0.5 pl-2">
                                  {group.models.map((product) => (
                                    <li key={product.slug}>
                                      <Link
                                        to={`/air-coolers/${product.slug}`}
                                        onClick={onClose}
                                        className="flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[#071526] hover:bg-[#F5F7FA]"
                                      >
                                        <span>{product.modelNumber}</span>
                                        <span className="text-xs text-slate-500">
                                          {product.fanSize || `${product.fanSizeInches}"`}
                                        </span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        onClick={onClose}
                        className={({ isActive }) =>
                          `flex min-h-[46px] items-center justify-between rounded-xl px-4 py-2.5 text-[15px] font-semibold transition ${
                            isActive
                              ? 'bg-[#EAF7FF] text-[#082B78]'
                              : 'text-[#071526] hover:bg-[#F5F7FA]'
                          }`
                        }
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="h-4 w-4 shrink-0 text-[#082B78]" />
                          <span>{item.label}</span>
                        </span>
                        {item.to === '/compare' && selectedSlugs.length > 0 && (
                          <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#082B78] px-2 text-xs font-bold text-white">
                            {selectedSlugs.length}
                          </span>
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>

              {/* Primary CTA & Catalogue Download */}
              <div className="mt-5 space-y-2.5 border-t border-slate-200 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenQuote({ source: 'Mobile Sidebar CTA' });
                  }}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#082B78] px-4 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#06205a]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Get a Quote</span>
                </button>

                <a
                  href={BUSINESS_CONFIG.catalogue.pdfPath}
                  download={BUSINESS_CONFIG.catalogue.fileName}
                  onClick={onClose}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#071526]"
                >
                  <Download className="h-4 w-4 text-[#082B78]" />
                  <span>Download PDF Catalogue</span>
                </a>
              </div>

              {/* Maruti Sales & Service Business Information */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-4 text-xs text-slate-600">
                <p className="font-bold text-[#071526]">{BUSINESS_CONFIG.companyName}</p>
                <p className="mt-0.5 text-[11px] font-medium text-[#082B78]">
                  {BUSINESS_CONFIG.brandName} — {BUSINESS_CONFIG.tagline}
                </p>
                <div className="mt-2.5 flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#082B78]" />
                  <address className="not-italic leading-relaxed">
                    {BUSINESS_CONFIG.address.fullAddress}
                  </address>
                </div>
              </div>
            </nav>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
