import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Search, SlidersHorizontal, RotateCcw, Wind } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ProductCard from '../components/common/ProductCard';
import { getProducts } from '../services/productService';
import { CAPACITY_GROUPS } from '../data/navigation';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';
import { useQuoteModal } from '../components/layout/Layout';

export default function AirCoolersPage() {
  const prefersReduced = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const { openQuote } = useQuoteModal();
  const products = getProducts();

  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [capacityFilter, setCapacityFilter] = useState(() => searchParams.get('capacity') || 'all');
  const [fanFilter, setFanFilter] = useState('all');
  const [inverterOnly, setInverterOnly] = useState(false);
  const [featureFilter, setFeatureFilter] = useState('all');
  const [sortBy, setSortBy] = useState('capacity-asc');

  useEffect(() => {
    const cap = searchParams.get('capacity');
    const q = searchParams.get('q');
    if (cap && CAPACITY_GROUPS.some((g) => g.id === cap)) {
      setCapacityFilter(cap);
    } else if (!cap) {
      setCapacityFilter('all');
    }
    if (q !== null) {
      setQuery(q);
    }
  }, [searchParams]);

  const hasFilterQueryParams = Boolean(searchParams.toString());

  const filteredProducts = useMemo(() => {
    const qNorm = query.trim().toLowerCase();
    const list = products.filter((p) => {
      if (
        qNorm &&
        !p.name.toLowerCase().includes(qNorm) &&
        !p.modelNumber.toLowerCase().includes(qNorm) &&
        !p.category.toLowerCase().includes(qNorm)
      ) {
        return false;
      }
      if (capacityFilter !== 'all' && p.capacityGroup !== capacityFilter) {
        return false;
      }
      if (fanFilter !== 'all') {
        if (fanFilter === '20-plus') {
          if (p.fanSizeInches < 20) return false;
        } else if (String(p.fanSizeInches) !== fanFilter) {
          return false;
        }
      }
      if (inverterOnly && !p.inverterCompatible) {
        return false;
      }
      if (featureFilter === 'collapsible-louvers' && !p.collapsibleLouvers) return false;
      if (featureFilter === '4-side-honeycomb' && p.honeycombSides !== '4 Side') return false;
      if (featureFilter === 'verified-only' && p.specificationStatus !== 'verified') return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'capacity-asc') return a.advertisedCapacity - b.advertisedCapacity;
      if (sortBy === 'capacity-desc') return b.advertisedCapacity - a.advertisedCapacity;
      if (sortBy === 'fan-desc') return b.fanSizeInches - a.fanSizeInches;
      return a.name.localeCompare(b.name);
    });
  }, [products, query, capacityFilter, fanFilter, inverterOnly, featureFilter, sortBy]);

  const clearAll = () => {
    setQuery('');
    setCapacityFilter('all');
    setFanFilter('all');
    setInverterOnly(false);
    setFeatureFilter('all');
    setSortBy('capacity-asc');
    if (hasFilterQueryParams) {
      setSearchParams({});
    }
  };

  const hasActiveFilters =
    query !== '' ||
    capacityFilter !== 'all' ||
    fanFilter !== 'all' ||
    inverterOnly ||
    featureFilter !== 'all';

  return (
    <>
      <SeoHead
        title="Master Key Air Coolers Catalogue (All 13 Models) | Maruti Sales & Service"
        description="Browse all 13 Master Key evaporative air coolers from 30L to 200L class. Filter by capacity, fan size, inverter compatibility, and verified features."
        keywords="Master Key air coolers, Master Key cooler catalogue, air cooler in Bharuch, honeycomb air cooler Gujarat"
        canonicalPath="/air-coolers"
        noindex={hasFilterQueryParams}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Air Coolers', path: '/air-coolers' },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EAF7FF]/70 to-white py-10 sm:py-12">
        <Container>
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Air Coolers' }]} />
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#071526] sm:text-5xl">
                Master Key Air Coolers
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                Explore all 13 models in the Master Key catalogue—featuring Honeycomb 7090 cooling
                pads, heavy castor wheels, and inverter support on applicable units.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openQuote({ source: 'Air Coolers Listing Header' })}
              className="inline-flex items-center justify-center self-start rounded-xl bg-[#082B78] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#06205a]"
            >
              Product Enquiry / Get a Quote
            </button>
          </div>
        </Container>
      </section>

      <section className="bg-[#F5F7FA] py-10 sm:py-14">
        <Container>
          {/* Filter Bar */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs sm:p-6">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#071526]">
                <SlidersHorizontal className="h-4 w-4 text-[#082B78]" />
                <span>Filter & Sort Coolers</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-slate-500">
                  Showing {filteredProducts.length} of {products.length} models
                </span>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#082B78] hover:bg-[#EAF7FF]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Clear Filters
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <div className="relative min-w-0">
                <label htmlFor="cooler-search" className="sr-only">
                  Search by model name
                </label>
                <Search className="pointer-events-none absolute top-3.5 left-3 h-4 w-4 text-slate-400" />
                <input
                  id="cooler-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search model (e.g. Yuvi 70)"
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 py-2.5 pr-3 pl-9 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="filter-capacity" className="sr-only">
                  Filter by capacity
                </label>
                <select
                  id="filter-capacity"
                  value={capacityFilter}
                  onChange={(e) => setCapacityFilter(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
                >
                  <option value="all">All Capacities (30–200L)</option>
                  {CAPACITY_GROUPS.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0">
                <label htmlFor="filter-fan" className="sr-only">
                  Filter by fan size
                </label>
                <select
                  id="filter-fan"
                  value={fanFilter}
                  onChange={(e) => setFanFilter(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
                >
                  <option value="all">All Fan Sizes</option>
                  <option value="12">12&quot; Fan (2600 RPM)</option>
                  <option value="16">16&quot; Fan (1350 RPM)</option>
                  <option value="18">18&quot; Fan (1350 RPM)</option>
                  <option value="20-plus">20&quot; – 28&quot; Commercial Fans</option>
                </select>
              </div>

              <div className="min-w-0">
                <label htmlFor="filter-feature" className="sr-only">
                  Filter by verified feature
                </label>
                <select
                  id="filter-feature"
                  value={featureFilter}
                  onChange={(e) => setFeatureFilter(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
                >
                  <option value="all">All Verified Features</option>
                  <option value="collapsible-louvers">Collapsible Louvers</option>
                  <option value="4-side-honeycomb">4-Side Honeycomb Pads</option>
                  <option value="verified-only">100% Spec Verified Models</option>
                </select>
              </div>

              <div className="min-w-0">
                <label htmlFor="sort-coolers" className="sr-only">
                  Sort by capacity
                </label>
                <select
                  id="sort-coolers"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
                >
                  <option value="capacity-asc">Sort: Capacity (Low to High)</option>
                  <option value="capacity-desc">Sort: Capacity (High to Low)</option>
                  <option value="fan-desc">Sort: Largest Fan First</option>
                  <option value="name-asc">Sort: Model Name (A–Z)</option>
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#071526]">
                <input
                  type="checkbox"
                  checked={inverterOnly}
                  onChange={(e) => setInverterOnly(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-[#082B78] focus:ring-[#082B78]"
                />
                <span>Works on Inverter Only</span>
              </label>
              <p className="text-xs text-slate-500">
                Check up to 3 models to compare specifications side by side.
              </p>
            </div>
          </div>

          {/* 4-column desktop grid */}
          {filteredProducts.length > 0 ? (
            <motion.div
              layout={!prefersReduced}
              className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence>
                {filteredProducts.map((product) => (
                  <motion.div
                    key={product.slug}
                    layout={!prefersReduced}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-12 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF7FF] text-[#082B78]">
                <Wind className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#071526]">
                No coolers matched your current filters
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Try clearing your search or broadening the capacity and fan size selections.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#082B78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#06205a]"
              >
                <RotateCcw className="h-4 w-4" />
                Reset All Filters
              </button>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
