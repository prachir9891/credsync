import { motion, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  CalendarCheck,
  AlertTriangle,
  RefreshCw,
  CheckCircle2,
  Wifi,
  BatteryFull,
  Signal,
} from 'lucide-react';
import { BRAND_NAME } from '../../config/brand';

export default function CredSyncHeroGraphic({ stage }) {
  const prefersReduced = useReducedMotion();

  const isCoral = stage?.statusTone === 'coral';
  const isDeep = stage?.statusTone === 'deep';

  const statusText =
    stage?.id === 'overdue'
      ? 'Policy restricted'
      : stage?.id === 'verification'
      ? 'Syncing ledger'
      : stage?.id === 'restored'
      ? 'Access restored'
      : 'Device protected';

  const reminderTitle =
    stage?.id === 'overdue'
      ? 'EMI overdue'
      : stage?.id === 'verification'
      ? 'Payment verifying'
      : stage?.id === 'restored'
      ? 'EMI confirmed'
      : 'EMI reminder';

  const reminderBadge =
    stage?.id === 'overdue'
      ? `${stage.installmentAmount} • Past due`
      : stage?.id === 'verification'
      ? `Ref verified • Syncing`
      : stage?.id === 'restored'
      ? 'Standard access active'
      : 'Payment due soon';

  const badgeColor = isCoral
    ? 'bg-brand-coral text-white'
    : isDeep
    ? 'bg-brand-deep text-white'
    : 'bg-brand-coral text-white';

  const CenterIcon =
    stage?.id === 'overdue'
      ? AlertTriangle
      : stage?.id === 'verification'
      ? RefreshCw
      : stage?.id === 'restored'
      ? CheckCircle2
      : ShieldCheck;

  return (
    <div className="relative w-full max-w-[520px] mx-auto py-6 sm:py-8 px-2 sm:px-0 select-none overflow-hidden sm:overflow-visible">
      {/* Soft Mint & Emerald Ambient Glow (matches reference canvas) */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-brand-emerald/15 via-brand-emeraldSoft/70 to-brand-coral/10 blur-3xl pointer-events-none" />

      <div className="relative flex items-center justify-center min-h-[370px] sm:min-h-[430px]">
        {/* Back Translucent Glass Orbital Ring + Top Emerald Arrow */}
        <svg
          viewBox="0 0 500 440"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="emeraldArrowGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#045C40" />
              <stop offset="55%" stopColor="#057A55" />
              <stop offset="100%" stopColor="#16A36D" />
            </linearGradient>
            <linearGradient id="coralArrowGrad" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FF7E67" />
              <stop offset="50%" stopColor="#F4644E" />
              <stop offset="100%" stopColor="#D94530" />
            </linearGradient>
            <filter id="arrowShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#11373A" floodOpacity="0.16" />
            </filter>
          </defs>

          {/* Subtle translucent glass orbital ribbons */}
          <ellipse
            cx="250"
            cy="225"
            rx="205"
            ry="66"
            transform="rotate(-8 250 225)"
            fill="none"
            stroke="#057A55"
            strokeOpacity="0.14"
            strokeWidth="12"
          />
          <ellipse
            cx="250"
            cy="225"
            rx="178"
            ry="54"
            transform="rotate(-8 250 225)"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="2.5"
          />

          {/* Top-Left 3D Emerald Sync Arrow curving up toward phone top */}
          <motion.g
            filter="url(#arrowShadow)"
            animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
            transition={prefersReduced ? undefined : { repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
          >
            <path
              d="M 118 232 C 62 180, 74 90, 178 68 L 172 48 L 222 68 L 185 104 L 180 86 C 102 104, 96 174, 140 218 Z"
              fill="url(#emeraldArrowGrad)"
            />
          </motion.g>
        </svg>

        {/* Center Tilted Metallic Smartphone */}
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
          transition={prefersReduced ? undefined : { repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          className="relative z-10 w-[215px] sm:w-[242px] rotate-[5deg] rounded-[36px] p-[6px] bg-gradient-to-br from-slate-300 via-brand-deep to-slate-700 shadow-[0_24px_50px_-12px_rgba(17,55,58,0.32)]"
        >
          <div className="rounded-[31px] bg-gradient-to-b from-white via-[#F3FAF7] to-[#E6F4EE] border border-white/80 overflow-hidden px-4 pt-3 pb-7 min-h-[345px] sm:min-h-[385px] flex flex-col justify-between relative">
            {/* Subtle bottom wave inside screen */}
            <div className="absolute -bottom-10 -left-8 -right-8 h-32 rounded-[50%] bg-brand-emerald/10 pointer-events-none" />

            {/* Status bar + Dynamic Island */}
            <div className="flex items-center justify-between text-[9px] font-bold text-brand-deep/80 px-1">
              <span>9:41</span>
              <div className="w-16 h-4 rounded-full bg-brand-deep mx-auto" />
              <div className="flex items-center gap-1">
                <Signal className="w-2.5 h-2.5" />
                <Wifi className="w-2.5 h-2.5" />
                <BatteryFull className="w-3 h-3" />
              </div>
            </div>

            {/* CredSync Brand Header on Screen */}
            <div className="text-center mt-3">
              <p className="font-heading font-extrabold text-xl tracking-tight">
                <span className="text-brand-deep">Cred</span>
                <span className="text-brand-emerald">Sync</span>
              </p>
              <p className="text-[10px] font-medium text-brand-muted mt-0.5">
                {stage?.customerLabel || 'Smart Financing Guard'}
              </p>
            </div>

            {/* Central Glowing Shield Emblem */}
            <div className="relative my-4 flex items-center justify-center">
              <motion.div
                animate={prefersReduced ? undefined : { scale: [1, 1.09, 1], opacity: [0.45, 0.2, 0.45] }}
                transition={prefersReduced ? undefined : { repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
                className={`absolute w-28 h-28 rounded-full ${
                  isCoral ? 'bg-brand-coral/25' : 'bg-brand-emerald/25'
                }`}
              />
              <div className="absolute w-24 h-24 rounded-full border border-white/80 bg-white/40 backdrop-blur-sm" />

              <motion.div
                key={stage?.id || 'default'}
                initial={prefersReduced ? false : { scale: 0.9, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className={`relative w-20 h-20 rounded-3xl flex items-center justify-center shadow-lg ${
                  isCoral
                    ? 'bg-gradient-to-br from-brand-coral to-[#D94530]'
                    : isDeep
                    ? 'bg-gradient-to-br from-brand-deep to-brand-emerald'
                    : 'bg-gradient-to-br from-[#10A36E] to-brand-emerald'
                }`}
              >
                <CenterIcon
                  className={`w-10 h-10 text-white ${
                    stage?.id === 'verification' && !prefersReduced ? 'animate-spin' : ''
                  }`}
                />
              </motion.div>
            </div>

            {/* Screen Footer Micro Pill */}
            <div className="relative z-10 text-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-brand-border text-[10px] font-semibold text-brand-deep shadow-sm">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isCoral ? 'bg-brand-coral' : 'bg-brand-emerald'
                  }`}
                />
                {stage?.installmentAmount || '₹2,450'} • {stage?.dueDate || 'Active Plan'}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Bottom-Right 3D Coral Sync Arrow sweeping in front of phone bottom */}
        <svg
          viewBox="0 0 500 440"
          className="absolute inset-0 w-full h-full z-20 pointer-events-none"
          aria-hidden="true"
        >
          <motion.g
            filter="url(#arrowShadow)"
            animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
            transition={prefersReduced ? undefined : { repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
          >
            <path
              d="M 366 196 C 424 252, 410 342, 294 366 L 302 388 L 248 364 L 288 326 L 292 346 C 378 328, 388 256, 344 212 Z"
              fill="url(#coralArrowGrad)"
            />
          </motion.g>
        </svg>

        {/* Floating Pill 1 (Top-Right): Device Protected */}
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
          transition={prefersReduced ? undefined : { repeat: Infinity, duration: 4.8, ease: 'easeInOut' }}
          className="absolute right-0 sm:right-2 top-16 sm:top-20 z-30 rounded-2xl bg-white/95 backdrop-blur-md border border-white shadow-[0_14px_30px_-8px_rgba(17,55,58,0.18)] px-3.5 py-2.5 flex items-center gap-2.5"
        >
          <span
            className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
              isCoral ? 'bg-brand-coralSoft text-brand-coral' : 'bg-brand-emeraldSoft text-brand-emerald'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
          </span>
          <div className="leading-tight pr-1">
            <p className="text-xs sm:text-sm font-heading font-extrabold text-brand-deep">
              {statusText}
            </p>
            <p className="text-[10px] font-medium text-brand-muted">{BRAND_NAME} MDM</p>
          </div>
        </motion.div>

        {/* Floating Pill 2 (Bottom-Left): EMI Reminder */}
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, 7, 0] }}
          transition={prefersReduced ? undefined : { repeat: Infinity, duration: 5.2, ease: 'easeInOut' }}
          className="absolute left-0 sm:left-1 bottom-14 sm:bottom-16 z-30 rounded-2xl bg-white/95 backdrop-blur-md border border-white shadow-[0_16px_34px_-8px_rgba(17,55,58,0.2)] px-3.5 py-3 flex items-center gap-3 max-w-[235px] sm:max-w-[260px]"
        >
          <span className="w-10 h-10 rounded-xl bg-brand-coralSoft text-brand-coral flex items-center justify-center shrink-0 border border-brand-coral/20">
            <CalendarCheck className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-heading font-extrabold text-brand-deep leading-tight">
              {reminderTitle}
            </p>
            <span
              className={`mt-1 inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${badgeColor}`}
            >
              {reminderBadge}
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
