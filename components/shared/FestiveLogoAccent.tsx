import { useId } from 'react';

export function SantaHat({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const bodyGrad = `hat-body-${uid}`;
  const shadeGrad = `hat-shade-${uid}`;
  const pomGlow = `hat-glow-${uid}`;

  return (
    <svg
      viewBox="0 0 80 62"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={bodyGrad} x1="16" y1="8" x2="64" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EF4444" />
          <stop offset="55%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
        <linearGradient id={shadeGrad} x1="36" y1="10" x2="68" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B91C1C" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </linearGradient>
        <radialGradient id={pomGlow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#FEF3C7" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Main vibrant red drooping hat body */}
      <path
        d="M16 40C18 22 30 8.5 47 7.5C57.5 7 64.5 11.5 68.5 20.5C61 18.2 54.5 20.2 51.2 26.2C47.8 32.5 47 37.5 46.8 40H16Z"
        fill={`url(#${bodyGrad})`}
      />

      {/* Deep crimson inner fold shading */}
      <path
        d="M32 13C40.5 7.5 52.5 6.8 61.5 11.8C54.5 11.2 48 14.5 43.2 21C38.5 27.5 36.8 34 36.5 40H46.8C47 37.5 47.8 32.5 51.2 26.2C54.5 20.2 61 18.2 68.5 20.5C64.5 11.5 57.5 7 47 7.5C41 7.8 36 10 32 13Z"
        fill={`url(#${shadeGrad})`}
      />

      {/* Glossy highlight curve */}
      <path
        d="M23.5 35C25.5 23 34 13.5 45.5 12"
        stroke="#FCA5A5"
        strokeOpacity="0.65"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Festive gold trim band above the fur */}
      <path
        d="M16.5 37.5H47"
        stroke="#F59E0B"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Plush double-layered fluffy white fur brim */}
      <rect x="8" y="37" width="44" height="14" rx="7" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="1.2" />
      <circle cx="14" cy="44" r="6.8" fill="#FFFFFF" />
      <circle cx="23.5" cy="42.5" r="7.2" fill="#FFFDF8" />
      <circle cx="33.5" cy="42.5" r="7.2" fill="#FFFFFF" />
      <circle cx="43.5" cy="43.5" r="6.8" fill="#FFFDF8" />
      {/* Subtle underside shadow */}
      <path
        d="M12 49.5C19 52 40 52 47.5 49.5"
        stroke="#D4D4D4"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Fluffy pom-pom with warm halo */}
      <circle cx="69" cy="24" r="10.5" fill={`url(#${pomGlow})`} />
      <circle cx="69" cy="24" r="7.2" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="1.1" />

      {/* Two bright gold sparkle stars */}
      <path
        d="M17 12L18.4 15.6L22 17L18.4 18.4L17 22L15.6 18.4L12 17L15.6 15.6L17 12Z"
        fill="#FFD700"
        className="animate-twinkle origin-center"
      />
      <path
        d="M61 4L61.9 6.6L64.5 7.5L61.9 8.4L61 11L60.1 8.4L57.5 7.5L60.1 6.6L61 4Z"
        fill="#FBBF24"
        className="animate-twinkle origin-center"
        style={{ animationDelay: '0.6s' }}
      />
    </svg>
  );
}

const BULBS = [
  { color: '#FFD700', glow: 'rgba(255, 215, 0, 0.85)', delay: '0s' },
  { color: '#EF4444', glow: 'rgba(239, 68, 68, 0.85)', delay: '0.35s' },
  { color: '#22C55E', glow: 'rgba(34, 197, 94, 0.8)', delay: '0.7s' },
  { color: '#FFFBEB', glow: 'rgba(255, 251, 235, 0.9)', delay: '1.05s' },
  { color: '#F59E0B', glow: 'rgba(245, 158, 11, 0.85)', delay: '0.5s' },
];

export function FestiveLights() {
  const bulbCount = 24;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-4 overflow-hidden"
    >
      {/* Thin dark wire */}
      <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-brand-dark/30 via-brand-gold/70 to-brand-dark/30" />

      {/* Row of twinkling fairy bulbs */}
      <div className="flex h-full items-start justify-around px-1">
        {Array.from({ length: bulbCount }).map((_, idx) => {
          const bulb = BULBS[idx % BULBS.length];
          const isLow = idx % 2 === 1;
          return (
            <div key={idx} className="flex flex-col items-center">
              <div className={isLow ? 'h-1.5 w-[1.5px] bg-brand-dark/40' : 'h-0.5 w-[1.5px] bg-brand-dark/40'} />
              <span
                className="block h-2 w-2 rounded-full animate-twinkle"
                style={{
                  backgroundColor: bulb.color,
                  boxShadow: `0 0 8px 2px ${bulb.glow}`,
                  animationDelay: bulb.delay,
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
