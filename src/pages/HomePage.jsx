import { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Play,
  Pause,
  CheckCircle2,
  Network,
  KeyRound,
  QrCode,
  CalendarCheck,
  BellRing,
  ShieldCheck,
  BarChart3,
  Building2,
  Store,
  Landmark,
  Smartphone,
  UserCheck,
  FileCheck2,
  LockKeyhole,
  ClipboardList,
  Workflow,
} from 'lucide-react';
import SEO from '../components/ui/SEO';
import Button from '../components/ui/Button';
import WorkspacePreview from '../components/home/WorkspacePreview';
import CredSyncHeroGraphic from '../components/home/CredSyncHeroGraphic';
import { FadeUp } from '../components/animations/MotionPrimitives';
import {
  heroDeviceStages,
  ecosystemRoles,
  timelineStages,
  trustPillars,
} from '../data/homeData';
import { BRAND_NAME } from '../config/brand';

const trustIcons = {
  UserCheck,
  FileCheck2,
  LockKeyhole,
  ClipboardList,
  CheckCircle2,
  Workflow,
};

const roleCards = [
  {
    id: 'distributors',
    icon: Building2,
    tag: 'Distribution Networks',
    title: 'Distributors',
    challenge: 'Spreadsheet key tracking & uneven store visibility',
    capability: 'Bulk digital key wallets, sub-dealer tiers & territory insights',
    benefit: 'Distribute activation inventory across regional counters in seconds.',
    to: '/solutions/distributors',
  },
  {
    id: 'retailers',
    icon: Store,
    tag: 'Mobile Showrooms',
    title: 'Retailers',
    challenge: 'Manual payment calls & scattered paper EMI registers',
    capability: 'Guided phone enrollment, auto-reminders & verified unlock sync',
    benefit: 'Manage financed smartphone handovers smoothly at the counter.',
    to: '/solutions/retailers',
  },
  {
    id: 'nbfcs',
    icon: Landmark,
    tag: 'Lending Institutions',
    title: 'NBFCs & Lenders',
    challenge: 'Limited visibility across distributed retail origination counters',
    capability: 'Configurable policy rules, transparent borrower alerts & audit logs',
    benefit: 'Standardize responsible smartphone financing across partner stores.',
    to: '/solutions/nbfc-lenders',
  },
];

export default function HomePage() {
  const [stageIdx, setStageIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeTimelineIdx, setActiveTimelineIdx] = useState(0);
  const [activeEcoId, setActiveEcoId] = useState(ecosystemRoles[0].id);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % heroDeviceStages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const activeStage = heroDeviceStages[stageIdx];
  const activeStageStep = timelineStages[activeTimelineIdx];
  const activeEco = ecosystemRoles.find((r) => r.id === activeEcoId) || ecosystemRoles[0];

  return (
    <>
      <SEO
        title={`${BRAND_NAME} — Smartphone Financing & EMI Management Platform`}
        description={`${BRAND_NAME} unites EMI Locker App workflows, Mobile Device Management, and automated payment reminders for smartphone retailers, distributors, and NBFCs.`}
        path="/"
      />

      {/* 1. ARCHITECTURAL SPLIT HERO WITH DARK TEAL 3D ISLAND */}
      <section className="relative bg-white pt-6 pb-16 sm:pt-10 sm:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Right on Desktop (Top on Mobile): Editorial Typography Pane */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center py-4 lg:py-10">
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className="px-3 py-1 rounded-full bg-brand-emeraldSoft text-brand-emerald text-xs font-bold tracking-wide uppercase">
                  {BRAND_NAME} Platform
                </span>
                <span className="text-xs font-semibold text-brand-muted flex items-center gap-1.5">
                  <span>Connect</span>
                  <span className="w-1 h-1 rounded-full bg-brand-coral" />
                  <span>Track</span>
                  <span className="w-1 h-1 rounded-full bg-brand-coral" />
                  <span>Collect</span>
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-heading font-extrabold text-brand-deep leading-[1.06] tracking-tight">
                Turn Smartphone Financing into{' '}
                <span className="relative inline-block text-brand-emerald">
                  Smarter Business Growth
                  <span className="absolute left-0 -bottom-1 w-full h-1.5 rounded-full bg-brand-coral/70" />
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-brand-body leading-relaxed max-w-xl">
                Bring installment management, connected retail operations and intelligent device
                protection together with {BRAND_NAME}. Simplify everyday financing workflows, stay
                informed about repayments and build a more dependable mobile retail business.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Button to="/contact" variant="primary" size="lg">
                  Request a Business Demo
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button to="/platform" variant="outline" size="lg">
                  Discover the Platform
                </Button>
              </div>

              {/* Architectural Hairline Metrics / Capability Strip */}
              <div className="mt-10 pt-6 border-t border-brand-border grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-emerald">
                    Digital Keys
                  </p>
                  <p className="text-sm font-heading font-bold text-brand-deep mt-1">
                    Instant Allocation
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-coral">
                    EMI Reminders
                  </p>
                  <p className="text-sm font-heading font-bold text-brand-deep mt-1">
                    Automated Cadence
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-deep">
                    Policy Sync
                  </p>
                  <p className="text-sm font-heading font-bold text-brand-deep mt-1">
                    Role-Verified MDM
                  </p>
                </div>
              </div>
            </div>

            {/* Left on Desktop: Clean Floating Smartphone + Logo Sync Arrows + Floating Pills */}
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-center">
              <CredSyncHeroGraphic stage={activeStage} />

              {/* Compact Interactive Stage Controls Below Graphic */}
              <div className="w-full max-w-[500px] mt-2 rounded-2xl bg-brand-surface border border-brand-border p-3 space-y-2.5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5" role="tablist">
                  {[
                    { idx: 0, short: 'Upcoming' },
                    { idx: 1, short: 'Overdue' },
                    { idx: 2, short: 'Verifying' },
                    { idx: 3, short: 'Restored' },
                  ].map((tab) => {
                    const active = tab.idx === stageIdx;
                    return (
                      <button
                        key={tab.short}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setStageIdx(tab.idx);
                          setIsPlaying(false);
                        }}
                        className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 flex items-center justify-center gap-1 ${
                          active
                            ? 'bg-brand-deep text-white border-brand-deep shadow-sm'
                            : 'bg-white text-brand-body border-brand-border hover:border-brand-emerald/60'
                        }`}
                      >
                        <span className="opacity-70 text-[10px]">0{tab.idx + 1}</span>
                        <span>{tab.short}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-2 px-1 text-[11px] text-brand-muted">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald" />
                    Product Demonstration • Not a Live Account
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause demonstration' : 'Play demonstration'}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-brand-border hover:border-brand-emerald text-xs font-semibold text-brand-deep transition-colors"
                  >
                    {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARCHITECTURAL BENTO GRID WITH MINI VISUALS */}
      <section className="py-16 sm:py-24 bg-brand-surface border-y border-brand-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-emerald">
                Core Capabilities
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-extrabold text-brand-deep">
                One Intelligent Platform for Every Financing Operation
              </h2>
            </div>
            <p className="text-sm sm:text-base text-brand-body max-w-md">
              Built as a cohesive Mobile Device Management and EMI management software stack with
              zero disconnected spreadsheets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Card 1: Wide Partner Network */}
            <FadeUp className="md:col-span-7">
              <div className="h-full rounded-3xl bg-white border border-brand-border p-7 shadow-sm hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <span className="w-11 h-11 rounded-2xl bg-brand-emeraldSoft text-brand-emerald flex items-center justify-center">
                    <Network className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-semibold text-brand-emerald bg-brand-emeraldSoft px-3 py-1 rounded-full">
                    Multi-Tier Hierarchy
                  </span>
                </div>
                <h3 className="text-xl font-heading font-extrabold text-brand-deep">
                  Connected Partner Management
                </h3>
                <p className="mt-2 text-sm sm:text-base text-brand-body leading-relaxed">
                  Organize regional distributors, sub-dealers, and retail counters inside one unified
                  permission model with clear territory boundaries.
                </p>
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-brand-border/70 text-xs">
                  <div className="rounded-xl bg-brand-surface p-2.5 font-semibold text-brand-deep">
                    Distributor Hub
                  </div>
                  <div className="rounded-xl bg-brand-surface p-2.5 font-semibold text-brand-deep">
                    Sub-Dealer Tiers
                  </div>
                  <div className="rounded-xl bg-brand-surface p-2.5 font-semibold text-brand-deep">
                    Store Counters
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* Card 2: Coral Digital Keys */}
            <FadeUp delay={0.05} className="md:col-span-5">
              <div className="h-full rounded-3xl bg-white border border-brand-border p-7 shadow-sm hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <span className="w-11 h-11 rounded-2xl bg-brand-coralSoft text-brand-coral flex items-center justify-center">
                    <KeyRound className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-semibold text-brand-coral bg-brand-coralSoft px-3 py-1 rounded-full">
                    Key Wallet
                  </span>
                </div>
                <h3 className="text-xl font-heading font-extrabold text-brand-deep">
                  Digital Activation Keys
                </h3>
                <p className="mt-2 text-sm sm:text-base text-brand-body leading-relaxed">
                  Issue, transfer, and audit activation keys electronically across retail partners
                  with live balance alerts and zero manual vouchers.
                </p>
              </div>
            </FadeUp>

            {/* Card 3: Deep Forest Installment Monitoring */}
            <FadeUp delay={0.08} className="md:col-span-4">
              <div className="h-full rounded-3xl bg-brand-deep text-white p-7 shadow-card hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <span className="w-11 h-11 rounded-2xl bg-white/10 text-emerald-300 flex items-center justify-center mb-4">
                    <CalendarCheck className="w-5 h-5" />
                  </span>
                  <h3 className="text-xl font-heading font-extrabold text-white">
                    Installment Monitoring
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    Track upcoming due dates, active schedules, and overdue accounts in one live
                    workspace.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-emerald-300 font-semibold">
                  <span>Due • Upcoming • Verified</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            </FadeUp>

            {/* Card 4: Wide Smart Payment Notifications */}
            <FadeUp delay={0.1} className="md:col-span-8">
              <div className="h-full rounded-3xl bg-white border border-brand-border p-7 shadow-sm hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <span className="w-11 h-11 rounded-2xl bg-brand-emeraldSoft text-brand-emerald flex items-center justify-center">
                    <BellRing className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-semibold text-brand-muted">
                    EMI Payment Reminder Software
                  </span>
                </div>
                <h3 className="text-xl font-heading font-extrabold text-brand-deep">
                  Smart Payment Notifications
                </h3>
                <p className="mt-2 text-sm sm:text-base text-brand-body leading-relaxed">
                  Deliver polite, automated reminders ahead of due dates so borrowers stay informed
                  and store teams spend less time on repetitive follow-up calls.
                </p>
                <div className="mt-5 flex flex-wrap gap-2 text-xs">
                  <span className="px-3 py-1.5 rounded-full bg-brand-surface border border-brand-border font-medium text-brand-deep">
                    Pre-Due Notice (-3 Days)
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-brand-surface border border-brand-border font-medium text-brand-deep">
                    Due Day Summary
                  </span>
                  <span className="px-3 py-1.5 rounded-full bg-brand-coralSoft border border-brand-coral/20 font-medium text-brand-coral">
                    Grace Period Alert
                  </span>
                </div>
              </div>
            </FadeUp>

            {/* Card 5 & 6: 50/50 */}
            <FadeUp delay={0.12} className="md:col-span-6">
              <div className="h-full rounded-3xl bg-white border border-brand-border p-7 shadow-sm hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
                <span className="w-11 h-11 rounded-2xl bg-brand-coralSoft text-brand-coral flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-heading font-extrabold text-brand-deep">
                  Authorized Device Control
                </h3>
                <p className="mt-2 text-sm sm:text-base text-brand-body leading-relaxed">
                  Apply policy-governed remote lock or unlock actions exclusively for registered
                  financed smartphones, preserving emergency calling and transparent support info.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.14} className="md:col-span-6">
              <div className="h-full rounded-3xl bg-white border border-brand-border p-7 shadow-sm hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300">
                <span className="w-11 h-11 rounded-2xl bg-brand-surfaceAlt text-brand-deep flex items-center justify-center mb-4">
                  <BarChart3 className="w-5 h-5" />
                </span>
                <h3 className="text-xl font-heading font-extrabold text-brand-deep">
                  Centralized Business Reports
                </h3>
                <p className="mt-2 text-sm sm:text-base text-brand-body leading-relaxed">
                  Inspect key consumption, branch activation velocity, payment reconciliation logs,
                  and exportable records from a single reporting console.
                </p>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 5-STAGE PIPELINE STUDIO */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-coralSoft text-brand-coral mb-3">
                End-to-End Lifecycle
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-brand-deep">
                From the First Sale to the Final Installment
              </h2>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-heading font-bold text-brand-muted px-3 py-1.5 rounded-full bg-brand-surface border border-brand-border">
                Step 0{activeTimelineIdx + 1} / 0{timelineStages.length}
              </span>
              <button
                type="button"
                aria-label="Previous step"
                onClick={() => setActiveTimelineIdx((prev) => Math.max(0, prev - 1))}
                disabled={activeTimelineIdx === 0}
                className="w-9 h-9 rounded-xl border border-brand-border bg-white text-brand-deep hover:border-brand-emerald disabled:opacity-40 flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next step"
                onClick={() =>
                  setActiveTimelineIdx((prev) => (prev + 1) % timelineStages.length)
                }
                className="w-9 h-9 rounded-xl bg-brand-emerald text-white hover:bg-brand-emeraldHover flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Connected Progress Track */}
          <div className="h-2 w-full rounded-full bg-brand-surfaceAlt overflow-hidden mb-8">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-emerald via-brand-emerald to-brand-coral transition-all duration-300"
              style={{
                width: `${((activeTimelineIdx + 1) / timelineStages.length) * 100}%`,
              }}
            />
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Vertical Step List */}
            <div className="lg:col-span-5 space-y-2.5">
              {[
                { icon: Network, tag: 'Network Setup' },
                { icon: KeyRound, tag: 'Key Wallet' },
                { icon: QrCode, tag: 'Counter Enrollment' },
                { icon: BellRing, tag: 'Smart Reminders' },
                { icon: ShieldCheck, tag: 'Policy Release' },
              ].map((meta, idx) => {
                const stage = timelineStages[idx];
                const StepIcon = meta.icon;
                const active = idx === activeTimelineIdx;
                const done = idx < activeTimelineIdx;

                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveTimelineIdx(idx)}
                    className={`w-full text-left rounded-2xl p-4 border transition-all duration-200 flex items-center gap-3.5 ${
                      active
                        ? 'bg-brand-deep text-white border-brand-deep shadow-card'
                        : done
                        ? 'bg-brand-emeraldSoft/45 text-brand-deep border-brand-emerald/30 hover:bg-brand-emeraldSoft/70'
                        : 'bg-brand-surface text-brand-deep border-brand-border hover:border-brand-emerald/50'
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-heading font-extrabold text-xs ${
                        active
                          ? 'bg-brand-coral text-white'
                          : done
                          ? 'bg-brand-emerald text-white'
                          : 'bg-white border border-brand-border text-brand-deep'
                      }`}
                    >
                      {stage.step}
                    </span>

                    <div className="min-w-0 flex-1">
                      <span
                        className={`block text-[10px] font-bold uppercase tracking-wider ${
                          active
                            ? 'text-emerald-300'
                            : done
                            ? 'text-brand-emerald'
                            : 'text-brand-muted'
                        }`}
                      >
                        STEP {stage.step} • {meta.tag}
                      </span>
                      <span className="block font-heading font-bold text-sm sm:text-base leading-snug mt-0.5">
                        {stage.title}
                      </span>
                    </div>

                    <StepIcon
                      className={`w-5 h-5 shrink-0 ${
                        active ? 'text-emerald-300' : done ? 'text-brand-emerald' : 'text-brand-muted'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Rich Dark-Teal Interactive Stage Showcase */}
            <div className="lg:col-span-7">
              <div className="h-full rounded-[32px] bg-brand-deep text-white p-6 sm:p-9 shadow-card-hover relative overflow-hidden flex flex-col justify-between">
                {/* Subtle Logo-Inspired Arc Accent */}
                <svg
                  viewBox="0 0 220 220"
                  className="absolute -right-10 -bottom-10 w-56 h-56 opacity-20 pointer-events-none"
                  aria-hidden="true"
                >
                  <path
                    d="M 35 110 A 75 75 0 0 1 178 78"
                    fill="none"
                    stroke="#057A55"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 185 110 A 75 75 0 0 1 42 142"
                    fill="none"
                    stroke="#F4644E"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                </svg>

                <div className="relative z-10 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-emerald-300 border border-white/15">
                      Stage {activeStageStep.step} of 0{timelineStages.length}
                    </span>
                    <span className="text-xs font-semibold text-slate-300">
                      {BRAND_NAME} Lifecycle Workflow
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white leading-tight">
                      {activeStageStep.title}
                    </h3>
                    <p className="mt-3 text-base text-slate-200 leading-relaxed">
                      {activeStageStep.summary}
                    </p>
                  </div>

                  {/* Operational Detail Box */}
                  <div className="rounded-2xl bg-white/10 border border-white/15 p-5 space-y-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                      How This Stage Operates
                    </p>
                    <p className="text-sm text-slate-100 leading-relaxed">
                      {activeStageStep.detail}
                    </p>
                  </div>

                  {/* Live Illustrative Output Pill Row */}
                  <div className="grid sm:grid-cols-3 gap-3">
                    {[
                      {
                        label: 'Role Scope',
                        val:
                          activeTimelineIdx === 0
                            ? 'Distributor & Admin'
                            : activeTimelineIdx === 1
                            ? 'Distributor → Store'
                            : activeTimelineIdx === 2
                            ? 'Retailer & Buyer'
                            : activeTimelineIdx === 3
                            ? 'Automated Engine'
                            : 'Partner Verified',
                      },
                      {
                        label: 'Sync Status',
                        val:
                          activeTimelineIdx === 0
                            ? 'Permissions Active'
                            : activeTimelineIdx === 1
                            ? 'Keys Credited'
                            : activeTimelineIdx === 2
                            ? 'IMEI Bound'
                            : activeTimelineIdx === 3
                            ? 'Reminders Queued'
                            : 'Access Restored',
                      },
                      {
                        label: 'Audit Record',
                        val: 'Timestamp Logged',
                      },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-xl bg-white/5 border border-white/10 p-3.5">
                        <p className="text-[10px] uppercase tracking-wider text-slate-400">
                          {stat.label}
                        </p>
                        <p className="text-xs sm:text-sm font-heading font-bold text-white mt-1">
                          {stat.val}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                  <Button to="/how-it-works" variant="coral" size="sm">
                    Explore Full Workflow Page
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTimelineIdx((prev) => (prev + 1) % timelineStages.length)
                    }
                    className="text-xs font-semibold text-emerald-300 hover:text-white transition-colors"
                  >
                    {activeTimelineIdx === timelineStages.length - 1
                      ? 'Restart from Step 01 →'
                      : `Continue to Step 0${activeTimelineIdx + 2} →`}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FRAMELESS ECOSYSTEM STUDIO + 7-SCREEN WORKSPACE */}
      <section className="py-16 sm:py-24 bg-brand-surface border-y border-brand-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Interactive Ecosystem Bar */}
          <div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-emerald">
                  Connected Ecosystem
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-extrabold text-brand-deep">
                  Bring Your Entire Financing Network Together
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {ecosystemRoles.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setActiveEcoId(r.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                      activeEcoId === r.id
                        ? 'bg-brand-deep text-white'
                        : 'bg-white text-brand-deep border border-brand-border hover:border-brand-emerald'
                    }`}
                  >
                    {r.role}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-brand-border p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-coral">
                  <Smartphone className="w-4 h-4" />
                  {activeEco.role}
                </span>
                <h3 className="text-2xl font-heading font-extrabold text-brand-deep">
                  {activeEco.headline}
                </h3>
                <p className="text-sm sm:text-base text-brand-body leading-relaxed">
                  {activeEco.description}
                </p>
                <div className="pt-2">
                  <Button to={activeEco.route} variant="outline" size="sm">
                    Open {activeEco.shortLabel} Page
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
                {activeEco.responsibilities.map((resp, idx) => (
                  <div
                    key={resp}
                    className="rounded-2xl bg-brand-surface border border-brand-border/70 p-4 flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-full bg-brand-emerald text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-sm text-brand-deep leading-relaxed">{resp}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Role Solutions Cards */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-deep mb-8">
              Purpose-Built for the Way Your Business Operates
            </h2>
            <div className="grid lg:grid-cols-3 gap-6">
              {roleCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.id}
                    className="rounded-3xl bg-white border border-brand-border p-7 flex flex-col justify-between hover:shadow-card-hover transition-all duration-300"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="w-11 h-11 rounded-2xl bg-brand-emeraldSoft text-brand-emerald flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="text-xs font-semibold text-brand-muted">{card.tag}</span>
                      </div>
                      <h3 className="text-xl font-heading font-extrabold text-brand-deep">
                        {card.title}
                      </h3>
                      <div className="mt-4 space-y-2.5 text-sm">
                        <p>
                          <strong className="text-brand-coral">Challenge:</strong>{' '}
                          <span className="text-brand-body">{card.challenge}</span>
                        </p>
                        <p>
                          <strong className="text-brand-emerald">Capability:</strong>{' '}
                          <span className="text-brand-deep">{card.capability}</span>
                        </p>
                        <p>
                          <strong className="text-brand-deep">Benefit:</strong>{' '}
                          <span className="text-brand-body">{card.benefit}</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-brand-border/70">
                      <Button to={card.to} variant="outline" className="w-full justify-between">
                        Explore {card.title}
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 7-Screen Workspace Preview */}
          <div>
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-coral">
                Product Experience
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-heading font-extrabold text-brand-deep">
                Your Financing Operations, Organized in One Workspace
              </h2>
            </div>
            <WorkspacePreview />
          </div>
        </div>
      </section>

      {/* 5. ARCHITECTURAL GOVERNANCE & TRUST TABLE */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-emerald">
              Governance &amp; Controls
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-extrabold text-brand-deep">
              Responsible Device Management Starts with the Right Controls
            </h2>
          </div>

          <div className="border-t border-brand-border grid md:grid-cols-2 lg:grid-cols-3">
            {trustPillars.map((pillar) => {
              const Icon = trustIcons[pillar.iconName] || ShieldCheck;
              const isProposed = pillar.status.includes('Proposed');
              return (
                <div
                  key={pillar.title}
                  className="p-6 sm:p-7 border-b border-brand-border md:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0 hover:bg-brand-surface/50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <Icon className="w-5 h-5 text-brand-emerald" />
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        isProposed
                          ? 'bg-brand-coralSoft text-brand-coral'
                          : 'bg-brand-emeraldSoft text-brand-emerald'
                      }`}
                    >
                      {pillar.status}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-brand-deep">{pillar.title}</h3>
                  <p className="mt-2 text-sm text-brand-body leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FINAL ARCHITECTURAL CTA */}
      <section className="py-16 sm:py-20 bg-brand-surface border-t border-brand-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[32px] bg-brand-deep text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-72 h-72 rounded-full bg-brand-emerald/25 blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white leading-tight">
                Build a More Connected Mobile Financing Business
              </h2>
              <p className="mt-3 text-slate-300 leading-relaxed">
                Discover how {BRAND_NAME} can support your retail network, organize installment
                operations and simplify everyday device financing management.
              </p>
            </div>
            <div className="relative z-10 flex flex-wrap gap-3.5 shrink-0">
              <Button to="/contact" variant="coral" size="lg">
                Schedule Your Demo
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/become-partner" variant="primary" size="lg">
                Become a Partner
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
