import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import Accordion from '../components/ui/Accordion';
import SectionHeading from '../components/ui/SectionHeading';
import DeviceMockup3D from '../components/animations/DeviceMockup3D';
import { FadeUp } from '../components/animations/MotionPrimitives';
import { retailerPageData } from '../data/solutionsData';
import { BRAND_NAME } from '../config/brand';

export default function RetailerSolutionsPage() {
  return (
    <>
      <SEO
        title="Retailer Solutions"
        description={`${BRAND_NAME} empowers mobile stores with an intuitive EMI Locker App, customer payment tracking, and automated installment reminders.`}
        path="/solutions/retailers"
      />

      <PageHero
        eyebrow="For Mobile Retailers"
        title={retailerPageData.heading}
        subtitle={retailerPageData.subheading}
        breadcrumbs={[{ label: 'Solutions' }, { label: 'Retailer Solutions' }]}
        actions={
          <>
            <Button to="/become-partner" variant="primary" size="lg">
              Onboard Your Store
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button to="/mobile-app" variant="outline" size="lg">
              Explore Retailer App
            </Button>
          </>
        }
        rightSlot={<DeviceMockup3D variant="retailer" />}
      />

      {/* Expandable Feature Cards */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp>
            <SectionHeading
              eyebrow="Retailer Workflow"
              accent="coral"
              title="Every Counter Task Organized Clearly"
              subtitle="Expand each workflow card below to see how daily financed smartphone sales become simpler and faster."
            />
          </FadeUp>

          <div className="mt-10">
            <Accordion
              items={retailerPageData.workflowBenefits.map((b) => ({
                title: `${b.title} — ${b.summary}`,
                details: b.details,
              }))}
              defaultOpenIndex={0}
            />
          </div>
        </div>
      </section>

      {/* Retailer Onboarding Steps */}
      <section className="py-16 sm:py-20 bg-brand-surface border-t border-brand-border/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-brand-deep text-center mb-10">
            Retailer Onboarding Process
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {retailerPageData.retailerSteps.map((step, i) => (
              <div
                key={step}
                className="rounded-2xl bg-white border border-brand-border p-5 flex items-start gap-3.5 shadow-sm"
              >
                <span className="w-8 h-8 rounded-xl bg-brand-emerald text-white font-heading font-bold text-sm flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <p className="text-sm sm:text-base text-brand-deep leading-relaxed">{step}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center flex flex-wrap justify-center gap-3">
            <Button to="/contact" variant="primary" size="lg">
              Request Store Demo
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button to="/faq" variant="outline" size="lg">
              <CheckCircle2 className="w-4 h-4 text-brand-emerald" />
              Read Retailer FAQs
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
