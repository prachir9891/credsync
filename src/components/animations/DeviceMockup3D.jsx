import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, KeyRound, ShieldCheck, BellRing } from 'lucide-react';
import { BRAND_NAME } from '../../config/brand';

export default function DeviceMockup3D({ variant = 'retailer' }) {
  const prefersReduced = useReducedMotion();
  const isDistributor = variant === 'distributor';
  const isNbfc = variant === 'nbfc';

  const roleTitle = isDistributor
    ? 'Distributor Key Allocation'
    : isNbfc
    ? 'Lending Portfolio Monitor'
    : 'Retailer EMI Counter';

  const primaryStatLabel = isDistributor
    ? 'Available Keys'
    : isNbfc
    ? 'Enrolled Fleet'
    : 'Active Plans';
  const primaryStatValue = isDistributor ? '450' : isNbfc ? '3,420' : '128';

  const secondaryStatLabel = isDistributor
    ? 'Low-Stock Alerts'
    : isNbfc
    ? 'Overdue Queue'
    : 'Due This Week';
  const secondaryStatValue = isDistributor ? '3 Stores' : isNbfc ? '41 Units' : '19 EMIs';

  const activityText = isDistributor
    ? 'Batch #204 → Metro Mobile'
    : isNbfc
    ? 'Policy Rule: 3-Day Grace'
    : 'Customer #CS-412 • EMI #4';

  const floatingTag = isDistributor
    ? 'Keys synced'
    : isNbfc
    ? 'Audit ready'
    : 'Reminder sent';

  return (
    <div className="relative w-full max-w-[460px] mx-auto py-4 select-none">
      {/* Subtle Mint Glow */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-brand-emerald/15 via-brand-emeraldSoft/60 to-brand-coral/10 blur-3xl pointer-events-none" />

      {/* CredSync Logo-Inspired Curved Emerald & Coral Sync Arrows */}
      <svg
        viewBox="0 0 460 340"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`em-${variant}`} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#057A55" />
            <stop offset="100%" stopColor="#14A470" />
          </linearGradient>
          <linearGradient id={`co-${variant}`} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FF7E67" />
            <stop offset="100%" stopColor="#F4644E" />
          </linearGradient>
        </defs>

        <motion.path
          d="M 48 158 C 24 95, 62 32, 145 28 L 140 16 L 176 34 L 144 58 L 142 44 C 76 48, 48 102, 68 150 Z"
          fill={`url(#em-${variant})`}
          opacity="0.9"
          animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
          transition={prefersReduced ? undefined : { repeat: Infinity, duration: 5, ease: 'easeInOut' }}
        />

        <motion.path
          d="M 412 182 C 436 245, 398 308, 315 312 L 320 324 L 284 306 L 316 282 L 318 296 C 384 292, 412 238, 392 190 Z"
          fill={`url(#co-${variant})`}
          opacity="0.9"
          animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
          transition={prefersReduced ? undefined : { repeat: Infinity, duration: 5, ease: 'easeInOut' }}
        />
      </svg>

      {/* Center Floating Workspace Card */}
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
        transition={prefersReduced ? undefined : { repeat: Infinity, duration: 5.8, ease: 'easeInOut' }}
        className="relative z-10 mx-4 sm:mx-6 rounded-3xl bg-white/95 backdrop-blur-sm border border-brand-border shadow-card-hover p-5 sm:p-6"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between pb-4 border-b border-brand-border/70">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-brand-emeraldSoft text-brand-emerald flex items-center justify-center shrink-0">
              {isDistributor ? (
                <KeyRound className="w-4 h-4" />
              ) : isNbfc ? (
                <ShieldCheck className="w-4 h-4" />
              ) : (
                <BellRing className="w-4 h-4" />
              )}
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                {BRAND_NAME} Workspace
              </p>
              <p className="text-sm font-heading font-bold text-brand-deep">{roleTitle}</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-brand-emeraldSoft text-brand-emerald">
            Illustrative UI
          </span>
        </div>

        {/* Body cards */}
        <div className="mt-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-brand-surface p-3.5 border border-brand-border/70">
              <p className="text-xs text-brand-muted">{primaryStatLabel}</p>
              <p className="text-xl font-heading font-extrabold text-brand-deep mt-1">
                {primaryStatValue}
              </p>
            </div>
            <div className="rounded-2xl bg-brand-coralSoft/70 p-3.5 border border-brand-coral/20">
              <p className="text-xs text-brand-coral font-medium">{secondaryStatLabel}</p>
              <p className="text-xl font-heading font-extrabold text-brand-deep mt-1">
                {secondaryStatValue}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-brand-deep text-white p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs text-emerald-300 font-semibold">
              <span>Live Sync Activity</span>
              <span>Sample State</span>
            </div>
            <div className="flex items-center justify-between text-sm gap-2">
              <span className="text-slate-200 truncate">{activityText}</span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Verified
              </span>
            </div>
            <div className="h-1.5 w-full bg-white/15 rounded-full overflow-hidden">
              <div className="h-full w-4/5 bg-gradient-to-r from-brand-emerald to-brand-coral rounded-full" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Glass Pill */}
      <motion.div
        animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
        transition={prefersReduced ? undefined : { repeat: Infinity, duration: 4.6, ease: 'easeInOut' }}
        className="absolute right-2 sm:right-0 bottom-1 z-20 rounded-2xl bg-white border border-brand-border shadow-card px-3.5 py-2 flex items-center gap-2"
      >
        <span className="w-2 h-2 rounded-full bg-brand-emerald" />
        <span className="text-xs font-heading font-bold text-brand-deep">{floatingTag}</span>
      </motion.div>
    </div>
  );
}
