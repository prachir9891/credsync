export default function BlogIllustration({ accent = 'emerald', alt = '' }) {
  const palette = {
    emerald: {
      bg: 'from-brand-emeraldSoft via-white to-brand-surface',
      primary: '#057A55',
      secondary: '#F4644E',
    },
    coral: {
      bg: 'from-brand-coralSoft via-white to-brand-surface',
      primary: '#F4644E',
      secondary: '#057A55',
    },
    deep: {
      bg: 'from-brand-surfaceAlt via-white to-brand-emeraldSoft/40',
      primary: '#11373A',
      secondary: '#057A55',
    },
  }[accent] || {
    bg: 'from-brand-emeraldSoft via-white to-brand-surface',
    primary: '#057A55',
    secondary: '#F4644E',
  };

  return (
    <div
      className={`relative w-full h-48 rounded-2xl bg-gradient-to-br ${palette.bg} border border-brand-border/80 overflow-hidden flex items-center justify-center`}
      role="img"
      aria-label={alt}
    >
      <svg viewBox="0 0 320 160" className="w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={`grid-${accent}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(17,55,58,0.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="320" height="160" fill={`url(#grid-${accent})`} />
        <circle cx="255" cy="40" r="34" fill={palette.secondary} fillOpacity="0.14" />
        <circle cx="70" cy="125" r="42" fill={palette.primary} fillOpacity="0.12" />
        {/* Stylized card + device nodes */}
        <rect x="64" y="34" width="120" height="92" rx="14" fill="#FFFFFF" stroke="#DCE7E4" strokeWidth="2" />
        <rect x="78" y="48" width="52" height="10" rx="5" fill={palette.primary} />
        <rect x="78" y="68" width="92" height="8" rx="4" fill="#E8F5F0" />
        <rect x="78" y="84" width="70" height="8" rx="4" fill="#EFF5F3" />
        <rect x="78" y="102" width="40" height="12" rx="6" fill={palette.secondary} />

        {/* Connected smartphone */}
        <rect x="206" y="28" width="54" height="104" rx="12" fill="#11373A" />
        <rect x="211" y="35" width="44" height="88" rx="8" fill="#FFFFFF" />
        <rect x="217" y="44" width="32" height="18" rx="5" fill={palette.primary} />
        <path
          d="M227 53L231 57L239 49"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <rect x="217" y="70" width="32" height="6" rx="3" fill="#DCE7E4" />
        <rect x="217" y="82" width="24" height="6" rx="3" fill="#DCE7E4" />
        <rect x="217" y="98" width="32" height="14" rx="5" fill={palette.secondary} />

        {/* Sync connector */}
        <path
          d="M184 78 C195 78, 195 78, 206 78"
          stroke={palette.primary}
          strokeWidth="2.5"
          strokeDasharray="4 3"
        />
      </svg>
    </div>
  );
}
