import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Smartphone,
  CheckCircle2,
  ArrowRight,
  Store,
  Building2,
  UserCheck,
  QrCode,
  Send,
  BellRing,
  Unlock,
} from 'lucide-react';
import SEO from '../components/ui/SEO';
import Button from '../components/ui/Button';
import { mobileAppHighlights } from '../data/platformData';
import { BRAND_NAME } from '../config/brand';

const appModes = [
  {
    id: 'retailer',
    label: 'Retailer Counter App',
    icon: Store,
    screenTitle: 'Store Counter — Daily Collections',
    badge: 'Store Operator',
    highlightValue: '19 EMIs Due This Week',
    highlightSub: '128 Active Plans • 42 Keys Available',
    sampleRows: [
      { title: 'Plan #CS-4108 • Redmi Note 13', meta: 'Due Tomorrow • ₹2,450', status: 'Reminder Sent' },
      { title: 'Plan #CS-4091 • Galaxy A35 5G', meta: 'Paid via UPI • ₹2,100', status: 'Verified' },
      { title: 'Plan #CS-4044 • Vivo V30', meta: '3 Days Overdue • ₹1,950', status: 'Action Ready' },
    ],
    highlightIndex: 0,
  },
  {
    id: 'distributor',
    label: 'Distributor Mobile App',
    icon: Building2,
    screenTitle: 'Territory Key Wallet',
    badge: 'Regional Distributor',
    highlightValue: '450 Unallocated Keys',
    highlightSub: '24 Linked Retailers • 3 Low-Stock Alerts',
    sampleRows: [
      { title: 'Metro Mobile Hub', meta: 'Requested +50 Keys', status: 'Approve Transfer' },
      { title: 'City Telecom Point', meta: '14 Keys Remaining', status: 'Low Stock Alert' },
      { title: 'Apex Phone Store', meta: '62 Keys Active', status: 'Healthy Balance' },
    ],
    highlightIndex: 1,
  },
  {
    id: 'customer',
    label: 'Customer Transparency View',
    icon: UserCheck,
    screenTitle: 'My Smartphone EMI Plan',
    badge: 'Financed Device',
    highlightValue: '₹2,450 Next Installment',
    highlightSub: 'Due on 05th • 4 of 9 Paid',
    sampleRows: [
      { title: 'Payment Schedule', meta: 'Auto-reminders 3 days prior', status: 'On Track' },
      { title: 'Retailer Support Desk', meta: 'Verified store contact visible', status: 'Accessible' },
      { title: 'Emergency Dialer', meta: 'Always enabled on device', status: 'Protected' },
    ],
    highlightIndex: 2,
  },
];

const quickActions = [
  { icon: QrCode, title: 'Scan & Enroll', desc: 'Pair eligible Android phones via guided QR checkout.' },
  { icon: Send, title: 'Transfer Keys', desc: 'Approve store key requests while on the move.' },
  { icon: BellRing, title: 'Track Due Lists', desc: 'Filter upcoming and overdue EMIs by date.' },
  { icon: Unlock, title: 'Verify & Restore', desc: 'Confirm receipt and lift device locks promptly.' },
];

export default function MobileAppPage() {
  const [activeModeId, setActiveModeId] = useState('retailer');
  const prefersReduced = useReducedMotion();
  const currentMode = appModes.find((m) => m.id === activeModeId) || appModes[0];
  const currentHighlight = mobileAppHighlights[currentMode.highlightIndex];

  return (
    <>
      <SEO
        title="Mobile Application"
        description={`Explore the ${BRAND_NAME} mobile app experience across retailer counters, distributor key wallets, and transparent customer device screens.`}
        path="/mobile-app"
      />

      {/* 1. INTERACTIVE DUAL-MODE MOBILE APP SHOWCASE */}
      <section className="bg-gradient-to-b from-brand-surface via-white to-white pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-brand-border/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Mode Switcher + Capability Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-emeraldSoft text-brand-emerald border border-brand-emerald/20">
              <Smartphone className="w-3.5 h-3.5" />
              Mobile Experience
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-brand-deep leading-[1.08]">
              Run Financing Operations Right from Your Smartphone
            </h1>

            <p className="text-base sm:text-lg text-brand-body leading-relaxed max-w-2xl">
              Switch between our partner and customer mobile experiences below to see how{' '}
              {BRAND_NAME} keeps counter workflows fast and installment terms clear.
            </p>

            {/* Mode Switcher Tabs */}
            <div className="flex flex-wrap gap-2 pt-1">
              {appModes.map((mode) => {
                const Icon = mode.icon;
                const active = mode.id === activeModeId;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveModeId(mode.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all ${
                      active
                        ? 'bg-brand-deep text-white border-brand-deep shadow-sm'
                        : 'bg-white text-brand-deep border-brand-border hover:border-brand-emerald'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {mode.label}
                  </button>
                );
              })}
            </div>

            {/* Active Audience Capabilities */}
            <div className="rounded-3xl bg-white border border-brand-border p-6 shadow-sm space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand-coral">
                  {currentHighlight.audience}
                </p>
                <h2 className="text-xl font-heading font-extrabold text-brand-deep mt-1">
                  {currentHighlight.title}
                </h2>
                <p className="mt-2 text-sm text-brand-body">{currentHighlight.description}</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5 pt-2">
                {currentHighlight.capabilities.map((cap) => (
                  <div
                    key={cap}
                    className="rounded-xl bg-brand-surface border border-brand-border/70 p-3 flex items-start gap-2.5 text-xs sm:text-sm text-brand-deep"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Live Interactive Smartphone Mockup with CredSync Logo Sync Animation */}
          <div className="lg:col-span-5 flex justify-center relative py-4">
            <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-brand-emerald/15 via-brand-emeraldSoft/60 to-brand-coral/15 blur-3xl pointer-events-none" />

            <svg
              viewBox="0 0 420 460"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <motion.path
                d="M 52 178 C 28 110, 68 38, 156 32 L 150 20 L 188 38 L 154 64 L 152 48 C 82 54, 52 114, 72 170 Z"
                fill="#057A55"
                opacity="0.9"
                animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                transition={prefersReduced ? undefined : { repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              />
              <motion.path
                d="M 368 282 C 392 350, 352 422, 264 428 L 270 440 L 232 422 L 266 396 L 268 412 C 338 406, 368 346, 348 290 Z"
                fill="#F4644E"
                opacity="0.9"
                animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
                transition={prefersReduced ? undefined : { repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              />
            </svg>

            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
              transition={prefersReduced ? undefined : { repeat: Infinity, duration: 5.8, ease: 'easeInOut' }}
              className="relative z-10 w-full max-w-[330px] rounded-[38px] border-[6px] border-brand-deep bg-white shadow-card-hover overflow-hidden"
            >
              {/* Top Mobile Header */}
              <div className="bg-brand-deep text-white px-5 pt-4 pb-5">
                <div className="flex items-center justify-between text-[10px] text-slate-300 mb-3">
                  <span>{BRAND_NAME} Mobile</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/15 text-emerald-300 font-semibold">
                    {currentMode.badge}
                  </span>
                </div>
                <p className="text-sm font-heading font-bold text-slate-200">
                  {currentMode.screenTitle}
                </p>
                <p className="text-xl font-heading font-extrabold text-white mt-1">
                  {currentMode.highlightValue}
                </p>
                <p className="text-[11px] text-emerald-300 mt-1">{currentMode.highlightSub}</p>
              </div>

              {/* Mobile List Body */}
              <div className="p-4 space-y-2.5 bg-brand-surface">
                {currentMode.sampleRows.map((row) => (
                  <div
                    key={row.title}
                    className="rounded-2xl bg-white border border-brand-border p-3.5 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-heading font-bold text-brand-deep truncate">
                        {row.title}
                      </p>
                      <p className="text-[11px] text-brand-muted mt-0.5">{row.meta}</p>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-full text-[10px] font-bold bg-brand-emeraldSoft text-brand-emerald">
                      {row.status}
                    </span>
                  </div>
                ))}

                <div className="pt-2 text-center">
                  <span className="text-[10px] text-brand-muted">
                    Illustrative mobile app preview • Sample state
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. QUICK MOBILE ACTIONS STRIP */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {quickActions.map((act) => {
              const Icon = act.icon;
              return (
                <div
                  key={act.title}
                  className="rounded-2xl border border-brand-border bg-brand-surface/60 p-6"
                >
                  <span className="w-10 h-10 rounded-xl bg-brand-emeraldSoft text-brand-emerald flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-heading font-bold text-lg text-brand-deep">{act.title}</h3>
                  <p className="mt-1.5 text-sm text-brand-body">{act.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-3xl bg-brand-deep text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
                Request Partner Mobile App Access
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-300">
                Onboard your retail store or distribution network to get guided access and setup
                support.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button to="/become-partner" variant="coral" size="lg">
                Become a Partner
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/contact" variant="primary" size="lg">
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
