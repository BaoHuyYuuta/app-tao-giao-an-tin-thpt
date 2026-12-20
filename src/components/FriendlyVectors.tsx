/**
 * Custom editorial vector illustrations matched to the warm cream/peach/terracotta/sage palette.
 * Lightweight, crisp at any screen resolution, zero external network dependencies.
 */

export function StepCameraVector({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="18" fill="#FDE6D2" />
      <rect x="14" y="21" width="36" height="27" rx="7" fill="#FFFFFF" stroke="#2D241E" strokeWidth="2.2" />
      <path d="M23 21l3-6h12l3 6" fill="#F2B138" stroke="#2D241E" strokeWidth="2.2" strokeLinejoin="round" />
      <circle cx="32" cy="34.5" r="8" fill="#D96B38" stroke="#2D241E" strokeWidth="2.2" />
      <circle cx="32" cy="34.5" r="3.2" fill="#FFF9F2" />
      <circle cx="43" cy="27.5" r="2" fill="#5E8B6E" />
    </svg>
  );
}

export function StepBranchVector({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="18" fill="#E6EFE7" />
      <path
        d="M20 46V28c0-4 3.2-7 7.2-7h9.6"
        stroke="#2D241E"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M20 35h16.8c4 0 7.2-3.2 7.2-7.2V24"
        stroke="#2D241E"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="20" cy="46" r="5" fill="#D96B38" stroke="#2D241E" strokeWidth="2.2" />
      <rect x="35" y="15" width="12" height="12" rx="4" fill="#F2B138" stroke="#2D241E" strokeWidth="2.2" />
      <circle cx="44" cy="37" r="6" fill="#5E8B6E" stroke="#2D241E" strokeWidth="2.2" />
      <path d="M41.3 37l2 2 3.5-4" stroke="#FFF9F2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StepExportVector({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="18" fill="#FDF0D5" />
      <rect x="17" y="13" width="26" height="34" rx="5" fill="#FFFFFF" stroke="#2D241E" strokeWidth="2.2" />
      <path d="M23 22h14M23 29h14M23 36h9" stroke="#D96B38" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="43" cy="41" r="10" fill="#5E8B6E" stroke="#2D241E" strokeWidth="2.2" />
      <path
        d="M43 36.5v8.5M39.5 41.5L43 45l3.5-3.5"
        stroke="#FFF9F2"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TextbookStackVector({ className = 'h-20 w-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 112 88" fill="none" className={className} aria-hidden="true">
      <ellipse cx="56" cy="76" rx="44" ry="7" fill="#EFE2D5" />
      {/* Bottom book */}
      <rect x="16" y="54" width="76" height="17" rx="5" fill="#5E8B6E" stroke="#2D241E" strokeWidth="2.2" />
      <rect x="23" y="58" width="60" height="9" rx="2.5" fill="#FFF9F2" />
      <path d="M30 62.5h36" stroke="#C7D7CA" strokeWidth="2" strokeLinecap="round" />
      {/* Middle book */}
      <rect x="22" y="35" width="72" height="18" rx="5" fill="#F2B138" stroke="#2D241E" strokeWidth="2.2" />
      <rect x="30" y="39" width="54" height="10" rx="2.5" fill="#FFF9F2" />
      <path d="M37 44h28" stroke="#EED8AB" strokeWidth="2" strokeLinecap="round" />
      {/* Top book */}
      <rect x="18" y="16" width="68" height="18" rx="5" fill="#D96B38" stroke="#2D241E" strokeWidth="2.2" />
      <rect x="25" y="20" width="52" height="10" rx="2.5" fill="#FFF9F2" />
      <path d="M63 16v18l5-4 5 4V16" fill="#FDE6D2" stroke="#2D241E" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Friendly dot & leaf accent */}
      <circle cx="96" cy="24" r="5" fill="#FDE6D2" stroke="#2D241E" strokeWidth="1.8" />
      <circle cx="14" cy="40" r="3" fill="#D96B38" />
    </svg>
  );
}

export function CircularsVector({ className = 'h-20 w-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 112 88" fill="none" className={className} aria-hidden="true">
      <ellipse cx="56" cy="76" rx="42" ry="7" fill="#EFE2D5" />
      <rect x="28" y="14" width="48" height="58" rx="7" fill="#FFFFFF" stroke="#2D241E" strokeWidth="2.2" />
      <rect x="36" y="24" width="32" height="5" rx="2.5" fill="#FDE6D2" />
      <path d="M36 37h32M36 45h26M36 53h20" stroke="#D5C4B4" strokeWidth="2.4" strokeLinecap="round" />
      {/* Wax / verified seal */}
      <circle cx="75" cy="57" r="14" fill="#F2B138" stroke="#2D241E" strokeWidth="2.2" />
      <path d="M68 68l-2 10 9-4 9 4-2-10" fill="#D96B38" stroke="#2D241E" strokeWidth="2" strokeLinejoin="round" />
      <path d="M69.5 57l3.8 3.8 7.2-7.6" stroke="#2D241E" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Small olive branch motif */}
      <path d="M18 46c3-8 8-14 10-16" stroke="#5E8B6E" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="18" cy="36" rx="5" ry="3" transform="rotate(-35 18 36)" fill="#5E8B6E" />
      <ellipse cx="22" cy="48" rx="5" ry="3" transform="rotate(-25 22 48)" fill="#8CB197" />
    </svg>
  );
}

export function EmptyPlansVector({ className = 'h-28 w-36' }: { className?: string }) {
  return (
    <svg viewBox="0 0 144 108" fill="none" className={className} aria-hidden="true">
      <ellipse cx="72" cy="94" rx="50" ry="8" fill="#F2E4D6" />
      <path
        d="M28 34c0-5 4-9 9-9h23l8 9h39c5 0 9 4 9 9v38c0 5-4 9-9 9H37c-5 0-9-4-9-9V34Z"
        fill="#FDE6D2"
        stroke="#2D241E"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="44" y="18" width="52" height="46" rx="6" fill="#FFFFFF" stroke="#2D241E" strokeWidth="2.2" />
      <path d="M54 30h32M54 39h24M54 48h16" stroke="#D96B38" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M24 52c0-4 3.5-7 7.5-7h81c4 0 7.5 3 7.5 7l-4 30c-.6 4.6-4.4 8-9 8H37c-4.6 0-8.4-3.4-9-8l-4-30Z"
        fill="#FFFFFF"
        stroke="#2D241E"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="72" cy="67" r="9" fill="#F2B138" stroke="#2D241E" strokeWidth="2" />
      <path d="M72 63v8M68 67h8" stroke="#2D241E" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="116" cy="24" r="5" fill="#5E8B6E" />
      <circle cx="24" cy="22" r="4" fill="#F2B138" />
    </svg>
  );
}

export function CommunityShareVector({ className = 'h-24 w-32' }: { className?: string }) {
  return (
    <svg viewBox="0 0 128 96" fill="none" className={className} aria-hidden="true">
      <ellipse cx="64" cy="84" rx="46" ry="7" fill="#F2E4D6" />
      <rect x="18" y="28" width="38" height="44" rx="6" fill="#FFF1E4" stroke="#2D241E" strokeWidth="2" />
      <rect x="72" y="28" width="38" height="44" rx="6" fill="#E6EFE7" stroke="#2D241E" strokeWidth="2" />
      <rect x="44" y="16" width="40" height="54" rx="6" fill="#FFFFFF" stroke="#2D241E" strokeWidth="2.2" />
      <path d="M53 30h22M53 39h18M53 48h12" stroke="#D96B38" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="64" cy="59" r="5" fill="#F2B138" stroke="#2D241E" strokeWidth="1.8" />
      <circle cx="26" cy="18" r="4" fill="#D96B38" />
      <circle cx="104" cy="18" r="5" fill="#5E8B6E" />
    </svg>
  );
}

export function StandardDocVector({ className = 'h-14 w-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="18" fill="#FDE6D2" />
      <rect x="16" y="13" width="28" height="36" rx="5" fill="#FFFFFF" stroke="#2D241E" strokeWidth="2.1" />
      <rect x="22" y="21" width="16" height="4" rx="2" fill="#F2B138" />
      <path d="M22 31h16M22 37h12M22 43h8" stroke="#CBB9A8" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="44" cy="43" r="9.5" fill="#5E8B6E" stroke="#2D241E" strokeWidth="2.1" />
      <path d="M40 43l2.6 2.6 5.4-5.4" stroke="#FFF9F2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WordPdfExportVector({ className = 'h-14 w-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="18" fill="#FDF0D5" />
      <rect x="13" y="17" width="22" height="29" rx="4.5" fill="#FFFFFF" stroke="#2D241E" strokeWidth="2" />
      <path d="M18 25h12M18 31h10M18 37h7" stroke="#D96B38" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="28" y="20" width="23" height="29" rx="4.5" fill="#D96B38" stroke="#2D241E" strokeWidth="2" />
      <path d="M39.5 29v10M35.5 35.5l4 4 4-4" stroke="#FFF9F2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CloudSyncVector({ className = 'h-14 w-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="18" fill="#E6EFE7" />
      <path
        d="M21 41h23a8 8 0 0 0 1.4-15.88A11 11 0 0 0 24.1 22.8 8.5 8.5 0 0 0 21 41Z"
        fill="#FFFFFF"
        stroke="#2D241E"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="34" r="6.5" fill="#F2B138" stroke="#2D241E" strokeWidth="1.9" />
      <path d="M29.6 34l1.7 1.7 3.5-3.6" stroke="#2D241E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 46h16" stroke="#5E8B6E" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="48" cy="18" r="3.5" fill="#D96B38" />
    </svg>
  );
}

export function BotanicalCornerSvg({ className = 'h-24 w-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path
        d="M118 118C90 92 78 58 76 16"
        stroke="#5E8B6E"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.45"
      />
      <ellipse cx="64" cy="34" rx="14" ry="7" transform="rotate(-38 64 34)" fill="#5E8B6E" fillOpacity="0.18" />
      <ellipse cx="90" cy="48" rx="14" ry="7" transform="rotate(28 90 48)" fill="#5E8B6E" fillOpacity="0.14" />
      <ellipse cx="68" cy="72" rx="16" ry="7.5" transform="rotate(-24 68 72)" fill="#D96B38" fillOpacity="0.12" />
      <ellipse cx="96" cy="86" rx="15" ry="7" transform="rotate(24 96 86)" fill="#F2B138" fillOpacity="0.18" />
      <circle cx="48" cy="52" r="4" fill="#F2B138" fillOpacity="0.28" />
      <circle cx="88" cy="20" r="3.5" fill="#D96B38" fillOpacity="0.25" />
    </svg>
  );
}

