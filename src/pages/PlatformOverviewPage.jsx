import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Cpu,
  Database,
  KeyRound,
  BellRing,
  LockKeyhole,
  Sliders,
} from 'lucide-react';
import SEO from '../components/ui/SEO';
import Button from '../components/ui/Button';
import { platformModules } from '../data/platformData';
import { BRAND_NAME } from '../config/brand';

const architectureLayers = [
  {
    id: 'network',
    tag: 'Layer 01 • Partner & Key Layer',
    title: 'Territory Hierarchy & Digital Key Wallet',
    icon: KeyRound,
    tone: 'emerald',
    description:
      'Governs distributor allocations, sub-dealer territories, store KYC records, and electronic key transfers.',
  },
  {
    id: 'engine',
    tag: 'Layer 02 • EMI & Notification Engine',
    title: 'Installment Ledger & Automated Reminders',
    icon: BellRing,
    tone: 'coral',
    description:
      'Tracks active repayment calendars, dispatches pre-due alerts, and reconciles verified receipts.',
  },
  {
    id: 'device',
    tag: 'Layer 03 • Device Policy Layer',
    title: 'Authorized Android MDM & Audit Sync',
    icon: LockKeyhole,
    tone: 'deep',
    description:
      'Handles QR/guided provisioning, policy-aligned restrictions with SOS access, and final loan release.',
  },
];

const moduleIcons = [Layers, Cpu, BellRing, ShieldCheck];

export default function PlatformOverviewPage() {
  const [selectedLayer, setSelectedLayer] = useState('network');
  const [activeModIdx, setActiveModIdx] = useState(0);

  const activeModule = platformModules[activeModIdx];
  const ActiveIcon = moduleIcons[activeModIdx] || Layers;

  return (
    <>
      <SEO
        title="Platform Overview"
        description={`Explore the ${BRAND_NAME} three-layer EMI Management Software and Mobile Device Management architecture built for smartphone financing networks.`}
        path="/platform"
      />

      {/* 1. ARCHITECTURAL LAYERED HERO */}
      <section className="bg-brand-surface border-b border-brand-border/80 pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-emeraldSoft text-brand-emerald border border-brand-emerald/20">
              Platform Architecture
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-brand-deep leading-[1.08]">
              Three Connected Layers Powering Smartphone Financing
            </h1>
            <p className="text-base sm:text-lg text-brand-body leading-relaxed">
              {BRAND_NAME} unifies distributor key inventory, installment tracking, and authorized
              device controls into a single modular architecture built for speed and transparency.
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <Button to="/contact" variant="primary" size="lg">
                Request Architecture Demo
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/features" variant="outline" size="lg">
                Explore All Features
              </Button>
            </div>
          </div>

          {/* Interactive 3-Layer Stack Diagram */}
          <div className="lg:col-span-6 space-y-3">
            {architectureLayers.map((layer) => {
              const Icon = layer.icon;
              const isSelected = layer.id === selectedLayer;
              const badgeColor =
                layer.tone === 'coral'
                  ? 'bg-brand-coralSoft text-brand-coral'
                  : layer.tone === 'deep'
                  ? 'bg-brand-surfaceAlt text-brand-deep'
                  : 'bg-brand-emeraldSoft text-brand-emerald';

              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedLayer(layer.id)}
                  className={`w-full text-left rounded-2xl p-5 border transition-all duration-200 ${
                    isSelected
                      ? 'bg-brand-deep text-white border-brand-deep shadow-card-hover'
                      : 'bg-white text-brand-deep border-brand-border hover:border-brand-emerald/60'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-white/15 text-emerald-300' : badgeColor
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-[11px] font-bold uppercase tracking-wider ${
                          isSelected ? 'text-emerald-300' : 'text-brand-muted'
                        }`}
                      >
                        {layer.tag}
                      </p>
                      <h2 className={`text-lg font-heading font-extrabold mt-0.5 ${isSelected ? 'text-white' : 'text-brand-deep'}`}>
                        {layer.title}
                      </h2>
                      <p
                        className={`mt-1.5 text-sm leading-relaxed ${
                          isSelected ? 'text-slate-200' : 'text-brand-body'
                        }`}
                      >
                        {layer.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE MODULE INSPECTOR (LEFT RAIL + DETAIL CANVAS) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-coral">
              Core Platform Modules
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-extrabold text-brand-deep">
              Inspect Each Operational Module
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2.5">
              {platformModules.map((mod, idx) => {
                const Icon = moduleIcons[idx] || Layers;
                const active = idx === activeModIdx;
                return (
                  <button
                    key={mod.title}
                    type="button"
                    onClick={() => setActiveModIdx(idx)}
                    className={`w-full text-left rounded-2xl px-4 py-4 border transition-all flex items-center gap-3.5 ${
                      active
                        ? 'bg-brand-emerald text-white border-brand-emerald shadow-card'
                        : 'bg-brand-surface text-brand-deep border-brand-border hover:border-brand-emerald/50'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        active ? 'bg-white/20 text-white' : 'bg-white text-brand-emerald border border-brand-border'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <span className={`block text-[10px] font-bold uppercase ${active ? 'text-emerald-100' : 'text-brand-muted'}`}>
                        Module 0{idx + 1}
                      </span>
                      <span className="block font-heading font-bold text-sm truncate">
                        {mod.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-3xl bg-brand-surface border border-brand-border p-6 sm:p-9 space-y-6">
                <div className="flex items-center gap-4 pb-5 border-b border-brand-border">
                  <span className="w-12 h-12 rounded-2xl bg-brand-deep text-white flex items-center justify-center shrink-0">
                    <ActiveIcon className="w-6 h-6" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
                      Module 0{activeModIdx + 1} Specification
                    </p>
                    <h3 className="text-2xl font-heading font-extrabold text-brand-deep">
                      {activeModule.title}
                    </h3>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-brand-body leading-relaxed">
                  {activeModule.description}
                </p>

                <div className="grid sm:grid-cols-1 gap-3">
                  {activeModule.points.map((pt) => (
                    <div
                      key={pt}
                      className="rounded-2xl bg-white border border-brand-border/80 px-5 py-3.5 flex items-start gap-3 text-sm sm:text-base text-brand-deep"
                    >
                      <CheckCircle2 className="w-5 h-5 text-brand-emerald shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DEEP-TEAL INFRASTRUCTURE HIGHLIGHTS STRIP */}
      <section className="py-16 sm:py-20 bg-brand-deep text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <Sliders className="w-6 h-6 text-emerald-300 mb-3" />
              <h3 className="font-heading font-bold text-lg">Scoped Roles</h3>
              <p className="mt-2 text-sm text-slate-300">
                Separate permissions for distributors, sub-dealers, store staff, and lending auditors.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <Cpu className="w-6 h-6 text-brand-coral mb-3" />
              <h3 className="font-heading font-bold text-lg">Lightweight Agent</h3>
              <p className="mt-2 text-sm text-slate-300">
                Minimal battery and storage footprint on enrolled Android smartphones.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <Database className="w-6 h-6 text-emerald-300 mb-3" />
              <h3 className="font-heading font-bold text-lg">Audit Traceability</h3>
              <p className="mt-2 text-sm text-slate-300">
                Every key transfer, due-date edit, and device policy command records operator timestamps.
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <ShieldCheck className="w-6 h-6 text-brand-coral mb-3" />
              <h3 className="font-heading font-bold text-lg">API Readiness</h3>
              <p className="mt-2 text-sm text-slate-300">
                Optional webhook &amp; REST endpoints scoped during enterprise NBFC onboarding.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-white/10">
            <p className="text-sm text-slate-300">
              Ready to evaluate {BRAND_NAME} across your retail or lending operation?
            </p>
            <Button to="/how-it-works" variant="coral">
              Walk Through the 5-Stage Lifecycle
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
