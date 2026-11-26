import { useReducedMotion } from 'framer-motion';

/**
 * Subtle PDF-inspired blue cooling airflow & ice accent.
 * Uses extracted catalogue airflow illustration paired with lightweight SVG motion.
 */
export default function AirflowAnimation({ showIce = false, className = '' }) {
  const prefersReduced = useReducedMotion();

  return (
    <div aria-hidden="true" className={`pointer-events-none relative select-none ${className}`}>
      <div className={prefersReduced ? '' : 'mk-breeze-float'}>
        <picture>
          <source srcSet="/assets/features/blue-airflow-ribbon.avif" type="image/avif" />
          <img
            src="/assets/features/blue-airflow-ribbon.webp"
            alt=""
            width={706}
            height={163}
            loading="lazy"
            className="h-auto w-full max-w-[440px] object-contain opacity-85"
          />
        </picture>
      </div>

      {showIce && (
        <picture className="absolute right-0 -bottom-2">
          <source srcSet="/assets/features/ice-cubes-cooling.avif" type="image/avif" />
          <img
            src="/assets/features/ice-cubes-cooling.webp"
            alt=""
            width={160}
            height={87}
            loading="lazy"
            className="h-auto w-28 object-contain sm:w-36"
          />
        </picture>
      )}
    </div>
  );
}
