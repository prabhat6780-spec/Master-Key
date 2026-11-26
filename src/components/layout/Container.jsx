/**
 * Reusable wide responsive layout container matching 1600-1720px desktop guidelines.
 * Narrow variant (`max-w-4xl`) is used strictly for long-form blog articles and legal text.
 */
export default function Container({
  children,
  size = 'wide',
  className = '',
  as: Component = 'div',
}) {
  const widthClass =
    size === 'narrow'
      ? 'max-w-4xl px-4 sm:px-6 md:px-8'
      : 'max-w-[1680px] px-4 sm:px-5 md:px-8 lg:px-12 xl:px-16';

  return <Component className={`mx-auto w-full ${widthClass} ${className}`}>{children}</Component>;
}
