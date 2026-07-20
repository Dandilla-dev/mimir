/**
 * A faint decorative layer using the shared Selbu-rose pattern (see
 * NordicDefs). Drop it as the first child of any `relative` container
 * to give that surface the same subtle nordic texture as the page background.
 */
export default function NordicPatternLayer({ opacity = 0.07, className = "" }) {
  return (
    <svg
      className={`absolute inset-0 w-full h-full pointer-events-none z-0 ${className}`}
      style={{ opacity }}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="100%" height="100%" fill="url(#selbu)" />
    </svg>
  );
}
