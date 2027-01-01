export function SantaHat({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Classic drooping red cap body */}
      <path
        d="M17 31C18.5 19.5 27.5 10.5 39 9.5C46 8.9 51 11.8 54 17.5C48.5 16.2 44.5 17.4 42.2 21.5C39.8 25.7 39.2 29.2 39 31H17Z"
        fill="#C0392B"
      />
      {/* Subtle shading for depth */}
      <path
        d="M27.5 14C34.5 9.8 43 9.2 49.5 12.6C44.5 12.2 39.8 14.3 36.2 18.6C32.5 23 31.2 27.5 31 31H39C39.2 29.2 39.8 25.7 42.2 21.5C44.5 17.4 48.5 16.2 54 17.5C51 11.8 46 8.9 39 9.5C34.5 9.9 30.6 11.5 27.5 14Z"
        fill="#A93226"
      />
      {/* Gold highlight stitch along the crown */}
      <path
        d="M22.5 27C24 20 30.5 14 38 13"
        stroke="#F5E6B3"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Fluffy white brim */}
      <rect x="12" y="29" width="32" height="9" rx="4.5" fill="#FFFDF8" stroke="#E5E5E5" strokeWidth="1" />
      <circle cx="16.5" cy="33.5" r="4" fill="#FFFDF8" />
      <circle cx="23.5" cy="32.5" r="4.2" fill="#FFFDF8" />
      <circle cx="31" cy="32.5" r="4.2" fill="#FFFDF8" />
      <circle cx="38.5" cy="33.5" r="4" fill="#FFFDF8" />
      {/* Fluffy pom-pom on the drooping tip */}
      <circle cx="54.5" cy="19.5" r="5" fill="#FFFDF8" stroke="#E5E5E5" strokeWidth="1" />
    </svg>
  );
}
