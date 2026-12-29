import { ArrowRight, ShieldCheck, Info } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import SectionHeading from '../components/ui/SectionHeading';
import DeviceMockup3D from '../components/animations/DeviceMockup3D';
import { FadeUp } from '../components/animations/MotionPrimitives';
import { nbfcPageData } from '../data/solutionsData';
import { BRAND_NAME } from '../config/brand';

export default function NbfcSolutionsPage() {
  return (
    <>
      <SEO
        title="Solutions for NBFCs and Lending Partners"
        description={`${BRAND_NAME} equips NBFCs and consumer lending partners with transparent device management, repayment visibility, and auditable policy controls.`}
        path="/solutions/nbfc-lenders"
      />

      <PageHero
        eyebrow="For NBFCs & Lending Partners"
        title={nbfcPageData.heading}
        subtitle={nbfcPageData.subheading}
        breadcrumbs={[{ label: 'Solutions' }, { label: 'NBFCs & Lending Partners' }]}
        actions={
          <Button to="/contact" variant="primary" size="lg">
            Discuss Enterprise Deployment
            <ArrowRight className="w-4 h-4" />
          </Button>
        }
        rightSlot={<DeviceMockup3D variant="nbfc" />}
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              eyebrow="Lending Infrastructure"
              title="Operational Visibility Without Opaque Processes"
              subtitle="Align dealer origination counters with centralized credit monitoring and respectful customer communication."
            />
          </FadeUp>

          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nbfcPageData.pillars.map((pillar, idx) => (
              <FadeUp key={pillar.title} delay={idx * 0.05}>
                <div className="h-full rounded-3xl border border-brand-border bg-brand-surface/55 p-6 hover:bg-white hover:shadow-card-hover transition-all duration-300">
                  <span className="w-10 h-10 rounded-xl bg-brand-emeraldSoft text-brand-emerald flex items-center justify-center mb-4">
                    <ShieldCheck className="w-5 h-5" />
                  </span>
                  <h3 className="text-lg font-heading font-bold text-brand-deep">{pillar.title}</h3>
                  <p className="mt-2 text-sm sm:text-base text-brand-body leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-surface border-t border-brand-border/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-brand-border p-6 sm:p-8 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <Info className="w-6 h-6 text-brand-coral shrink-0" />
              <h2 className="text-xl font-heading font-extrabold text-brand-deep">
                Responsible Lending &amp; Governance Notes
              </h2>
            </div>
            <ul className="space-y-3 text-sm sm:text-base text-brand-body">
              {nbfcPageData.governanceNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-brand-emerald shrink-0 mt-2" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
