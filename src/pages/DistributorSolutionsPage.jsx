import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import DeviceMockup3D from '../components/animations/DeviceMockup3D';
import { FadeUp } from '../components/animations/MotionPrimitives';
import { distributorPageData } from '../data/solutionsData';
import { BRAND_NAME } from '../config/brand';

export default function DistributorSolutionsPage() {
  return (
    <>
      <SEO
        title="Distributor Solutions"
        description={`${BRAND_NAME} helps smartphone financing distributors manage bulk digital activation keys, onboard retailers, and oversee territories cleanly.`}
        path="/solutions/distributors"
      />

      <PageHero
        eyebrow="For Distributors"
        title={distributorPageData.heading}
        subtitle={distributorPageData.subheading}
        breadcrumbs={[{ label: 'Solutions' }, { label: 'Distributor Solutions' }]}
        actions={
          <>
            <Button to="/become-partner" variant="primary" size="lg">
              Apply as a Distributor
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button to="/contact" variant="outline" size="lg">
              Schedule Distributor Demo
            </Button>
          </>
        }
        rightSlot={<DeviceMockup3D variant="distributor" />}
      />

      {/* Challenges Solved */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-coral">
              Operational Bottlenecks
            </span>
            <h2 className="mt-2 text-3xl font-heading font-extrabold text-brand-deep">
              Replace Manual Key Ledgers with Network-Wide Visibility
            </h2>
            <p className="mt-3 text-brand-body leading-relaxed">
              Managing retail partners across towns and districts becomes complicated when key
              balances live in spreadsheets or chat threads.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {distributorPageData.challenges.map((ch) => (
              <div
                key={ch}
                className="rounded-2xl bg-brand-coralSoft/50 border border-brand-coral/20 p-5 flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-brand-coral shrink-0 mt-0.5" />
                <p className="text-sm text-brand-deep leading-relaxed">{ch}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-16 sm:py-24 bg-brand-surface border-y border-brand-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              eyebrow="Distributor Console"
              title="Tools Designed Around Territory Scale"
              subtitle="Control key issuance, monitor store activation pace, and assist your dealer base efficiently."
            />
          </FadeUp>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {distributorPageData.capabilities.map((cap, idx) => (
              <FadeUp key={cap.title} delay={idx * 0.05}>
                <div className="h-full rounded-3xl bg-white border border-brand-border p-6 shadow-sm hover:shadow-card-hover transition-all duration-300">
                  <div className="flex items-center gap-2.5 text-brand-emerald font-heading font-bold text-lg mb-2.5">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <h3>{cap.title}</h3>
                  </div>
                  <p className="text-sm sm:text-base text-brand-body leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Onboarding Timeline */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Onboarding Roadmap"
            title="Start Distributing Digital Keys in Four Clear Steps"
          />
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {distributorPageData.onboardingSteps.map((step) => (
              <div
                key={step.phase}
                className="rounded-3xl border border-brand-border bg-brand-surface p-6"
              >
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-brand-deep text-white mb-4">
                  {step.phase}
                </span>
                <h3 className="font-heading font-bold text-lg text-brand-deep">{step.title}</h3>
                <p className="mt-2 text-sm text-brand-body leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button to="/contact" variant="primary" size="lg">
              Request a Distributor Walkthrough
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
