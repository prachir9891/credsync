import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { timelineStages } from '../../data/homeData';

export default function InteractiveTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = timelineStages[activeIndex];
  const progressPercent = ((activeIndex + 1) / timelineStages.length) * 100;

  return (
    <div className="rounded-3xl bg-white border border-brand-border shadow-card p-6 sm:p-8 lg:p-10">
      {/* Connected Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold text-brand-muted mb-2.5">
          <span>Stage {current.step} of 0{timelineStages.length}</span>
          <span className="text-brand-emerald">{Math.round(progressPercent)}% Lifecycle Progress</span>
        </div>
        <div className="h-2 w-full rounded-full bg-brand-surfaceAlt overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-brand-emerald via-brand-emerald to-brand-coral"
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          />
        </div>
      </div>

      {/* Stage Selector Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
        {timelineStages.map((item, idx) => {
          const isActive = idx === activeIndex;
          const isCompleted = idx < activeIndex;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group rounded-2xl p-4 text-left border transition-all duration-300 ${
                isActive
                  ? 'bg-brand-deep text-white border-brand-deep shadow-card'
                  : isCompleted
                  ? 'bg-brand-emeraldSoft/60 text-brand-deep border-brand-emerald/30'
                  : 'bg-brand-surface text-brand-body border-brand-border hover:border-brand-emerald/40'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-xs font-heading font-extrabold px-2 py-0.5 rounded-md ${
                    isActive
                      ? 'bg-brand-coral text-white'
                      : isCompleted
                      ? 'bg-brand-emerald text-white'
                      : 'bg-white text-brand-deep border border-brand-border'
                  }`}
                >
                  {item.step}
                </span>
              </div>
              <p className="font-heading font-bold text-sm leading-snug">{item.title}</p>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl bg-brand-surface border border-brand-border p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="max-w-2xl space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
              Stage {current.step}
            </span>
            <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-brand-deep">
              {current.title}
            </h3>
            <p className="text-brand-body leading-relaxed">{current.summary}</p>
            <p className="text-sm text-brand-muted leading-relaxed">{current.detail}</p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeIndex === 0}
              className="px-4 py-2 rounded-xl text-sm font-semibold border border-brand-border bg-white text-brand-deep hover:border-brand-emerald disabled:opacity-40 transition-colors"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % timelineStages.length)
              }
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-brand-emerald text-white hover:bg-brand-emeraldHover transition-colors"
            >
              {activeIndex === timelineStages.length - 1 ? 'Restart Flow' : 'Next Stage'}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
