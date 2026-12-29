import { CheckCircle2, Building2, Store, Landmark } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import InquiryForm from '../components/ui/InquiryForm';
import { BRAND_NAME } from '../config/brand';

const partnerTracks = [
  {
    icon: Building2,
    title: 'Regional Distributors',
    points: [
      'Manage bulk digital activation key stock',
      'Onboard and support sub-dealers & stores',
      'Track regional activations in real time',
    ],
  },
  {
    icon: Store,
    title: 'Mobile Retailers',
    points: [
      'Enroll financed Android devices at sale',
      'Automate pre-due installment reminders',
      'Verify payments & unlock smoothly',
    ],
  },
  {
    icon: Landmark,
    title: 'NBFCs & Lending Partners',
    points: [
      'Standardize dealer device policies',
      'Inspect portfolio-wide repayment metrics',
      'Maintain complete audit & consent logs',
    ],
  },
];

export default function BecomePartnerPage() {
  return (
    <>
      <SEO
        title="Become a Partner"
        description={`Apply to join the ${BRAND_NAME} partner network as a mobile distributor, retail storefront, or lending partner.`}
        path="/become-partner"
      />

      <PageHero
        eyebrow="Partner Onboarding"
        title={`Grow Your Financing Network with ${BRAND_NAME}`}
        subtitle="Whether you supply keys to dozens of dealers, run a local mobile showroom, or oversee consumer device lending—our onboarding team configures the right workspace for your scale."
        breadcrumbs={[{ label: 'Become a Partner' }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid md:grid-cols-3 gap-6">
            {partnerTracks.map((track) => {
              const Icon = track.icon;
              return (
                <div
                  key={track.title}
                  className="rounded-3xl border border-brand-border bg-brand-surface/60 p-6"
                >
                  <span className="w-11 h-11 rounded-2xl bg-brand-emeraldSoft text-brand-emerald flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h2 className="text-xl font-heading font-extrabold text-brand-deep mb-3">
                    {track.title}
                  </h2>
                  <ul className="space-y-2.5 text-sm text-brand-body">
                    {track.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="max-w-4xl mx-auto rounded-3xl bg-white border border-brand-border shadow-card p-6 sm:p-10">
            <h2 className="text-2xl font-heading font-extrabold text-brand-deep mb-2">
              Partner Application Form
            </h2>
            <p className="text-sm text-brand-muted mb-7">
              Submit your business profile below. Our team reviews every application and coordinates
              onboarding verification directly.
            </p>
            <InquiryForm
              endpoint="/api/partner-applications"
              submitLabel="Submit Partner Application"
              defaultBusinessType="Distributor"
            />
          </div>
        </div>
      </section>
    </>
  );
}
