import React from 'react';

/**
 * Unique Smart Farmer Logo:
 * Green Leaf + Paddy Field + Small Sun + Modern Agriculture Symbol
 */
export default function Logo({ className = 'h-10 w-10' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Smart Farmer Logo"
    >
      <defs>
        <linearGradient id="sfBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#065f46" />
        </linearGradient>
        <linearGradient id="sfSun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Modern Agriculture Emblem Shield/Rounded Badge */}
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#sfBg)" />
      <rect
        x="5"
        y="5"
        width="54"
        height="54"
        rx="13"
        fill="none"
        stroke="#bbf7d0"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />

      {/* Small Rising Sun */}
      <circle cx="46" cy="18" r="6" fill="url(#sfSun)" />
      <path
        d="M46 9 V11 M55 18 H53 M52.5 11.5 L51 13 M39.5 11.5 L41 13"
        stroke="#fef08a"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Paddy Field Terraces */}
      <path
        d="M10 46 Q26 39 54 44 L54 54 Q32 57 10 54 Z"
        fill="#15803d"
        opacity="0.95"
      />
      <path
        d="M10 49 Q28 43 54 48"
        fill="none"
        stroke="#86efac"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M12 53 Q30 48 52 52"
        fill="none"
        stroke="#bbf7d0"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.65"
      />

      {/* Green Leaf + Paddy Stalk Symbol */}
      <path
        d="M18 44 C18 27 29 16 41 15 C40 29 31 41 18 44 Z"
        fill="#4ade80"
      />
      <path
        d="M18 44 C24 34 31 24 41 15"
        fill="none"
        stroke="#052e16"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Paddy Grain Droplets */}
      <ellipse cx="26" cy="24" rx="2.1" ry="3.6" transform="rotate(-25 26 24)" fill="#fef08a" />
      <ellipse cx="32" cy="19" rx="2.1" ry="3.6" transform="rotate(-15 32 19)" fill="#fde047" />
    </svg>
  );
}
