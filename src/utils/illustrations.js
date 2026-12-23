// Utility functions for generating reliable, crisp agricultural SVG illustrations as data URIs

function encodeSvg(svg) {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function getCropIllustration({ label = 'Crop', accent = '#16a34a', bg = '#dcfce7', type = 'leaf' }) {
  const safeLabel = String(label).slice(0, 18);
  const icons = {
    paddy: `<path d="M44 74 C44 50 56 34 68 22 M44 74 C44 54 34 38 26 28" stroke="${accent}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
            <ellipse cx="64" cy="26" rx="5" ry="9" transform="rotate(28 64 26)" fill="#eab308"/>
            <ellipse cx="55" cy="36" rx="5" ry="9" transform="rotate(35 55 36)" fill="#eab308"/>
            <ellipse cx="32" cy="34" rx="5" ry="9" transform="rotate(-30 32 34)" fill="#eab308"/>
            <ellipse cx="39" cy="44" rx="5" ry="9" transform="rotate(-24 39 44)" fill="#eab308"/>`,
    round: `<circle cx="48" cy="46" r="20" fill="${accent}" opacity="0.9"/>
            <path d="M48 26 C52 18 60 18 62 22 C56 26 52 26 48 26 Z" fill="#15803d"/>
            <circle cx="42" cy="40" r="4" fill="#ffffff" opacity="0.35"/>`,
    pod: `<path d="M28 56 C32 34 52 24 68 34 C64 56 44 66 28 56 Z" fill="${accent}" opacity="0.92"/>
          <circle cx="41" cy="47" r="4.5" fill="#fef08a" opacity="0.85"/>
          <circle cx="52" cy="41" r="4.5" fill="#fef08a" opacity="0.85"/>`,
    tree: `<rect x="44" y="46" width="8" height="28" rx="3" fill="#78350f"/>
           <circle cx="48" cy="34" r="18" fill="${accent}" opacity="0.9"/>
           <circle cx="36" cy="40" r="12" fill="${accent}" opacity="0.85"/>
           <circle cx="60" cy="40" r="12" fill="${accent}" opacity="0.85"/>`,
    bottle: `<rect x="38" y="20" width="20" height="8" rx="2" fill="#0f766e"/>
             <path d="M36 28 L60 28 L64 40 L64 72 C64 75 61 78 58 78 L38 78 C35 78 32 75 32 72 L32 40 Z" fill="${accent}" opacity="0.9"/>
             <rect x="37" y="44" width="22" height="20" rx="3" fill="#ffffff" opacity="0.88"/>
             <path d="M48 49 C52 54 52 59 48 61 C44 59 44 54 48 49 Z" fill="${accent}"/>`,
    powder: `<path d="M26 72 L34 30 L62 30 L70 72 Z" fill="${accent}" opacity="0.9"/>
             <rect x="32" y="24" width="32" height="8" rx="2" fill="#065f46"/>
             <circle cx="48" cy="52" r="11" fill="#ffffff" opacity="0.88"/>
             <circle cx="45" cy="54" r="2" fill="${accent}"/>
             <circle cx="51" cy="54" r="2" fill="${accent}"/>
             <circle cx="48" cy="48" r="2" fill="${accent}"/>`,
    natural: `<circle cx="48" cy="48" r="24" fill="${bg}" stroke="${accent}" stroke-width="2.5"/>
              <path d="M48 66 C48 48 60 36 66 28 C52 30 38 40 36 56 C40 58 44 62 48 66 Z" fill="${accent}"/>
              <path d="M48 66 C44 52 34 44 28 38 C32 50 38 60 48 66 Z" fill="#15803d" opacity="0.75"/>`,
    leaf: `<path d="M28 66 C30 38 48 24 68 24 C66 48 52 66 28 66 Z" fill="${accent}" opacity="0.92"/>
           <path d="M28 66 L58 34" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.75"/>`,
  };

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="192" height="192">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="#ffffff"/>
      </linearGradient>
    </defs>
    <rect width="96" height="96" rx="16" fill="url(#g)"/>
    <circle cx="78" cy="18" r="14" fill="${accent}" opacity="0.1"/>
    <circle cx="16" cy="80" r="18" fill="${accent}" opacity="0.08"/>
    ${icons[type] || icons.leaf}
    <rect x="8" y="76" width="80" height="14" rx="7" fill="${accent}" opacity="0.14"/>
    <text x="48" y="86" font-family="Arial, sans-serif" font-size="8.5" font-weight="700" text-anchor="middle" fill="#14532d">${safeLabel}</text>
  </svg>`;

  return encodeSvg(svg);
}
