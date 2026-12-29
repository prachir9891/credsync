import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Monitor,
  Smartphone,
  CheckCircle2,
  KeyRound,
  CalendarCheck,
  Receipt,
  Users,
  ShieldAlert,
  BarChart3,
  RefreshCw,
  BellRing,
  ArrowLeftRight,
} from 'lucide-react';
import { workspaceScreens } from '../../data/homeData';
import { BRAND_NAME } from '../../config/brand';

const screenIcons = {
  'device-overview': Smartphone,
  'installment-records': CalendarCheck,
  'digital-keys': KeyRound,
  'payment-history': Receipt,
  'partner-management': Users,
  'recovery-workflow': ShieldAlert,
  'business-insights': BarChart3,
};

export default function WorkspacePreview() {
  const [activeId, setActiveId] = useState(workspaceScreens[0].id);
  const [selectedRowIdx, setSelectedRowIdx] = useState(0);
  const [viewMode, setViewMode] = useState('both'); // 'both' | 'web' | 'mobile'
  const prefersReduced = useReducedMotion();

  const screen = workspaceScreens.find((s) => s.id === activeId) || workspaceScreens[0];
  const ScreenIcon = screenIcons[screen.id] || Monitor;
  const highlightedRow = screen.rows[selectedRowIdx] || screen.rows[0];

  const handleSelectTab = (id) => {
    setActiveId(id);
    setSelectedRowIdx(0);
  };

  return (
    <div className="rounded-[32px] bg-white border border-brand-border shadow-card-hover overflow-hidden">
      {/* Top App Window Bar */}
      <div className="bg-brand-deep text-white px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-coral" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <span className="text-xs sm:text-sm font-heading font-bold text-white">
            {BRAND_NAME} Operations Console
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/10 text-emerald-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Illustrative Sample Data
          </span>
        </div>

        {/* View Mode Switcher */}
        <div className="inline-flex items-center gap-1 bg-white/10 p-1 rounded-xl">
          {[
            { id: 'both', label: 'Split View', icon: ArrowLeftRight },
            { id: 'web', label: 'Web', icon: Monitor },
            { id: 'mobile', label: 'Mobile', icon: Smartphone },
          ].map((mode) => {
            const ModeIcon = mode.icon;
            const active = viewMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setViewMode(mode.id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                  active ? 'bg-brand-emerald text-white' : 'text-slate-200 hover:text-white'
                }`}
              >
                <ModeIcon className="w-3 h-3" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main App Studio Layout */}
      <div className="grid lg:grid-cols-12">
        {/* Left Vertical Navigation Rail */}
        <aside className="lg:col-span-3 bg-brand-surface border-b lg:border-b-0 lg:border-r border-brand-border p-3 sm:p-4">
          <p className="hidden lg:block text-[10px] font-bold uppercase tracking-wider text-brand-muted px-2.5 mb-2.5">
            Workspace Modules (7)
          </p>
          <div className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0">
            {workspaceScreens.map((tab) => {
              const Icon = screenIcons[tab.id] || Monitor;
              const active = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className={`shrink-0 lg:w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-white text-brand-deep shadow-sm border border-brand-emerald/40'
                      : 'text-brand-body hover:bg-white/70 border border-transparent'
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      active
                        ? 'bg-brand-emerald text-white'
                        : 'bg-brand-surfaceAlt text-brand-muted'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center Web Portal Area */}
        {viewMode !== 'mobile' && (
          <div
            className={`${
              viewMode === 'web' ? 'lg:col-span-9' : 'lg:col-span-6'
            } p-5 sm:p-6 bg-white space-y-5`}
          >
            {/* Module Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-brand-border/80">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-brand-emeraldSoft text-brand-emerald flex items-center justify-center">
                  <ScreenIcon className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-brand-deep leading-tight">
                    {screen.label}
                  </h3>
                  <p className="text-xs text-brand-muted">{screen.subtitle}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-brand-surface border border-brand-border text-brand-deep">
                <RefreshCw className="w-3 h-3 text-brand-emerald" />
                Live Ledger Sync
              </span>
            </div>

            {/* 3 KPI Strip Cards with Micro Accent Bars */}
            <div className="grid sm:grid-cols-3 gap-3">
              {screen.metrics.map((m, idx) => {
                const barTone =
                  idx === 0
                    ? 'bg-brand-emerald w-4/5'
                    : idx === 1
                    ? 'bg-brand-coral w-3/5'
                    : 'bg-brand-deep w-2/5';
                return (
                  <div
                    key={m.label}
                    className="rounded-2xl bg-brand-surface border border-brand-border/80 p-3.5 flex flex-col justify-between"
                  >
                    <div>
                      <p className="text-[11px] font-medium text-brand-muted">{m.label}</p>
                      <p className="text-xl font-heading font-extrabold text-brand-deep mt-1">
                        {m.value}
                      </p>
                    </div>
                    <div className="mt-3 space-y-1.5">
                      <div className="h-1 w-full rounded-full bg-brand-surfaceAlt overflow-hidden">
                        <div className={`h-full rounded-full ${barTone}`} />
                      </div>
                      <p className="text-[10px] font-semibold text-brand-emerald">{m.note}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Clickable Records Table */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-brand-muted px-1">
                <span>Select a record to inspect mobile sync</span>
                <span>Status &amp; Cycle</span>
              </div>
              <div className="rounded-2xl border border-brand-border divide-y divide-brand-border/70 overflow-hidden">
                {screen.rows.map((row, idx) => {
                  const selected = idx === selectedRowIdx;
                  return (
                    <button
                      key={row.device}
                      type="button"
                      onClick={() => setSelectedRowIdx(idx)}
                      className={`w-full px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left transition-colors ${
                        selected ? 'bg-brand-emeraldSoft/45' : 'bg-white hover:bg-brand-surface/70'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-heading font-bold text-brand-deep truncate">
                          {row.device}
                        </p>
                        <p className="text-xs text-brand-muted">{row.store}</p>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                            selected
                              ? 'bg-brand-emerald text-white'
                              : 'bg-brand-surfaceAlt text-brand-deep'
                          }`}
                        >
                          {row.status}
                        </span>
                        <span className="text-xs font-bold text-brand-deep">{row.due}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Right Companion Mobile App Frame */}
        {viewMode !== 'web' && (
          <div
            className={`${
              viewMode === 'mobile' ? 'lg:col-span-9' : 'lg:col-span-3'
            } bg-gradient-to-b from-brand-surface via-brand-emeraldSoft/35 to-brand-surface border-t lg:border-t-0 lg:border-l border-brand-border p-5 flex flex-col items-center justify-center relative overflow-hidden`}
          >
            {/* Logo Sync Badge */}
            <div className="mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-brand-border shadow-sm text-[11px] font-bold text-brand-deep">
              <span className="w-2 h-2 rounded-full bg-brand-emerald" />
              Partner App Sync
              <span className="w-2 h-2 rounded-full bg-brand-coral" />
            </div>

            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
              transition={prefersReduced ? undefined : { repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
              className="w-full max-w-[260px] rounded-[30px] border-[5px] border-brand-deep bg-white shadow-card-hover overflow-hidden"
            >
              {/* Phone Top Notch Header */}
              <div className="bg-brand-deep text-white px-4 pt-2.5 pb-4">
                <div className="w-14 h-3 rounded-full bg-white/15 mx-auto mb-2.5" />
                <div className="flex items-center justify-between text-[10px] text-emerald-300 font-semibold">
                  <span>{BRAND_NAME} App</span>
                  <span>Live Sync</span>
                </div>
                <p className="font-heading font-extrabold text-sm text-white mt-1 truncate">
                  {screen.label}
                </p>
              </div>

              {/* Mobile Card Body Synced to Selected Record */}
              <div className="p-3.5 space-y-2.5 bg-brand-surface/70">
                <div className="rounded-xl bg-white border border-brand-border p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase text-brand-muted">
                    <span>Selected Record</span>
                    <BellRing className="w-3 h-3 text-brand-coral" />
                  </div>
                  <p className="text-xs font-heading font-bold text-brand-deep leading-snug">
                    {highlightedRow?.device}
                  </p>
                  <p className="text-[11px] text-brand-muted">{highlightedRow?.store}</p>
                  <div className="pt-1 flex items-center justify-between border-t border-brand-border/60 text-[11px]">
                    <span className="inline-flex items-center gap-1 font-semibold text-brand-emerald">
                      <CheckCircle2 className="w-3 h-3" />
                      {highlightedRow?.status}
                    </span>
                    <span className="font-bold text-brand-deep">{highlightedRow?.due}</span>
                  </div>
                </div>

                <div className="rounded-xl bg-brand-emeraldSoft/80 border border-brand-emerald/25 p-2.5 text-[11px] text-brand-deep leading-snug">
                  Changes recorded on counter mobile sync immediately to your web console.
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
