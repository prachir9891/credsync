import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  CalendarClock,
  AlertTriangle,
  RefreshCw,
  CheckCircle2,
  PhoneCall,
  Shield,
  Sparkles,
} from 'lucide-react';
import { heroDeviceStages } from '../../data/homeData';
import { BRAND_NAME } from '../../config/brand';
import CredSyncHeroGraphic from './CredSyncHeroGraphic';

const stageIcons = {
  upcoming: CalendarClock,
  overdue: AlertTriangle,
  verification: RefreshCw,
  restored: CheckCircle2,
};

export default function HeroDeviceSimulator() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [show3DView, setShow3DView] = useState(false);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % heroDeviceStages.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const stage = heroDeviceStages[activeIdx];
  const StageIcon = stageIcons[stage.id] || Shield;

  const toneStyles = {
    emerald: {
      pill: 'bg-brand-emeraldSoft text-brand-emerald border-brand-emerald/25',
      header: 'from-brand-emerald to-brand-deep',
      button: 'bg-brand-emerald text-white',
    },
    coral: {
      pill: 'bg-brand-coralSoft text-brand-coral border-brand-coral/30',
      header: 'from-brand-coral to-brand-deep',
      button: 'bg-brand-coral text-white',
    },
    deep: {
      pill: 'bg-brand-surfaceAlt text-brand-deep border-brand-deep/20',
      header: 'from-brand-deep to-brand-emerald',
      button: 'bg-brand-deep text-white',
    },
  };

  const tone = toneStyles[stage.statusTone] || toneStyles.emerald;

  return (
    <div className="relative">
      {/* Soft Glow Behind Simulator */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-brand-emerald/15 via-transparent to-brand-coral/15 rounded-[36px] blur-2xl pointer-events-none" />

      <div className="relative rounded-[28px] bg-white border border-brand-border shadow-card-hover p-4 sm:p-6">
        {/* Top Demo Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-brand-border/70">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-brand-surfaceAlt text-brand-deep border border-brand-border">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald animate-pulse" />
              Interactive Product Demonstration
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShow3DView((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                show3DView
                  ? 'bg-brand-deep text-white border-brand-deep'
                  : 'bg-brand-surface text-brand-deep border-brand-border hover:border-brand-emerald'
              }`}
              title="Toggle 3D hardware view"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {show3DView ? 'UI Mode' : '3D View'}
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-brand-surfaceAlt text-brand-deep hover:bg-brand-emeraldSoft hover:text-brand-emerald transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  Play
                </>
              )}
            </button>
          </div>
        </div>

        {/* Manual Stage Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 my-4" role="tablist" aria-label="Device workflow stages">
          {heroDeviceStages.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveIdx(idx);
                  setIsPlaying(false);
                }}
                className={`px-2.5 py-2 rounded-xl text-[11px] sm:text-xs font-semibold text-left transition-all duration-200 border ${
                  active
                    ? 'bg-brand-deep text-white border-brand-deep shadow-sm'
                    : 'bg-brand-surface text-brand-muted border-brand-border/70 hover:text-brand-deep hover:border-brand-emerald/40'
                }`}
              >
                <span className="block text-[10px] opacity-75">0{idx + 1}</span>
                <span className="truncate block">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Device Interface or Logo Sync Graphic */}
        {show3DView ? (
          <div className="rounded-2xl bg-gradient-to-b from-brand-surface to-white border border-brand-border/80 relative overflow-hidden px-3">
            <CredSyncHeroGraphic stage={stage} />
          </div>
        ) : (
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            {/* CSS 3D Tilted Smartphone Mockup */}
            <div className="sm:col-span-7 perspective-1000">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-[26px] border-[5px] border-brand-deep bg-white shadow-card overflow-hidden transition-transform duration-500 hover:[transform:rotateY(-2deg)_rotateX(2deg)]"
                >
                  {/* Phone Status Header */}
                  <div className={`bg-gradient-to-r ${tone.header} text-white px-4 py-3.5`}>
                    <div className="flex items-center justify-between text-[11px] opacity-90 mb-1.5">
                      <span>{BRAND_NAME} Device Guard</span>
                      <span>{stage.customerLabel}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                        <StageIcon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-heading font-bold text-sm leading-tight">
                          {stage.screenHeadline}
                        </p>
                        <p className="text-[11px] text-white/85">{stage.badge}</p>
                      </div>
                    </div>
                  </div>

                  {/* Phone Screen Body */}
                  <div className="p-4 space-y-3 bg-brand-surface/60">
                    <div className="rounded-xl bg-white border border-brand-border p-3 flex items-center justify-between">
                      <div>
                        <p className="text-[11px] text-brand-muted">Installment Summary</p>
                        <p className="text-lg font-heading font-extrabold text-brand-deep">
                          {stage.installmentAmount}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] text-brand-muted">Status</p>
                        <p className="text-xs font-semibold text-brand-deep">{stage.dueDate}</p>
                      </div>
                    </div>

                    <p className="text-xs text-brand-body leading-relaxed bg-white rounded-xl p-3 border border-brand-border/70">
                      {stage.screenMessage}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span
                        className={`w-full text-center py-2.5 px-3 rounded-xl text-xs font-semibold ${tone.button}`}
                      >
                        {stage.actionLabel}
                      </span>
                      {stage.id === 'overdue' && (
                        <span
                          title="Emergency calling remains active"
                          className="p-2.5 rounded-xl bg-white border border-brand-border text-brand-deep shrink-0"
                        >
                          <PhoneCall className="w-4 h-4 text-brand-emerald" />
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Side Operational Telemetry */}
            <div className="sm:col-span-5 space-y-3">
              <div className="rounded-2xl bg-brand-surface border border-brand-border p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                  Device Access State
                </p>
                <p className="mt-1 text-sm font-heading font-bold text-brand-deep">
                  {stage.accessState}
                </p>
                <span className={`mt-2 inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${tone.pill}`}>
                  {stage.badge}
                </span>
              </div>

              <div className="rounded-2xl bg-white border border-brand-border p-3.5 space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-muted">
                  Managed Profile
                </p>
                <p className="text-xs font-semibold text-brand-deep">{stage.deviceModel}</p>
                <p className="text-xs text-brand-muted leading-relaxed">{stage.policyNote}</p>
              </div>

              <p className="text-[11px] text-brand-muted leading-snug px-1">
                * Illustrative simulation for product walkthrough purposes; not a live borrower account.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
