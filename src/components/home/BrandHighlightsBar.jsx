import { Wind, Snowflake, ShieldCheck, Leaf } from 'lucide-react';
import Container from '../layout/Container';

const COVER_FEATURES = [
  {
    icon: Wind,
    top: 'POWERFUL',
    bottom: 'AIR DELIVERY',
  },
  {
    icon: Snowflake,
    top: 'EFFICIENT',
    bottom: 'COOLING',
  },
  {
    icon: ShieldCheck,
    top: 'RELIABLE',
    bottom: 'PERFORMANCE',
  },
  {
    icon: Leaf,
    top: 'COMFORT',
    bottom: 'FOR EVERY SPACE',
  },
];

/**
 * Recreates the four circular icon highlights along the bottom of PDF Page 1.
 */
export default function BrandHighlightsBar() {
  return (
    <section
      id="highlights"
      aria-label="Master Key core brand highlights"
      className="border-b border-[#E5E0D9] bg-white py-8 sm:py-10"
    >
      <Container>
        <div className="grid grid-cols-2 gap-y-6 lg:grid-cols-4 lg:divide-x lg:divide-[#DDD7CE]">
          {COVER_FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.top}
                className="flex flex-col items-center justify-center px-3 text-center sm:px-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0077D9]/35 bg-[#EAF5FF] text-[#0077D9]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-3 font-condensed text-base leading-tight font-bold tracking-wide text-[#0077D9] uppercase sm:text-lg">
                  {item.top}
                </p>
                <p className="text-[11px] font-semibold tracking-wider text-[#4A4F57] uppercase sm:text-xs">
                  {item.bottom}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
