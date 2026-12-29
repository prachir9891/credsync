import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Store, Landmark, Smartphone, CheckCircle2, ArrowRight } from 'lucide-react';
import { ecosystemRoles } from '../../data/homeData';
import { BRAND_NAME } from '../../config/brand';
import Button from '../ui/Button';

const roleIcons = {
  distributors: Building2,
  retailers: Store,
  nbfcs: Landmark,
  customers: Smartphone,
};

export default function EcosystemDiagram() {
  const [selectedId, setSelectedId] = useState(ecosystemRoles[0].id);
  const activeRole = ecosystemRoles.find((r) => r.id === selectedId) || ecosystemRoles[0];

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-center">
      {/* Interactive Hub Diagram */}
      <div className="lg:col-span-6">
        <div className="relative rounded-3xl bg-white border border-brand-border shadow-card p-6 sm:p-8 overflow-hidden">
          <div className="absolute inset-0 bg-grid-fintech opacity-50 pointer-events-none" />

          {/* Connecting lines SVG behind nodes */}
          <svg
            viewBox="0 0 400 340"
            className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <line
              x1="200"
              y1="170"
              x2="95"
              y2="75"
              stroke={selectedId === 'distributors' ? '#057A55' : '#CBD8D5'}
              strokeWidth={selectedId === 'distributors' ? '2.5' : '1.5'}
              strokeDasharray="6 4"
            />
            <line
              x1="200"
              y1="170"
              x2="305"
              y2="75"
              stroke={selectedId === 'retailers' ? '#F4644E' : '#CBD8D5'}
              strokeWidth={selectedId === 'retailers' ? '2.5' : '1.5'}
              strokeDasharray="6 4"
            />
            <line
              x1="200"
              y1="170"
              x2="95"
              y2="265"
              stroke={selectedId === 'nbfcs' ? '#11373A' : '#CBD8D5'}
              strokeWidth={selectedId === 'nbfcs' ? '2.5' : '1.5'}
              strokeDasharray="6 4"
            />
            <line
              x1="200"
              y1="170"
              x2="305"
              y2="265"
              stroke={selectedId === 'customers' ? '#057A55' : '#CBD8D5'}
              strokeWidth={selectedId === 'customers' ? '2.5' : '1.5'}
              strokeDasharray="6 4"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-y-24">
            {ecosystemRoles.slice(0, 2).map((item) => {
              const Icon = roleIcons[item.id];
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all duration-300 ${
                    isSelected
                      ? 'bg-brand-deep text-white border-brand-deep shadow-card-hover scale-[1.02]'
                      : 'bg-white/95 text-brand-deep border-brand-border hover:border-brand-emerald'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-brand-emerald text-white'
                        : 'bg-brand-emeraldSoft text-brand-emerald'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-heading font-bold text-sm">{item.role}</p>
                    <p className={`text-xs ${isSelected ? 'text-slate-300' : 'text-brand-muted'}`}>
                      Click to inspect role
                    </p>
                  </div>
                </button>
              );
            })}

            {/* Center Management Hub */}
            <div className="sm:col-span-2 flex justify-center sm:-my-14">
              <div className="px-6 py-4 rounded-2xl bg-gradient-to-br from-brand-emerald to-brand-deep text-white shadow-glow border border-white/20 text-center">
                <p className="text-[11px] uppercase tracking-widest text-emerald-200 font-semibold">
                  Central Management Hub
                </p>
                <p className="text-lg font-heading font-extrabold mt-0.5">{BRAND_NAME} Cloud</p>
              </div>
            </div>

            {ecosystemRoles.slice(2, 4).map((item) => {
              const Icon = roleIcons[item.id];
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition-all duration-300 ${
                    isSelected
                      ? 'bg-brand-deep text-white border-brand-deep shadow-card-hover scale-[1.02]'
                      : 'bg-white/95 text-brand-deep border-brand-border hover:border-brand-emerald'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected
                        ? 'bg-brand-coral text-white'
                        : 'bg-brand-coralSoft text-brand-coral'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-heading font-bold text-sm">{item.role}</p>
                    <p className={`text-xs ${isSelected ? 'text-slate-300' : 'text-brand-muted'}`}>
                      Click to inspect role
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Role Responsibility Card */}
      <div className="lg:col-span-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRole.id}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.28 }}
            className="rounded-3xl bg-white border border-brand-border shadow-card p-6 sm:p-8"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-emeraldSoft text-brand-emerald mb-4">
              {activeRole.role} Responsibilities
            </span>
            <h3 className="text-2xl font-heading font-extrabold text-brand-deep">
              {activeRole.headline}
            </h3>
            <p className="mt-3 text-brand-body leading-relaxed">{activeRole.description}</p>

            <ul className="mt-6 space-y-3">
              {activeRole.responsibilities.map((resp) => (
                <li key={resp} className="flex items-start gap-3 text-sm sm:text-base text-brand-deep">
                  <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                  <span>{resp}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 pt-5 border-t border-brand-border/70 flex flex-wrap items-center justify-between gap-4">
              <Button to={activeRole.route} variant="outline" size="sm">
                Explore {activeRole.shortLabel} Workflow
                <ArrowRight className="w-4 h-4" />
              </Button>
              <span className="text-xs text-brand-muted">
                Select any node on the diagram to switch roles
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
