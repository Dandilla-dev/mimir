/**
 * Renders the shared <pattern id="selbu"> once. Any NordicPatternLayer
 * elsewhere in the tree references it via fill="url(#selbu)" — SVG ids
 * resolve document-wide, so a single definition is enough for the whole app.
 */
export default function NordicDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="selbu" width="64" height="64" patternUnits="userSpaceOnUse">
          <g stroke="#7FA08A" strokeWidth="1" fill="none">
            <path
              d="M32 6 L32 26 M32 38 L32 58 M6 32 L26 32 M38 32 L58 32
                 M14 14 L24 24 M40 24 L50 14 M14 50 L24 40 M40 40 L50 50"
            />
            <path d="M32 16 L38 24 L32 32 L26 24 Z" />
            <path d="M32 32 L38 40 L32 48 L26 40 Z" />
          </g>
        </pattern>
      </defs>
    </svg>
  );
}
