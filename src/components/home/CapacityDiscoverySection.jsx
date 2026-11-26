import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getProductCategories } from '../../services/productService';
import ProductVisual from '../common/ProductVisual';
import { Reveal } from '../common/Reveal';

const CAPACITY_TITLES = {
  '30-50': 'Compact Coolers',
  '51-75': 'Medium-Capacity Coolers',
  '76-130': 'Large-Capacity Coolers',
  '131-200': 'Extra-Large-Capacity Coolers',
};

export default function CapacityDiscoverySection() {
  const categories = getProductCategories();

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {categories.map((group, idx) => (
        <Reveal key={group.id} delay={idx * 0.05}>
          <Link
            to={`/air-coolers?capacity=${group.id}`}
            className="group relative flex h-full flex-col justify-between overflow-hidden border border-[#E5E0D9] bg-[#FAF9F7] p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[#082B78] hover:bg-white hover:shadow-md sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="bg-[#EAF5FF] px-3 py-1 text-[11px] font-bold text-[#082B78] uppercase">
                  {group.count} {group.count === 1 ? 'Model' : 'Models'}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1 group-hover:text-[#082B78]" />
              </div>

              <p className="mt-5 font-condensed text-5xl font-extrabold tracking-tight text-[#082B78]">
                {group.shortLabel}
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#1E2126]">
                {CAPACITY_TITLES[group.id] || group.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A4F57]">{group.description}</p>
            </div>

            {group.representativeProduct && (
              <div className="mt-6 flex h-48 items-center justify-center border border-[#EAE5DE] bg-white p-3">
                <ProductVisual
                  product={group.representativeProduct}
                  variant="card"
                  className="transition duration-500 group-hover:scale-105"
                />
              </div>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-[#EAE5DE] pt-4 text-xs font-bold text-[#082B78]">
              <span>View {group.label}</span>
              <span>Filter Range →</span>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
