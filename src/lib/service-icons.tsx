// Service icons, kept apart from services.tsx so the client-side Navbar can show them
// without bundling every service page's copy.

const washerIcon = (
  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <circle cx="12" cy="12" r="4" strokeWidth={1.5} />
    <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth={1.5} />
    <circle cx="17" cy="5" r="1" fill="currentColor" strokeWidth={0} />
    <circle cx="14.5" cy="5" r="1" fill="currentColor" strokeWidth={0} />
  </svg>
);

const dryerIcon = (
  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <circle cx="12" cy="12" r="5" strokeWidth={1.5} />
    <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeWidth={1.5} d="M12 7v1M12 16v1M7 12h1M16 12h1" />
  </svg>
);

const refrigeratorIcon = (
  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <rect x="4" y="2" width="16" height="20" rx="2" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 10h16" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 6v2M8 14v4" />
  </svg>
);

const dishwasherIcon = (
  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <rect x="3" y="4" width="18" height="17" rx="2" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9h18" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 4v5M15 4v5" />
  </svg>
);

const ovenIcon = (
  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <rect x="3" y="5" width="18" height="16" rx="2" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18" />
    <circle cx="7" cy="7.5" r="1" fill="currentColor" strokeWidth={0} />
    <circle cx="12" cy="7.5" r="1" fill="currentColor" strokeWidth={0} />
    <circle cx="17" cy="7.5" r="1" fill="currentColor" strokeWidth={0} />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 16h6" />
  </svg>
);

const microwaveIcon = (
  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth={1.5} />
    <rect x="5" y="8" width="10" height="8" rx="1" strokeWidth={1.5} />
    <path strokeLinecap="round" strokeWidth={1.5} d="M18 8v1M18 12v1M18 16v0.5" />
  </svg>
);

const otherIcon = (
  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
    />
  </svg>
);

export const SERVICE_ICONS = {
  'washer-repair': washerIcon,
  'dryer-repair': dryerIcon,
  'refrigerator-repair': refrigeratorIcon,
  'dishwasher-repair': dishwasherIcon,
  'oven-range-repair': ovenIcon,
  'microwave-repair': microwaveIcon,
  'more-appliances': otherIcon,
} as const;
