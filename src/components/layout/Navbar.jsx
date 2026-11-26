import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X, Scale, ArrowRight } from 'lucide-react';
import { MAIN_NAV_LINKS } from '../../data/navigation';
import { getProductCategories } from '../../services/productService';
import { useCompare } from '../../context/CompareContext';
import Container from './Container';
import MobileNavigation from './MobileNavigation';

/**
 * Premium white sticky navbar matching the Master Key PDF catalogue identity.
 * Desktop height: 80px (76-84px), Mobile height: 68px (64-72px).
 */
export default function Navbar({ onOpenQuote, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hamburgerBtnRef = useRef(null);
  const { selectedSlugs } = useCompare();
  const location = useLocation();
  const categories = getProductCategories();

  useEffect(() => {
    setMegaOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!megaOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [megaOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b border-[#E5E0D9] bg-white/95 text-[#1E2126] backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_6px_24px_rgba(8,43,120,0.07)]' : ''
        }`}
      >
        <Container className="flex h-[68px] items-center justify-between gap-4 lg:h-20">
          {/* Original Master Key Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center rounded-lg focus-visible:outline-[#082B78]"
            aria-label="Master Key — The Coolest Wind Home"
          >
            <picture>
              <source srcSet="/assets/brand/master-key-logo-480.avif" type="image/avif" />
              <img
                src="/assets/brand/master-key-logo-480.webp"
                alt="Master Key — The Coolest Wind"
                width={185}
                height={68}
                className="w-[132px] object-contain sm:w-[142px] lg:h-12 lg:w-auto"
              />
            </picture>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex xl:gap-5">
            {MAIN_NAV_LINKS.map((item) => {
              if (item.hasMegaMenu) {
                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <div className="flex items-center">
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `group relative inline-flex items-center gap-1 px-2.5 py-2 text-sm font-semibold whitespace-nowrap transition ${
                            isActive ? 'text-[#082B78]' : 'text-[#1E2126] hover:text-[#082B78]'
                          }`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span>{item.label}</span>
                            <span
                              className={`absolute inset-x-2.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-[#082B78] transition-transform duration-200 ${
                                isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                              }`}
                            />
                          </>
                        )}
                      </NavLink>
                      <button
                        type="button"
                        aria-expanded={megaOpen}
                        aria-label="Toggle Air Coolers capacity menu"
                        onClick={() => setMegaOpen((prev) => !prev)}
                        className="-ml-1 rounded-md p-1 text-slate-500 transition hover:text-[#082B78]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            megaOpen ? 'rotate-180 text-[#082B78]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence>
                      {megaOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.18 }}
                          className="fixed inset-x-0 top-20 z-50 border-b border-[#E5E0D9] bg-white text-[#1E2126] shadow-2xl"
                        >
                          <Container className="py-8">
                            <div className="mb-5 flex items-center justify-between border-b border-[#EAE5DE] pb-4">
                              <div>
                                <p className="text-xs font-bold tracking-wider text-[#082B78] uppercase">
                                  Browse by Advertised Tank Capacity
                                </p>
                                <p className="mt-0.5 text-sm text-slate-600">
                                  All 13 Master Key air coolers from the official catalogue
                                </p>
                              </div>
                              <Link
                                to="/air-coolers"
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#EAF5FF] px-4 py-2 text-xs font-bold text-[#082B78] transition hover:bg-[#082B78] hover:text-white"
                              >
                                Explore All 13 Coolers <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>

                            <div className="grid grid-cols-4 gap-6">
                              {categories.map((group) => (
                                <div
                                  key={group.id}
                                  className="rounded-xl border border-[#EAE5DE] bg-[#F7F5F2] p-4 transition hover:border-[#082B78]/30"
                                >
                                  <Link
                                    to={`/air-coolers?capacity=${group.id}`}
                                    className="block text-sm font-bold text-[#082B78] hover:underline"
                                  >
                                    {group.label}
                                  </Link>
                                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                                    {group.description}
                                  </p>
                                  <ul className="mt-3 space-y-1 border-t border-[#EAE5DE] pt-3">
                                    {group.models.map((product) => (
                                      <li key={product.slug}>
                                        <Link
                                          to={`/air-coolers/${product.slug}`}
                                          className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-medium text-[#1E2126] transition hover:bg-white hover:text-[#082B78]"
                                        >
                                          <span>{product.modelNumber}</span>
                                          <span className="text-slate-500">
                                            {product.fanSize || `${product.fanSizeInches}"`}
                                          </span>
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </Container>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `group relative inline-flex items-center gap-1.5 px-2.5 py-2 text-sm font-semibold whitespace-nowrap transition ${
                      isActive ? 'text-[#082B78]' : 'text-[#1E2126] hover:text-[#082B78]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {item.to === '/compare' && selectedSlugs.length > 0 && (
                        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#082B78] px-1.5 text-[11px] font-bold text-white">
                          {selectedSlugs.length}
                        </span>
                      )}
                      <span
                        className={`absolute inset-x-2.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-[#082B78] transition-transform duration-200 ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => onOpenQuote({ source: 'Navbar CTA' })}
              className="rounded-lg bg-[#082B78] px-5 py-2.5 text-sm font-semibold text-white shadow-2xs transition hover:bg-[#06205a]"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            {selectedSlugs.length > 0 && (
              <Link
                to="/compare"
                aria-label={`Compare ${selectedSlugs.length} selected coolers`}
                className="inline-flex h-11 items-center gap-1 rounded-lg border border-[#EAE5DE] bg-[#EAF5FF] px-3 text-xs font-bold text-[#082B78]"
              >
                <Scale className="h-4 w-4" />
                <span>{selectedSlugs.length}</span>
              </Link>
            )}
            <button
              ref={hamburgerBtnRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E0D9] bg-white text-[#1E2126] transition hover:bg-[#F7F5F2]"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </Container>
      </header>

      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        returnFocusRef={hamburgerBtnRef}
        onOpenQuote={onOpenQuote}
      />
    </>
  );
}
