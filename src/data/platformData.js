import { BRAND_NAME } from '../config/brand';

export const platformModules = [
  {
    title: 'Centralized Command Workspace',
    description: `Unify device enrollments, digital key inventories, and installment calendars inside a single web workspace tailored for ${BRAND_NAME} partners.`,
    points: [
      'Real-time filtering by store, territory, payment status, or due cycle',
      'Clean operational dashboards designed for rapid daily decision-making',
      'Exportable reconciliation logs for internal accounting teams',
    ],
  },
  {
    title: 'Zero-Touch & QR Device Enrollment',
    description:
      'Streamline smartphone provisioning at the retail counter with consistent device-owner / enterprise enrollment flows for supported Android models.',
    points: [
      'Guided step-by-step setup completed before customer handover',
      'IMEI and model binding to prevent duplicate or mismatched records',
      'Automatic policy removal upon final installment completion',
    ],
  },
  {
    title: 'Automated EMI Reminder Engine',
    description:
      'Reduce avoidable late payments through predictable, respectful reminders delivered ahead of scheduled due dates.',
    points: [
      'Configurable pre-due, due-day, and grace-period alert intervals',
      'On-screen borrower notices displaying clear installment amounts',
      'Reduced manual calling burden on store sales teams',
    ],
  },
  {
    title: 'Controlled Policy Enforcement',
    description:
      'Apply authorized device restrictions only in accordance with documented financing agreements and partner-configured grace windows.',
    points: [
      'Dedicated lock-screen notice with retailer/lender contact details',
      'Emergency dialer access preserved at all times',
      'Immediate policy lift upon verified installment settlement',
    ],
  },
];

export const featureCategories = [
  {
    category: 'Device & Lifecycle Control',
    items: [
      {
        name: 'QR & Guided Provisioning',
        detail: 'Enroll supported Android smartphones cleanly during store checkout with step-by-step verification.',
      },
      {
        name: 'Authorized Remote Lock & Unlock',
        detail: 'Update device restriction status from the web portal or partner mobile app once payment status changes.',
      },
      {
        name: 'Final Loan Release',
        detail: 'Permanently unenroll and release device management policies after the final EMI is settled.',
      },
      {
        name: 'Tamper & Policy Health Alerts',
        detail: 'Monitor device check-in timestamps and configuration integrity across active financed units.',
      },
    ],
  },
  {
    category: 'Installment & Reminder Automation',
    items: [
      {
        name: 'Flexible EMI Calendars',
        detail: 'Configure weekly, bi-weekly, or monthly installment plans alongside down-payment records.',
      },
      {
        name: 'Multi-Stage Reminder Cadence',
        detail: 'Schedule polite automated notifications prior to due dates and during configured grace periods.',
      },
      {
        name: 'Custom Lock Screen Messaging',
        detail: 'Show borrowers transparent overdue details, payment instructions, and verified store contact info.',
      },
      {
        name: 'Digital Payment History',
        detail: 'Maintain an itemized timeline of every recorded payment, reference number, and policy release.',
      },
    ],
  },
  {
    category: 'Network, Keys & Governance',
    items: [
      {
        name: 'Digital Key Wallet',
        detail: 'Track available, assigned, and consumed activation keys in real time across every network tier.',
      },
      {
        name: 'Role-Based Permissions',
        detail: 'Separate distributor administration, store staff actions, and lender oversight with scoped privileges.',
      },
      {
        name: 'Complete Audit Trail',
        detail: 'Inspect timestamped logs of every key transfer, enrollment, reminder, and policy state change.',
      },
      {
        name: 'API Integration Readiness',
        detail: 'Structured REST endpoints (configurable during enterprise onboarding) to connect existing CRM or LOS tools.',
      },
    ],
  },
];

export const mobileAppHighlights = [
  {
    audience: 'For Retailers & Field Operators',
    title: 'Manage Financed Sales Right from Your Counter Phone',
    description:
      'Store owners do not need a desktop workstation for every customer follow-up. Our companion mobile experience keeps daily EMI operations portable and fast.',
    capabilities: [
      'Register new financed devices and scan IMEI details in seconds',
      'Check daily due lists, upcoming collections, and overdue accounts on the move',
      'Record verified installment receipts and trigger instant device restoration',
      'Request digital activation keys directly from your assigned distributor',
    ],
  },
  {
    audience: 'For Distributors on the Move',
    title: 'Approve Key Transfers & Support Stores Anywhere',
    description:
      'Regional managers and distributors can supervise territory balance levels and fulfill urgent retailer key requests from any location.',
    capabilities: [
      'Transfer activation keys to verified retail partners in a few taps',
      'Receive alerts when high-volume retail counters approach low key thresholds',
      'Review store onboarding requests and territory activation summaries',
      'Audit recent administrative actions while traveling between territories',
    ],
  },
  {
    audience: 'Customer Transparency Layer',
    title: 'Clear Installment Information on the Financed Device',
    description:
      'Borrowers see straightforward payment schedules, next due dates, and support numbers rather than confusing error screens.',
    capabilities: [
      'Clear countdown of upcoming installment date and agreed EMI amount',
      'Direct access to verified store or lending partner support contact',
      'Emergency dialer availability maintained under all restriction policies',
      'Instant notification and restoration once payment confirmation syncs',
    ],
  },
];
