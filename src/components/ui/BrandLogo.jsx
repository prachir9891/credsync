import { BRAND_NAME, brandConfig } from '../../config/brand';

export default function BrandLogo({ showTagline = false, size = 'md', inverted = false }) {
  const iconSizes = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14',
  };
  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  // Split brand name cleanly for two-tone wordmark when using CredSync, else render single accent
  const isDefaultBrand = BRAND_NAME.toLowerCase() === 'credsync';

  return (
    <div className="group inline-flex items-center gap-2.5 select-none">
      {/* Vector emblem faithful to the CredSync logo mark */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0 transition-transform duration-300 group-hover:scale-105`}
        aria-hidden="true"
      >
        {/* Top Emerald Sync Arrow */}
        <path
          d="M15 35C11.5 29.5 11.5 21.5 17 16C21.5 11.5 28.5 10.5 34.5 11.5L38 8L46.5 15.5L36.5 22L38.5 18.2C31.5 16.8 25 18.5 21.5 22.5C18.8 25.6 18.5 30 20 33.5L15 35Z"
          fill="#057A55"
        />
        {/* Bottom Coral Sync Arrow */}
        <path
          d="M49 29C52.5 34.5 52.5 42.5 47 48C42.5 52.5 35.5 53.5 29.5 52.5L26 56L17.5 48.5L27.5 42L25.5 45.8C32.5 47.2 39 45.5 42.5 41.5C45.2 38.4 45.5 34 44 30.5L49 29Z"
          fill="#F4644E"
        />
        {/* Center Device / Payment Card */}
        <rect
          x="19"
          y="22"
          width="26"
          height="20"
          rx="4"
          fill={inverted ? '#11373A' : '#FFFFFF'}
          stroke="#F4644E"
          strokeWidth="2.2"
        />
        <rect x="21.5" y="24.5" width="21" height="3.5" rx="1.5" fill="#057A55" />
        {/* Checkmark */}
        <path
          d="M25.5 33.8L28.8 37L34.5 30.8"
          stroke="#057A55"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Accent Chips */}
        <rect x="35.5" y="34.5" width="3" height="3" rx="0.7" fill="#F4644E" />
        <rect x="39.5" y="34.5" width="3" height="3" rx="0.7" fill="#F4644E" />
      </svg>

      <div className="flex flex-col leading-none">
        <span className={`font-heading font-extrabold tracking-tight ${textSizes[size]}`}>
          {isDefaultBrand ? (
            <>
              <span className={inverted ? 'text-white' : 'text-brand-deep'}>Cred</span>
              <span className={inverted ? 'text-emerald-400' : 'text-brand-emerald'}>Sync</span>
            </>
          ) : (
            <span className={inverted ? 'text-white' : 'text-brand-deep'}>{BRAND_NAME}</span>
          )}
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-semibold tracking-wider uppercase flex items-center gap-1 ${
              inverted ? 'text-slate-300' : 'text-brand-deep'
            }`}
          >
            <span>Connect</span>
            <span className="inline-block w-1 h-1 rounded-full bg-brand-coral" />
            <span>Track</span>
            <span className="inline-block w-1 h-1 rounded-full bg-brand-coral" />
            <span>Collect</span>
          </span>
        )}
      </div>
    </div>
  );
}

export function BrandWordmarkText() {
  return brandConfig.name;
}
