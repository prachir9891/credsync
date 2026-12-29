import { Compass, Eye, ShieldCheck, Cpu, TrendingUp, Users, ArrowRight } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import { FadeUp } from '../components/animations/MotionPrimitives';
import { BRAND_NAME } from '../config/brand';

const values = [
  {
    title: 'Operational Clarity',
    desc: 'Software should simplify daily decisions for store owners, distributors, and finance teams rather than adding extra steps.',
    icon: Compass,
  },
  {
    title: 'Borrower Respect & Transparency',
    desc: 'Clear due-date reminders, transparent status notices, and uninterrupted emergency calling are non-negotiable principles.',
    icon: Users,
  },
  {
    title: 'Accountable Controls',
    desc: 'Role-based permissions and auditable action logs protect partners and customers equally.',
    icon: ShieldCheck,
  },
  {
    title: 'Dependable Engineering',
    desc: 'Focused performance across everyday Android devices and modern web browsers used in regional retail hubs.',
    icon: Cpu,
  },
];

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description={`Learn about ${BRAND_NAME}'s mission, product philosophy, and commitment to responsible smartphone financing technology.`}
        path="/about"
      />

      <PageHero
        eyebrow={`About ${BRAND_NAME}`}
        title="Building Technology for a Better Financing Experience"
        subtitle={`${BRAND_NAME} creates structured Mobile Device Management and EMI management software so smartphone retailers, distributors, and lending partners can work with confidence and clarity.`}
        breadcrumbs={[{ label: 'About Us' }]}
        actions={
          <Button to="/contact" variant="primary" size="lg">
            Connect with Our Team
            <ArrowRight className="w-4 h-4" />
          </Button>
        }
      />

      {/* Mission & Vision */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          <FadeUp>
            <div className="h-full rounded-3xl border border-brand-border bg-brand-surface p-7 sm:p-9">
              <span className="w-11 h-11 rounded-2xl bg-brand-emerald text-white flex items-center justify-center mb-5">
                <Compass className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-heading font-extrabold text-brand-deep">Our Mission</h2>
              <p className="mt-3 text-brand-body leading-relaxed">
                To equip mobile retail networks and lending institutions with practical, transparent
                technology that organizes installment schedules, simplifies digital key distribution,
                and encourages timely repayments without friction.
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div className="h-full rounded-3xl border border-brand-border bg-brand-deep text-white p-7 sm:p-9">
              <span className="w-11 h-11 rounded-2xl bg-brand-coral text-white flex items-center justify-center mb-5">
                <Eye className="w-5 h-5" />
              </span>
              <h2 className="text-2xl font-heading font-extrabold text-white">Our Vision</h2>
              <p className="mt-3 text-slate-200 leading-relaxed">
                A smartphone financing ecosystem where independent mobile shops, regional
                distributors, and institutional lenders collaborate on one unified platform—making
                device access broader for consumers and operations predictable for businesses.
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-24 bg-brand-surface border-y border-brand-border/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-extrabold text-brand-deep text-center mb-12">
            Core Values &amp; Product Philosophy
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl bg-white border border-brand-border p-6 shadow-sm"
                >
                  <span className="w-10 h-10 rounded-xl bg-brand-emeraldSoft text-brand-emerald flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-heading font-bold text-lg text-brand-deep">{val.title}</h3>
                  <p className="mt-2 text-sm text-brand-body leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach & Growth Strategy */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-brand-border p-6">
            <h3 className="font-heading font-bold text-lg text-brand-deep">Customer Commitment</h3>
            <p className="mt-2 text-sm text-brand-body leading-relaxed">
              We build interfaces with clear payment terms, helpful pre-due alerts, and responsive
              support workflows for every partner counter.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-border p-6">
            <h3 className="font-heading font-bold text-lg text-brand-deep">Technology Approach</h3>
            <p className="mt-2 text-sm text-brand-body leading-relaxed">
              Modular cloud services, clean role-based APIs, and responsive web/mobile tooling built
              for everyday reliability across varying network conditions.
            </p>
          </div>
          <div className="rounded-2xl border border-brand-border p-6">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-brand-emerald" />
              <h3 className="font-heading font-bold text-lg text-brand-deep">Future Growth Strategy</h3>
            </div>
            <p className="mt-2 text-sm text-brand-body leading-relaxed">
              Expanding ecosystem integrations for NBFC loan origination systems, deeper analytics,
              and streamlined partner onboarding across emerging retail markets.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
