// Shared icon props: 19x19, currentColor stroke, no fill — matches the nav rail's
// original hand-drawn set. Each icon is intentionally custom rather than a generic
// icon-library glyph, since several of them (tree, branch-weave, skull) carry
// specific meaning for this product.

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function ChatIcon(props) {
  return (
    <svg {...base} strokeWidth="1.7" {...props}>
      <path d="M21 11.5a8.4 8.4 0 0 1-8.9 8.4A9 9 0 0 1 3 21l1.3-3.9A8.4 8.4 0 1 1 21 11.5Z" />
    </svg>
  );
}

// "Система" — Yggdrasil-style tree: trunk, three-branch crown, three-root base.
// Drawn only with straight lines, echoing the rune-style wordmark logo.
export function TreeIcon(props) {
  return (
    <svg {...base} strokeWidth="1.5" {...props}>
      <line x1="12" y1="6" x2="12" y2="18" />
      <line x1="12" y1="9" x2="8" y2="5" />
      <line x1="12" y1="9" x2="16" y2="5" />
      <line x1="12" y1="6" x2="9" y2="2" />
      <line x1="12" y1="6" x2="15" y2="2" />
      <line x1="12" y1="6" x2="12" y2="2" />
      <line x1="12" y1="18" x2="8" y2="22" />
      <line x1="12" y1="18" x2="16" y2="22" />
      <line x1="12" y1="18" x2="12" y2="22" />
      <line x1="12" y1="15" x2="9" y2="19" />
      <line x1="12" y1="15" x2="15" y2="19" />
    </svg>
  );
}

export function ProfileIcon(props) {
  return (
    <svg {...base} strokeWidth="1.7" {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-7 8-7s8 3 8 7" />
    </svg>
  );
}

// "Настройки" — two interlacing branches (a detail of the same tree motif).
export function BranchWeaveIcon(props) {
  return (
    <svg {...base} strokeWidth="1.4" {...props}>
      <path d="M4 19c3-2 3-6 0-8 3-2 3-6 0-8" />
      <path d="M20 19c-3-2-3-6 0-8-3-2-3-6 0-8" />
      <line x1="6.5" y1="16.3" x2="9" y2="16.8" />
      <line x1="6.5" y1="7.7" x2="9" y2="7.2" />
      <line x1="17.5" y1="16.3" x2="15" y2="16.8" />
      <line x1="17.5" y1="7.7" x2="15" y2="7.2" />
    </svg>
  );
}

// "Стереть" — skull and crossbones. Jagged jaw + triangular nose avoid
// reading as a smiley face at small sizes.
export function SkullIcon(props) {
  return (
    <svg {...base} strokeWidth="1.3" {...props}>
      <line x1="3" y1="20" x2="17" y2="9" />
      <line x1="21" y1="20" x2="7" y2="9" />
      <circle cx="3" cy="20" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="17" cy="9" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="21" cy="20" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="7" cy="9" r="1.3" fill="currentColor" stroke="none" />
      <path
        fill="none"
        d="M7.5 3.5C7.5 1.5 9.5 0.5 12 0.5C14.5 0.5 16.5 1.5 16.5 3.5L16.5 9C16.5 10.3 15.9 11.3 15 12L15 13.2L14.2 13.2L14.2 14.2L13.4 14.2L13.4 15.2L10.6 15.2L10.6 14.2L9.8 14.2L9.8 13.2L9 13.2L9 12C8.1 11.3 7.5 10.3 7.5 9Z"
      />
      <circle cx="9.7" cy="7" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="14.3" cy="7" r="1.3" fill="currentColor" stroke="none" />
      <path d="M12 8.3 L11 10.3 L13 10.3 Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LockIcon(props) {
  return (
    <svg {...base} strokeWidth="1.7" {...props}>
      <rect x="4" y="10" width="16" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function ShieldIcon(props) {
  return (
    <svg {...base} strokeWidth="2" {...props}>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
    </svg>
  );
}

export function SendIcon(props) {
  return (
    <svg {...base} strokeWidth="2" {...props}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function MenuIcon(props) {
  return (
    <svg {...base} strokeWidth="1.8" {...props}>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export function PinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16 3l5 5-4 2-4 4 1 5-5-5-6 6-1-1 6-6-5-5 5 1 4-4 2-4z" />
    </svg>
  );
}

export function PencilIcon(props) {
  return (
    <svg {...base} strokeWidth="1.7" {...props}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

export function CheckIcon(props) {
  return (
    <svg {...base} strokeWidth="2" {...props}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
