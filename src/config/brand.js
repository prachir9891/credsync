// Centralized brand & theme configuration
// Change VITE_BRAND_NAME in .env or edit BRAND_NAME below to rebrand across the entire site.

export const BRAND_NAME = import.meta.env.VITE_BRAND_NAME || 'CredSync';

export const brandConfig = {
  name: BRAND_NAME,
  tagline: 'Connect • Track • Collect',
  domain: 'https://credsync.example.com',
  // Verified company details should be populated before production launch
  contact: {
    email: 'inquiries@credsync.example.com',
    supportEmail: 'support@credsync.example.com',
    phone: '8882653043',
    address: 'Corporate office address pending verification',
    businessHours: 'Monday – Saturday, 9:30 AM – 6:30 PM IST',
  },
  colors: {
    deep: '#11373A',
    emerald: '#057A55',
    coral: '#F4644E',
    surface: '#F7FAF9',
    border: '#DCE7E4',
  },
  navigation: [
    {
      label: 'Platform',
      items: [
        { label: 'Platform Overview', to: '/platform', desc: 'Architecture & operational scope' },
        { label: 'How It Works', to: '/how-it-works', desc: '5-stage smartphone financing lifecycle' },
        { label: 'Product Features', to: '/features', desc: 'Device controls, keys & notifications' },
        { label: 'Mobile Application', to: '/mobile-app', desc: 'Partner & borrower interface experience' },
      ],
    },
    {
      label: 'Solutions',
      items: [
        { label: 'For Distributors', to: '/solutions/distributors', desc: 'Bulk key allocation & territory oversight' },
        { label: 'For Retailers', to: '/solutions/retailers', desc: 'Point-of-sale activation & EMI tracking' },
        { label: 'For NBFCs & Lenders', to: '/solutions/nbfc-lenders', desc: 'Portfolio visibility & policy controls' },
      ],
    },
    { label: 'Resources', to: '/resources' },
    { label: 'About', to: '/about' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Contact', to: '/contact' },
  ],
};
