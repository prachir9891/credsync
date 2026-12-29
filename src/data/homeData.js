import { BRAND_NAME } from '../config/brand';

export const heroDeviceStages = [
  {
    id: 'upcoming',
    label: 'Upcoming Installment',
    badge: 'Scheduled Reminder',
    statusTone: 'emerald',
    deviceModel: 'Android 5G Enterprise Profile',
    customerLabel: 'Demo Account #CS-1042',
    installmentAmount: '₹2,450',
    dueDate: 'Due in 3 Days (05th)',
    screenHeadline: 'Upcoming EMI Scheduled',
    screenMessage:
      'Friendly payment reminder delivered via in-app notice and SMS. Device remains in standard unrestricted operation.',
    accessState: 'Full Device Access Active',
    actionLabel: 'Pay via UPI / Partner Link',
    policyNote: 'Pre-due reminder stage • Automatic schedule notification',
  },
  {
    id: 'overdue',
    label: 'Payment Overdue',
    badge: 'Policy Enforcement',
    statusTone: 'coral',
    deviceModel: 'Android 5G Enterprise Profile',
    customerLabel: 'Demo Account #CS-1042',
    installmentAmount: '₹2,450',
    dueDate: '4 Days Past Agreed Date',
    screenHeadline: 'Installment Overdue Notice',
    screenMessage:
      'Agreed grace period elapsed. Authorized device policy restricts non-essential apps while preserving emergency calling and payment access.',
    accessState: 'Restricted Mode (Emergency & Pay Active)',
    actionLabel: 'Complete Payment to Restore',
    policyNote: 'Authorized MDM policy • Transparent borrower prompt',
  },
  {
    id: 'verification',
    label: 'Payment Verification',
    badge: 'Syncing Ledger',
    statusTone: 'deep',
    deviceModel: 'Android 5G Enterprise Profile',
    customerLabel: 'Demo Account #CS-1042',
    installmentAmount: '₹2,450',
    dueDate: 'Transaction Ref #UTR-8914',
    screenHeadline: 'Verifying Installment Settlement',
    screenMessage:
      'Retailer or lender confirmation received. Platform reconciles installment ledger and dispatches policy release command.',
    accessState: 'Policy Update Queued',
    actionLabel: 'Syncing Device Policy...',
    policyNote: 'Role-verified settlement • Audit log recorded',
  },
  {
    id: 'restored',
    label: 'Restored Access',
    badge: 'Access Re-enabled',
    statusTone: 'emerald',
    deviceModel: 'Android 5G Enterprise Profile',
    customerLabel: 'Demo Account #CS-1042',
    installmentAmount: '₹0 Current Due',
    dueDate: 'Next Cycle: 05th Next Month',
    screenHeadline: 'Standard Access Restored',
    screenMessage:
      'Payment confirmed and digital receipt logged. Full smartphone functionality resumes automatically with updated installment timeline.',
    accessState: 'Full Device Access Restored',
    actionLabel: 'View Payment Receipt',
    policyNote: 'Real-time sync completed • Ledger up to date',
  },
];

export const bentoCapabilities = [
  {
    id: 'partner-management',
    title: 'Connected Partner Management',
    description:
      'Organize regional distributors, sub-dealers, and retail counters within a unified hierarchy with clear territorial boundaries and role permissions.',
    iconName: 'Network',
    highlight: 'Multi-tier visibility',
    span: 'lg:col-span-2',
    tone: 'emerald',
  },
  {
    id: 'activation-keys',
    title: 'Digital Activation Keys',
    description:
      'Issue, transfer, and audit activation keys electronically across your retail network—eliminating manual spreadsheets and unrecorded allocations.',
    iconName: 'KeyRound',
    highlight: 'Instant ledger tracking',
    span: 'lg:col-span-1',
    tone: 'coral',
  },
  {
    id: 'installment-monitoring',
    title: 'Installment Monitoring',
    description:
      'Track upcoming due dates, active repayment schedules, and overdue accounts from one live workspace built for smartphone financing operations.',
    iconName: 'CalendarCheck',
    highlight: 'Schedule clarity',
    span: 'lg:col-span-1',
    tone: 'deep',
  },
  {
    id: 'smart-notifications',
    title: 'Smart Payment Notifications',
    description:
      'Automate polite, timely EMI reminders ahead of due dates so borrowers stay informed and retail staff spend less time on manual follow-ups.',
    iconName: 'BellRing',
    highlight: 'Proactive reminders',
    span: 'lg:col-span-2',
    tone: 'emerald',
  },
  {
    id: 'authorized-control',
    title: 'Authorized Device Control',
    description:
      'Apply policy-aligned remote lock or unlock actions exclusively for enrolled financed devices, maintaining emergency call access and clear borrower guidance.',
    iconName: 'ShieldCheck',
    highlight: 'Policy-governed MDM',
    span: 'lg:col-span-1',
    tone: 'coral',
  },
  {
    id: 'business-reports',
    title: 'Centralized Business Reports',
    description:
      'Review key consumption, enrollment velocity, branch-level payment statuses, and reconciliation logs in structured exportable views.',
    iconName: 'BarChart3',
    highlight: 'Operational insights',
    span: 'lg:col-span-2',
    tone: 'deep',
  },
];

export const ecosystemRoles = [
  {
    id: 'distributors',
    role: 'Distributors',
    shortLabel: 'Distributors',
    headline: 'Coordinate inventory of digital keys across every retail counter',
    description:
      'Distributors act as the operational bridge between the platform and local mobile stores, allocating digital activation keys and supervising territory activity.',
    responsibilities: [
      'Provision and transfer digital activation keys to verified retailers in seconds',
      'Monitor store-level key balances, activations, and monthly consumption patterns',
      'Onboard new retail counters with structured permissions and territory tags',
      'Respond promptly to retailer support queries and key replenishment requests',
    ],
    route: '/solutions/distributors',
    tone: 'emerald',
  },
  {
    id: 'retailers',
    role: 'Mobile Retailers',
    shortLabel: 'Retailers',
    headline: 'Enroll financed smartphones cleanly at the point of sale',
    description:
      'Mobile shops use the EMI Locker App and retailer portal to register eligible devices, define installment dates, and manage customer follow-ups effortlessly.',
    responsibilities: [
      'Register financed Android devices during sale handover with customer consent',
      'Configure monthly EMI schedules, down payment records, and due-date reminders',
      'Track paid, upcoming, and overdue installments from a mobile-friendly dashboard',
      'Trigger authorized unlock updates immediately after verifying customer payments',
    ],
    route: '/solutions/retailers',
    tone: 'coral',
  },
  {
    id: 'nbfcs',
    role: 'NBFCs & Lending Partners',
    shortLabel: 'Finance Partners',
    headline: 'Gain portfolio-wide visibility into financed device operations',
    description:
      'NBFCs and micro-lending partners integrate structured mobile device management into their consumer durable workflows without opaque field processes.',
    responsibilities: [
      'Standardize installment reminder cadences and grace-period policies across dealers',
      'Inspect real-time enrollment status and branch-wise repayment tracking logs',
      'Maintain transparent audit trails for every policy action and payment verification',
      'Coordinate multi-city retail origination networks from a centralized command view',
    ],
    route: '/solutions/nbfc-lenders',
    tone: 'deep',
  },
  {
    id: 'customers',
    role: 'Financed Customers',
    shortLabel: 'Customers',
    headline: 'Clear payment schedules, timely alerts, and immediate restoration',
    description:
      'End buyers receive transparent communication about their installment commitments, upcoming payment dates, and direct support options.',
    responsibilities: [
      'Receive advance notifications before each installment due date to prevent missed EMIs',
      'View clear due amounts, retailer contact info, and payment channels on-screen',
      'Retain access to emergency calling even when a device enters restricted mode',
      'Experience fast, automatic device restoration once payment confirmation is recorded',
    ],
    route: '/mobile-app',
    tone: 'emerald',
  },
];

export const timelineStages = [
  {
    step: '01',
    title: 'Configure Your Partner Network',
    summary:
      'Set up distributor territories, verify retail store profiles, and assign role-based administrative permissions inside the workspace.',
    detail:
      'Every participant receives scoped access so distributors oversee their network while individual stores manage only their own customers.',
  },
  {
    step: '02',
    title: 'Assign Device Activation Credentials',
    summary:
      'Allocate digital activation keys from distributor stock to retail counters with instant ledger recording and balance alerts.',
    detail:
      'Eliminate paper vouchers or untracked transfers—every digital key carries an auditable issuance history.',
  },
  {
    step: '03',
    title: 'Register an Eligible Financed Smartphone',
    summary:
      'During checkout, the retailer enrolls the financed smartphone with clear customer disclosure and records the installment plan.',
    detail:
      'Quick QR or zero-touch provisioning binds the device profile, IMEI reference, and EMI calendar in minutes.',
  },
  {
    step: '04',
    title: 'Monitor Installments & Communicate Status',
    summary:
      'Automated EMI payment reminder software notifies buyers ahead of due dates while updating merchant and lender dashboards.',
    detail:
      'If an agreed due window passes, authorized policy controls remind the borrower respectfully with clear resolution steps.',
  },
  {
    step: '05',
    title: 'Verify Payment & Update Device Access',
    summary:
      'Once installment settlement is verified, the platform records the payment and updates device access according to the agreed policy.',
    detail:
      'Full access is restored smoothly and documented inside the permanent activity log until loan completion.',
  },
];

export const workspaceScreens = [
  {
    id: 'device-overview',
    label: 'Device Overview',
    subtitle: 'Live Fleet Enrollment Status',
    metrics: [
      { label: 'Active Enrolled Devices', value: '1,284', note: 'Illustrative sample fleet' },
      { label: 'Upcoming Due (7 Days)', value: '142', note: 'Reminders queued' },
      { label: 'Restricted Policy Active', value: '29', note: 'Awaiting verification' },
    ],
    rows: [
      { device: 'Galaxy A35 5G • IMEI ..4821', store: 'Metro Mobile Hub', status: 'Active / Current', due: '12th Monthly' },
      { device: 'Redmi Note 13 • IMEI ..9104', store: 'City Telecom Point', status: 'Reminder Sent', due: 'Due Tomorrow' },
      { device: 'Vivo V30 • IMEI ..3379', store: 'Apex Phone Store', status: 'Policy Restricted', due: '3 Days Overdue' },
    ],
  },
  {
    id: 'installment-records',
    label: 'Customer Installments',
    subtitle: 'Structured Repayment Ledger',
    metrics: [
      { label: 'Scheduled This Cycle', value: '₹4,18,500', note: 'Demo workspace figures' },
      { label: 'Verified Settlements', value: '86%', note: 'Recorded by partners' },
      { label: 'Pending Follow-up', value: '18 Accounts', note: 'Auto-notified' },
    ],
    rows: [
      { device: 'Plan #CS-4091 • 6 of 9 EMIs', store: 'Aarav K. (Illustrative)', status: 'Verified Paid', due: '₹2,100' },
      { device: 'Plan #CS-4108 • 2 of 6 EMIs', store: 'Meera S. (Illustrative)', status: 'Scheduled', due: '₹3,250' },
      { device: 'Plan #CS-4044 • 4 of 8 EMIs', store: 'Rohan T. (Illustrative)', status: 'Overdue Notice', due: '₹1,950' },
    ],
  },
  {
    id: 'digital-keys',
    label: 'Digital Key Balance',
    subtitle: 'Key Allocation & Transfers',
    metrics: [
      { label: 'Available Distributor Keys', value: '450 Keys', note: 'Ready to assign' },
      { label: 'Allocated This Month', value: '310 Keys', note: 'Across 24 stores' },
      { label: 'Low Balance Threshold', value: '50 Keys', note: 'Alert configured' },
    ],
    rows: [
      { device: 'Transfer #KY-902 → Metro Mobile', store: '+50 Activation Keys', status: 'Completed', due: 'Today, 11:20 AM' },
      { device: 'Transfer #KY-897 → Sunrise Telecom', store: '+25 Activation Keys', status: 'Completed', due: 'Yesterday' },
      { device: 'Consumption → Device #CS-4108', store: '-1 Key Activated', status: 'Bound to IMEI', due: 'Yesterday' },
    ],
  },
  {
    id: 'payment-history',
    label: 'Payment History',
    subtitle: 'Audited Settlement Receipts',
    metrics: [
      { label: 'Receipts Logged', value: '3,492', note: 'Timestamped entries' },
      { label: 'Verification Method', value: 'Partner + Ref', note: 'Dual-checked' },
      { label: 'Export Formats', value: 'CSV / PDF', note: 'Accounting ready' },
    ],
    rows: [
      { device: 'Receipt #RC-7821 • #CS-4091', store: 'Verified by Store Admin', status: 'Access Restored', due: '₹2,100' },
      { device: 'Receipt #RC-7820 • #CS-4012', store: 'Verified by Lender Ops', status: 'On-Time Credit', due: '₹2,800' },
      { device: 'Receipt #RC-7819 • #CS-3988', store: 'Final EMI Closed', status: 'Device Released', due: '₹2,450' },
    ],
  },
  {
    id: 'partner-management',
    label: 'Partner Management',
    subtitle: 'Distributor & Store Directory',
    metrics: [
      { label: 'Verified Retailers', value: '48 Stores', note: 'Active territories' },
      { label: 'Sub-Distributors', value: '6 Zones', note: 'Scoped access' },
      { label: 'Pending Onboarding', value: '3 Applications', note: 'KYC review' },
    ],
    rows: [
      { device: 'Metro Mobile Hub • North Zone', store: 'Balance: 38 Keys', status: 'Active Partner', due: '99% Sync Rate' },
      { device: 'City Telecom Point • Central', store: 'Balance: 14 Keys', status: 'Low Key Alert', due: 'Active Partner' },
      { device: 'Apex Phone Store • West Zone', store: 'Balance: 62 Keys', status: 'Active Partner', due: 'Verified KYC' },
    ],
  },
  {
    id: 'recovery-workflow',
    label: 'Recovery Workflow',
    subtitle: 'Staged Reminder & Policy Engine',
    metrics: [
      { label: 'Stage 1: Pre-Due SMS/App', value: '-3 Days', note: 'Configurable' },
      { label: 'Stage 2: Grace Reminder', value: '+2 Days', note: 'Configurable' },
      { label: 'Stage 3: Policy Restriction', value: 'Authorized', note: 'Emergency calls open' },
    ],
    rows: [
      { device: 'Policy Rule: Retail Standard', store: '3-Day Reminder + Grace', status: 'Enabled', due: '34 Stores' },
      { device: 'Policy Rule: NBFC Tier-A', store: 'Custom Grace + Escalation', status: 'Enabled', due: '14 Stores' },
      { device: 'Final Settlement Release', store: 'Auto-Uninstall Policy', status: 'Enabled', due: 'All Completed' },
    ],
  },
  {
    id: 'business-insights',
    label: 'Business Insights',
    subtitle: 'Portfolio & Territory Analytics',
    metrics: [
      { label: 'Enrollment Trend', value: '+18% MoM', note: 'Sample dashboard view' },
      { label: 'Active Territories', value: '12 Cities', note: 'Multi-branch view' },
      { label: 'Audit Completeness', value: '100%', note: 'Every action logged' },
    ],
    rows: [
      { device: 'Top Category: 5G Mid-Range', store: '64% of Enrolled Units', status: 'Healthy Cadence', due: '9-Month Avg' },
      { device: 'Reminder Response Window', store: 'Within 24h of Notice', status: 'Tracked', due: 'Automated' },
      { device: 'Key Turnaround Time', store: 'Instant Digital Issue', status: 'Optimal', due: 'Zero Paperwork' },
    ],
  },
];

export const trustPillars = [
  {
    title: 'Role-Based Access Governance',
    description:
      'Every distributor, store operator, and finance administrator operates strictly within assigned permissions—preventing unauthorized edits or cross-territory exposure.',
    status: 'Core Platform Capability',
    iconName: 'UserCheck',
  },
  {
    title: 'Transparent Customer Disclosure',
    description:
      'Device enrollment occurs with explicit borrower acknowledgement at purchase, paired with visible installment timelines and clear payment instructions.',
    status: 'Core Platform Capability',
    iconName: 'FileCheck2',
  },
  {
    title: 'Authorized Lock & Release Actions',
    description:
      'Policy restrictions apply solely to registered financed devices under documented payment agreements, while keeping emergency dialer and payment support accessible.',
    status: 'Core Platform Capability',
    iconName: 'LockKeyhole',
  },
  {
    title: 'Immutable Activity & Audit Logs',
    description:
      'Every digital key allocation, reminder trigger, payment verification, and lock/unlock command records an operator ID and timestamp for full accountability.',
    status: 'Core Platform Capability',
    iconName: 'ClipboardList',
  },
  {
    title: 'Verified Payment Reconciliation',
    description:
      'Device access updates are tied directly to confirmed installment entries or authorized partner verification, eliminating ad-hoc manual overrides.',
    status: 'Core Platform Capability',
    iconName: 'CheckCircle2',
  },
  {
    title: 'Automated Payment Gateway Webhooks',
    description:
      'Direct API webhook listeners for third-party NBFC loan management systems and automated instant settlement triggers.',
    status: 'Proposed / Configurable Integration',
    iconName: 'Workflow',
  },
];

export const homeFaqs = [
  {
    question: `How does ${BRAND_NAME} handle financed smartphone registration at a retail store?`,
    answer:
      'During the point-of-sale checkout, an authorized retailer assigns one digital activation key, records the agreed installment schedule, obtains customer consent, and enrolls the eligible Android smartphone through our guided QR or provisioning workflow.',
  },
  {
    question: 'What are digital activation keys and how are they distributed?',
    answer:
      'Digital activation keys are electronic enrollment credits used to register financed devices on the platform. Distributors acquire key inventory and allocate keys digitally to verified retail partners with real-time balance tracking.',
  },
  {
    question: 'Can customers still make emergency calls if a device enters restricted mode?',
    answer:
      'Yes. Responsible mobile device management is central to our design. Even when an overdue policy restricts standard applications, emergency calling and clear payment/support contact options remain accessible.',
  },
  {
    question: 'How quickly does a device unlock after an overdue EMI is paid?',
    answer:
      'Once the retailer or lending partner verifies the installment payment and updates the record in the workspace, the policy release command is dispatched to the connected device immediately.',
  },
  {
    question: 'Is the platform suitable for both independent mobile shops and NBFC partners?',
    answer:
      'Yes. Independent retailers benefit from straightforward EMI tracking and automated reminders, distributors manage multi-store key inventory, and NBFCs gain structured oversight across partner retail networks.',
  },
  {
    question: 'How do we onboard as a distributor or retail partner?',
    answer:
      'Submit your business details through our Partner Onboarding or Contact page. Our onboarding team reviews business verification details, schedules a live product walkthrough, and configures your workspace hierarchy.',
  },
];
