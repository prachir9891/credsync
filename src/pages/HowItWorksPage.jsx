import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Store,
  Smartphone,
  CheckCircle2,
  KeyRound,
  QrCode,
  BellRing,
  ShieldCheck,
  Network,
  Clock,
  PhoneCall,
  XCircle,
} from 'lucide-react';
import SEO from '../components/ui/SEO';
import Button from '../components/ui/Button';
import CredSyncHeroGraphic from '../components/home/CredSyncHeroGraphic';
import { heroDeviceStages } from '../data/homeData';
import { BRAND_NAME } from '../config/brand';

const workflowBlueprint = [
  {
    step: '01',
    icon: Network,
    actor: 'Distributor & Admin',
    duration: 'One-Time Setup',
    title: 'Configure Your Partner Network',
    summary:
      'Structure regional territories, verify store KYC profiles, and assign role-based permissions.',
    actions: [
      'Create distributor zones and link authorized retail counters',
      'Assign scoped access so stores view only their own financed accounts',
      'Set default grace periods and reminder schedules per territory',
    ],
    previewLabel: 'Network Hierarchy Active',
    previewRows: [
      { k: 'Territory Role', v: 'Regional Distributor → Retail Stores' },
      { k: 'Permission Scope', v: 'Role-Based Access Verified' },
      { k: 'Audit Trail', v: 'Every Admin Action Logged' },
    ],
  },
  {
    step: '02',
    icon: KeyRound,
    actor: 'Distributor → Retailer',
    duration: 'Instant Transfer',
    title: 'Assign Device Activation Credentials',
    summary:
      'Transfer digital activation keys electronically from distributor stock to retail counters.',
    actions: [
      'Allocate key batches to stores in a single click—no paper codes',
      'Track available, allocated, and consumed key balances live',
      'Trigger automatic low-balance notifications before stock runs out',
    ],
    previewLabel: 'Digital Key Wallet Ledger',
    previewRows: [
      { k: 'Key Batch', v: '+50 Digital Keys Allocated' },
      { k: 'Destination', v: 'Verified Retail Counter' },
      { k: 'Tracking Mode', v: 'Electronic Timestamped Ledger' },
    ],
  },
  {
    step: '03',
    icon: QrCode,
    actor: 'Retailer & Buyer',
    duration: '~2 Mins at Counter',
    title: 'Register an Eligible Financed Smartphone',
    summary:
      'Enroll the Android smartphone during checkout with explicit customer disclosure and IMEI binding.',
    actions: [
      'Scan device details and bind one digital activation key',
      'Configure monthly EMI amount, due date, and total tenure',
      'Present clear financing terms and obtain customer acknowledgement',
    ],
    previewLabel: 'Point-of-Sale Enrollment',
    previewRows: [
      { k: 'Enrollment Flow', v: 'Guided QR / Zero-Touch Setup' },
      { k: 'Schedule Created', v: 'Monthly Due Date Locked' },
      { k: 'Customer Disclosure', v: 'Terms & Support Info Visible' },
    ],
  },
  {
    step: '04',
    icon: BellRing,
    actor: 'Automated Engine',
    duration: 'Scheduled Cadence',
    title: 'Monitor Installments & Communicate Status',
    summary:
      'Automated reminders notify customers before due dates while updating store and lender dashboards.',
    actions: [
      'Send pre-due alerts ahead of scheduled EMI dates',
      'Flag overdue accounts cleanly after agreed grace windows expire',
      'Apply authorized restriction policies while preserving emergency calls',
    ],
    previewLabel: 'Automated Reminder Engine',
    previewRows: [
      { k: 'Pre-Due Alert', v: 'Sent 3 Days Prior to Due Date' },
      { k: 'Overdue Safeguard', v: 'Emergency Calling Always Active' },
      { k: 'Store Visibility', v: 'Live Due & Overdue Queues' },
    ],
  },
  {
    step: '05',
    icon: ShieldCheck,
    actor: 'Retailer / Lender',
    duration: 'Real-Time Sync',
    title: 'Verify Payment & Update Device Access',
    summary:
      'Confirm installment receipts in the workspace to restore device access or release completed loans.',
    actions: [
      'Record verified payment reference numbers inside the EMI ledger',
      'Dispatch instant policy release command to restore full device access',
      'Permanently unenroll device management once the final EMI closes',
    ],
    previewLabel: 'Verified Settlement & Release',
    previewRows: [
      { k: 'Receipt Logged', v: 'Installment Marked Verified' },
      { k: 'Device Command', v: 'Standard Access Restored' },
      { k: 'Loan Closure', v: 'Full Independent Ownership' },
    ],
  },
];

const perspectiveViews = [
  {
    id: 'distributor',
    label: 'Distributor View',
    icon: Building2,
    headline: 'Supervise key inventory and retailer activations across every territory',
    bullets: [
      'Purchase bulk digital activation keys and transfer batches to sub-dealers or stores',
      'Monitor store-level key balances and spot replenishment demand early',
      'Onboard new retail counters with structured KYC and territory tags',
    ],
  },
  {
    id: 'retailer',
    label: 'Retailer View',
    icon: Store,
    headline: 'Complete smartphone enrollment at checkout and track daily EMIs effortlessly',
    bullets: [
      'Enroll eligible financed Android phones in minutes with IMEI & schedule binding',
      'Eliminate manual follow-up calls with automated pre-due customer reminders',
      'Verify payments from phone or desktop to unlock devices promptly',
    ],
  },
  {
    id: 'customer',
    label: 'Customer Experience',
    icon: Smartphone,
    headline: 'Clear payment schedules, advance reminders, and uninterrupted emergency access',
    bullets: [
      'Receive transparent reminders before due dates with exact EMI amounts',
      'View verified store support contacts directly on the device screen',
      'Retain emergency dialing access at all times and automatic restore upon payment',
    ],
  },
];

const comparisonRows = [
  {
    area: 'Key Distribution',
    before: 'Manual spreadsheets, chat transfers, and unverified stock counts',
    after: 'Digital key wallet with instant store transfers and audit logs',
  },
  {
    area: 'Customer Reminders',
    before: 'Staff spending hours making repetitive follow-up phone calls',
    after: 'Automated pre-due, due-day, and grace-period alerts on schedule',
  },
  {
    area: 'Payment Verification',
    before: 'Scattered screenshots and delayed manual status updates',
    after: 'Verified receipt ledger with immediate device policy sync',
  },
  {
    area: 'Device Governance',
    before: 'Inconsistent rules across stores with unclear borrower notices',
    after: 'Role-authorized actions, transparent screens, and emergency SOS access',
  },
];

export default function HowItWorksPage() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [activePerspective, setActivePerspective] = useState('distributor');
  const [activeSimIdx, setActiveSimIdx] = useState(0);

  const currentStep = workflowBlueprint[activeStepIdx];
  const StepIcon = currentStep.icon;
  const currentPerspective =
    perspectiveViews.find((p) => p.id === activePerspective) || perspectiveViews[0];
  const simStage = heroDeviceStages[activeSimIdx];

  return (
    <>
      <SEO
        title="How It Works"
        description={`Explore the five-stage smartphone financing lifecycle on ${BRAND_NAME}—connecting distributors, mobile retailers, and financed customers with transparent EMI workflows.`}
        path="/how-it-works"
      />

      {/* 1. DISTINCTIVE DEEP-FOREST EDITORIAL HEADER + ROLE PERSPECTIVE SWITCHER */}
      <section className="bg-brand-deep text-white pt-12 pb-16 sm:pt-16 sm:pb-20 relative overflow-hidden">
        <div className="absolute -top-28 -right-28 w-96 h-96 rounded-full bg-brand-emerald/25 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 -left-24 w-80 h-80 rounded-full bg-brand-coral/20 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-white/10 text-emerald-300 border border-white/15">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-coral" />
                Operational Blueprint
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-white leading-[1.1]">
                How {BRAND_NAME} Connects Every Financing Stage
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Follow the complete journey from distributor key allocation and counter smartphone
                registration to automated EMI notifications and final loan release.
              </p>
              <div className="pt-2 flex flex-wrap gap-3.5">
                <Button to="/contact" variant="coral" size="lg">
                  Book a Live Walkthrough
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  to="/platform"
                  variant="outline"
                  size="lg"
                  className="bg-white/10 text-white border-white/25 hover:bg-white/20 hover:border-white"
                >
                  Platform Overview
                </Button>
              </div>
            </div>

            {/* Right Interactive Role Perspective Card */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-white text-brand-deep p-5 sm:p-7 shadow-card-hover space-y-5">
                <div className="flex flex-wrap gap-2">
                  {perspectiveViews.map((view) => {
                    const ViewIcon = view.icon;
                    const active = view.id === activePerspective;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onClick={() => setActivePerspective(view.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                          active
                            ? 'bg-brand-emerald text-white shadow-sm'
                            : 'bg-brand-surface text-brand-body border border-brand-border hover:border-brand-emerald'
                        }`}
                      >
                        <ViewIcon className="w-3.5 h-3.5" />
                        {view.label}
                      </button>
                    );
                  })}
                </div>

                <div>
                  <h2 className="text-lg sm:text-xl font-heading font-extrabold text-brand-deep">
                    {currentPerspective.headline}
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {currentPerspective.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-brand-body">
                        <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE VERTICAL STEPPER STUDIO (5 STAGES) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-emerald">
              Five-Stage Lifecycle
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-extrabold text-brand-deep">
              Step Through the Complete Workflow
            </h2>
            <p className="mt-3 text-brand-body">
              Select any stage on the left to inspect operational responsibilities and live system
              state details on the right.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Vertical Step Selector */}
            <div className="lg:col-span-5 space-y-3">
              {workflowBlueprint.map((item, idx) => {
                const Icon = item.icon;
                const active = idx === activeStepIdx;
                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-200 flex items-start gap-4 ${
                      active
                        ? 'bg-brand-deep text-white border-brand-deep shadow-card'
                        : 'bg-brand-surface/70 text-brand-deep border-brand-border hover:bg-white hover:border-brand-emerald/50'
                    }`}
                  >
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 font-heading font-extrabold text-sm ${
                        active
                          ? 'bg-brand-coral text-white'
                          : 'bg-white border border-brand-border text-brand-emerald'
                      }`}
                    >
                      {item.step}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] mb-1">
                        <span className={active ? 'text-emerald-300 font-semibold' : 'text-brand-emerald font-semibold'}>
                          {item.actor}
                        </span>
                        <span className={`inline-flex items-center gap-1 ${active ? 'text-slate-300' : 'text-brand-muted'}`}>
                          <Clock className="w-3 h-3" />
                          {item.duration}
                        </span>
                      </div>
                      <p className="font-heading font-bold text-base leading-snug">{item.title}</p>
                    </div>
                    <Icon className={`w-5 h-5 shrink-0 mt-1 ${active ? 'text-emerald-300' : 'text-brand-muted'}`} />
                  </button>
                );
              })}
            </div>

            {/* Right Sticky Stage Blueprint Panel */}
            <div className="lg:col-span-7 lg:sticky lg:top-28">
              <div className="rounded-3xl bg-brand-surface border border-brand-border shadow-card p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-brand-border">
                  <div className="flex items-center gap-3">
                    <span className="w-12 h-12 rounded-2xl bg-brand-emerald text-white flex items-center justify-center">
                      <StepIcon className="w-6 h-6" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-coral">
                        Stage {currentStep.step} • {currentStep.actor}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-brand-deep">
                        {currentStep.title}
                      </h3>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white border border-brand-border text-brand-deep">
                    {currentStep.duration}
                  </span>
                </div>

                <p className="text-base text-brand-body leading-relaxed">{currentStep.summary}</p>

                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                    Key Operational Actions
                  </p>
                  {currentStep.actions.map((act) => (
                    <div
                      key={act}
                      className="rounded-2xl bg-white border border-brand-border/80 px-4 py-3 flex items-start gap-3 text-sm text-brand-deep"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>

                {/* Live Stage Snapshot */}
                <div className="rounded-2xl bg-brand-deep text-white p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs text-emerald-300 font-semibold">
                    <span>{currentStep.previewLabel}</span>
                    <span>Illustrative State</span>
                  </div>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {currentStep.previewRows.map((row) => (
                      <div key={row.k} className="rounded-xl bg-white/10 p-3">
                        <p className="text-[10px] uppercase tracking-wider text-slate-300">
                          {row.k}
                        </p>
                        <p className="text-xs font-semibold text-white mt-1 leading-snug">
                          {row.v}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE CUSTOMER DEVICE STATE SIMULATOR */}
      <section className="py-16 sm:py-24 bg-brand-surface border-y border-brand-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex px-3.5 py-1 rounded-full text-xs font-semibold bg-brand-coralSoft text-brand-coral border border-brand-coral/20">
              Customer Device Experience
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-brand-deep leading-tight">
              Transparent Notices &amp; Preserved Emergency Access
            </h2>
            <p className="text-brand-body leading-relaxed">
              See what appears on an enrolled smartphone across all four installment states—keeping
              payment terms visible while preserving emergency dialing at every step.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {heroDeviceStages.map((st, idx) => {
                const active = idx === activeSimIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveSimIdx(idx)}
                    className={`p-3.5 rounded-2xl border text-left transition-all ${
                      active
                        ? 'bg-brand-deep text-white border-brand-deep shadow-sm'
                        : 'bg-white text-brand-deep border-brand-border hover:border-brand-emerald'
                    }`}
                  >
                    <p className={`text-[10px] font-bold uppercase ${active ? 'text-emerald-300' : 'text-brand-muted'}`}>
                      State 0{idx + 1}
                    </p>
                    <p className="font-heading font-bold text-sm mt-0.5">{st.label}</p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-white border border-brand-border p-4 flex items-center gap-3 text-sm text-brand-deep">
              <PhoneCall className="w-5 h-5 text-brand-emerald shrink-0" />
              <span>
                <strong>Mandatory Guardrail:</strong> Emergency calls and verified support contacts
                remain reachable even during overdue restriction mode.
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <CredSyncHeroGraphic stage={simStage} />
          </div>
        </div>
      </section>

      {/* 4. BEFORE VS WITH CREDSYNC ARCHITECTURAL COMPARISON */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-emerald">
              Operational Impact
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-heading font-extrabold text-brand-deep">
              Manual Workflows vs. {BRAND_NAME}
            </h2>
          </div>

          <div className="rounded-3xl border border-brand-border overflow-hidden shadow-sm">
            <div className="hidden md:grid grid-cols-12 bg-brand-surface border-b border-brand-border px-6 py-4 text-xs font-bold uppercase tracking-wider text-brand-muted">
              <div className="col-span-3">Operational Area</div>
              <div className="col-span-4 text-brand-coral">Manual / Fragmented Setup</div>
              <div className="col-span-5 text-brand-emerald">With {BRAND_NAME}</div>
            </div>

            <div className="divide-y divide-brand-border">
              {comparisonRows.map((row) => (
                <div
                  key={row.area}
                  className="grid md:grid-cols-12 gap-4 px-6 py-5 items-start bg-white"
                >
                  <div className="md:col-span-3 font-heading font-bold text-brand-deep">
                    {row.area}
                  </div>
                  <div className="md:col-span-4 flex items-start gap-2.5 text-sm text-brand-body">
                    <XCircle className="w-4 h-4 text-brand-coral shrink-0 mt-0.5" />
                    <span>{row.before}</span>
                  </div>
                  <div className="md:col-span-5 flex items-start gap-2.5 text-sm text-brand-deep font-medium">
                    <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                    <span>{row.after}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center flex flex-wrap justify-center gap-3.5">
            <Button to="/contact" variant="primary" size="lg">
              Schedule a Live Demo
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button to="/become-partner" variant="outline" size="lg">
              Apply as a Partner
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
