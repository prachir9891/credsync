import { BRAND_NAME } from '../config/brand';

export const faqCategories = [
  {
    category: 'Device Registration & Compatibility',
    items: [
      {
        q: `Which devices can be registered on the ${BRAND_NAME} platform?`,
        a: 'The platform is designed for eligible Android smartphones that support enterprise / device-owner enrollment workflows. Specific model and Android version compatibility details are reviewed during partner onboarding.',
      },
      {
        q: 'How long does it take to enroll a financed smartphone at the retail store?',
        a: 'Once a retailer’s account and digital key balance are active, guided enrollment during sale handover typically takes only a few minutes via QR provisioning or guided setup.',
      },
      {
        q: 'What happens to the device management profile after the final EMI is paid?',
        a: 'When all scheduled installments are verified as settled, the authorized partner releases the device from management so the customer holds unrestricted ownership.',
      },
    ],
  },
  {
    category: 'Digital Activation Keys',
    items: [
      {
        q: 'How do digital activation keys work?',
        a: 'Each digital key authorizes the enrollment of one financed smartphone on the platform. Distributors manage bulk key balances and allocate keys electronically to verified retail counters.',
      },
      {
        q: 'Can unused keys be tracked across multiple retail stores?',
        a: 'Yes. Distributors can view real-time key balances, transfer histories, and store-level activation counts directly inside their dashboard.',
      },
    ],
  },
  {
    category: 'Payment Schedules & Automated Reminders',
    items: [
      {
        q: 'Can retailers customize installment frequencies and due dates?',
        a: 'Yes. During device registration, authorized partners can configure monthly or custom installment intervals, tenure length, and scheduled due dates based on the agreed customer plan.',
      },
      {
        q: 'How are customers notified before an installment is due?',
        a: 'Automated payment reminder software sends scheduled pre-due alerts and clear on-screen summaries showing the due date, amount, and verified support or payment details.',
      },
    ],
  },
  {
    category: 'Authorized Device Restrictions & Security',
    items: [
      {
        q: 'Does a restricted device still allow emergency calls?',
        a: 'Yes. Preserving access to emergency dialer functionality and verified partner support contact information is a mandatory guardrail in our device management design.',
      },
      {
        q: 'Who is permitted to lock or unlock a registered device?',
        a: 'Only authenticated partner accounts with the proper role permissions can initiate policy updates, and every lock or release action is recorded in the platform audit log.',
      },
      {
        q: 'Does the platform collect unrelated personal files from a borrower’s phone?',
        a: 'No. The platform focuses on operational enrollment status, IMEI/device policy state, and installment scheduling—not personal photos, private messages, or unrelated consumer media.',
      },
    ],
  },
  {
    category: 'Partner Onboarding & Support',
    items: [
      {
        q: 'How can distributors, mobile retailers, or NBFCs get started?',
        a: 'Complete the Partner Onboarding or Contact inquiry form with your company profile and estimated monthly volume. Our team arranges a live product demo and verifies business onboarding details.',
      },
      {
        q: 'What kind of support is available after onboarding?',
        a: 'Onboarded partners receive structured documentation, guided walkthroughs for counter staff, and dedicated technical assistance channels during business hours.',
      },
    ],
  },
];
