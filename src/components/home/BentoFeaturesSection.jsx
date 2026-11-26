import { Wind, Droplets, Gauge, Move, BatteryCharging, SlidersHorizontal } from 'lucide-react';
import { BENTO_FEATURES } from '../../data/sections';
import { getProductBySlug } from '../../services/productService';
import ProductVisual from '../common/ProductVisual';
import { Reveal } from '../common/Reveal';

const ICON_MAP = {
  'powerful-air-delivery': Wind,
  'honeycomb-media': Droplets,
  'tank-capacity': Gauge,
  mobility: Move,
  inverter: BatteryCharging,
  'adjustable-airflow': SlidersHorizontal,
};

export default function BentoFeaturesSection() {
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {BENTO_FEATURES.map((item, idx) => {
        const Icon = ICON_MAP[item.id] || Wind;
        const product = getProductBySlug(item.imageSlug);

        const themeClasses =
          item.theme === 'ice'
            ? 'bg-[#EAF5FF] text-[#1E2126] border-[#C9E2F8]'
            : item.theme === 'dark' || item.theme === 'accent'
              ? 'bg-[#EAE5DE] text-[#1E2126] border-[#DDD7CE]'
              : 'bg-[#FAF9F7] text-[#1E2126] border-[#E5E0D9]';

        const isWide = item.span.includes('12') || item.span.includes('7');

        return (
          <Reveal key={item.id} delay={idx * 0.04} className={item.span}>
            <article
              className={`group relative flex h-full flex-col justify-between overflow-hidden border p-6 transition hover:shadow-md sm:p-8 ${themeClasses}`}
            >
              <div className={`grid gap-6 ${isWide ? 'sm:grid-cols-12 sm:items-center' : ''}`}>
                <div className={isWide ? 'sm:col-span-7' : ''}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-bold tracking-wider text-[#082B78] uppercase ring-1 ring-[#DDD7CE]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.eyebrow}
                    </span>

                    <span className="text-xs font-bold text-[#0077D9]">{item.highlightStat}</span>
                  </div>

                  <h3 className="mt-4 font-condensed text-2xl font-extrabold tracking-tight text-[#1E2126] uppercase sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A4F57]">{item.description}</p>
                </div>

                {product && (
                  <div
                    className={`flex items-center justify-center ${
                      isWide ? 'h-48 sm:col-span-5 sm:h-56' : 'mt-4 h-44'
                    }`}
                  >
                    <ProductVisual
                      product={product}
                      variant="card"
                      className="transition duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
