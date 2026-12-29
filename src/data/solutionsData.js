import { BRAND_NAME } from '../config/brand';

export const distributorPageData = {
  heading: 'Expand Your Distribution Network with Greater Operational Clarity',
  subheading: `Manage digital activation keys, onboard regional retailers, and monitor territory-wide financing activity from one centralized ${BRAND_NAME} distributor console.`,
  challenges: [
    'Manual spreadsheets for tracking prepaid keys across dozens of mobile dealers',
    'Delayed visibility into which retail stores are running low on activation inventory',
    'Time-consuming phone coordination for retailer onboarding and routine support',
    'Lack of standardized reporting across sub-distributors and sales territories',
  ],
  capabilities: [
    {
      title: 'Bulk Digital Key Allocation',
      description:
        'Acquire key inventory centrally and distribute batches to approved retailers instantly with zero physical vouchers or manual tally errors.',
    },
    {
      title: 'Structured Retailer Onboarding',
      description:
        'Create store profiles, verify business credentials, assign territory tags, and grant scoped counter permissions in minutes.',
    },
    {
      title: 'Territory & Sub-Dealer Hierarchy',
      description:
        'Group retail partners by city, zone, or field representative so managers see exact performance across their assigned region.',
    },
    {
      title: 'Live Key Balance Monitoring',
      description:
        'Track unallocated distributor stock alongside each store’s remaining key count to anticipate replenishment needs proactively.',
    },
    {
      title: 'Network-Wide Activation Visibility',
      description:
        'Review daily device enrollments, active plans, and overall operational health without accessing private consumer files unnecessarily.',
    },
    {
      title: 'Responsive Partner Support Tools',
      description:
        'Resolve retailer queries faster with shared enrollment status indicators and clear audit logs of every key transfer.',
    },
  ],
  onboardingSteps: [
    {
      phase: 'Step 1',
      title: 'Business & Territory Verification',
      detail: 'Complete distributor profile registration and configure your regional zones and admin roles.',
    },
    {
      phase: 'Step 2',
      title: 'Key Inventory Provisioning',
      detail: 'Load your initial digital key balance into the distributor wallet with configurable low-balance alerts.',
    },
    {
      phase: 'Step 3',
      title: 'Retailer Network Enrollment',
      detail: 'Invite existing mobile dealers, activate their store portals, and allocate opening key batches.',
    },
    {
      phase: 'Step 4',
      title: 'Ongoing Territory Oversight',
      detail: 'Monitor daily activations, refill store balances smoothly, and export monthly operational reports.',
    },
  ],
};

export const retailerPageData = {
  heading: 'Make Every Financed Smartphone Sale Easier to Manage',
  subheading: `Give your mobile store a reliable EMI Locker App and customer installment workspace—built to reduce payment follow-up stress and protect store cash flow with ${BRAND_NAME}.`,
  workflowBenefits: [
    {
      title: 'Guided Customer & Device Onboarding',
      summary: 'Register the financed Android device right at the sales desk before handover.',
      details:
        'Capture customer contact information, record the IMEI, document customer acknowledgement, and pair the smartphone in a clean step-by-step flow.',
    },
    {
      title: 'Instant Digital Key Usage',
      summary: 'Activate enrollments using keys supplied by your distributor—no complex paperwork.',
      details:
        'View your remaining store key balance at a glance and send one-click replenishment requests to your distributor whenever inventory runs low.',
    },
    {
      title: 'Clear Installment Calendars',
      summary: 'Keep every active EMI plan organized by due date, amount, and remaining tenure.',
      details:
        'Avoid misplaced notebooks or scattered chat reminders. Filter your store ledger by due today, upcoming this week, or overdue.',
    },
    {
      title: 'Automated Payment Reminders',
      summary: 'Let smart EMI payment reminder software notify customers respectfully on schedule.',
      details:
        'Pre-due notifications remind buyers before the installment date arrives, improving on-time awareness without awkward manual follow-up calls.',
    },
    {
      title: 'Authorized Lock & Unlock Workflows',
      summary: 'Enforce agreed policies transparently and restore access within moments of payment.',
      details:
        'When an agreed grace period passes, apply authorized device restrictions with emergency calling preserved. As soon as payment is verified, unlock the phone immediately.',
    },
    {
      title: 'Direct Distributor Coordination',
      summary: 'Stay connected with your regional distributor for key refills and onboarding help.',
      details:
        'Every key transfer and support query sits inside one structured log shared with your assigned distributor.',
    },
  ],
  retailerSteps: [
    'Register your mobile store through an authorized distributor or our partner intake form.',
    'Install the partner console on your counter phone or log in from your store desktop.',
    'Enroll a financed smartphone at sale, set the EMI schedule, and hand over the device with clear customer disclosure.',
    'Track automated reminders, verify installment payments, and release devices cleanly upon final EMI closure.',
  ],
};

export const nbfcPageData = {
  heading: 'Connected Device Intelligence for Modern Lending Operations',
  subheading: `Support responsible smartphone financing with structured device management, transparent borrower communication, and auditable partner workflows powered by ${BRAND_NAME}.`,
  pillars: [
    {
      title: 'Portfolio Repayment Visibility',
      description:
        'Observe active financed device counts, upcoming installment schedules, and overdue aging cohorts across every partnered retail channel.',
    },
    {
      title: 'Transparent Borrower Communication',
      description:
        'Standardize polite, informative pre-due and overdue notices so borrowers always understand their payment terms, due amounts, and support contacts.',
    },
    {
      title: 'Configurable Device Policies',
      description:
        'Align grace periods, reminder timing, and authorized restriction rules with your internal credit policies and regional operating standards.',
    },
    {
      title: 'Partner & Dealer Coordination',
      description:
        'Bridge the gap between centralized lending teams and distributed retail counters with scoped dashboards and shared reconciliation records.',
    },
    {
      title: 'Auditable Operational Reporting',
      description:
        'Access timestamped logs for device enrollments, reminder dispatches, payment verifications, and lock/release actions for internal governance reviews.',
    },
    {
      title: 'API & Workflow Integration Options',
      description:
        'Discuss custom webhook or API connectivity during enterprise scoping to synchronize loan status updates with your existing Loan Management System.',
    },
  ],
  governanceNotes: [
    'Device enrollment requires explicit borrower consent and point-of-sale disclosure under your lending agreement.',
    'Emergency calling remains accessible on managed devices even during authorized restriction states.',
    'No platform software guarantees 100% loan recovery; technology complements prudent underwriting, clear borrower terms, and disciplined operations.',
    'Compliance alignment with local lending, privacy, and consumer protection frameworks should be reviewed by your legal and compliance teams prior to deployment.',
  ],
};
