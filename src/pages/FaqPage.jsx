import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import Accordion from '../components/ui/Accordion';
import Button from '../components/ui/Button';
import { faqCategories } from '../data/faqData';
import { BRAND_NAME } from '../config/brand';

export default function FaqPage() {
  const [selectedCat, setSelectedCat] = useState('All');

  const visibleGroups =
    selectedCat === 'All'
      ? faqCategories
      : faqCategories.filter((g) => g.category === selectedCat);

  return (
    <>
      <SEO
        title="Frequently Asked Questions"
        description={`Find clear answers about ${BRAND_NAME} device registration, digital activation keys, EMI payment schedules, authorized device restrictions, and partner onboarding.`}
        path="/faq"
      />

      <PageHero
        eyebrow="Help & Clarity"
        title="Frequently Asked Questions"
        subtitle="Everything mobile retailers, distributors, and lending partners ask before deploying our smartphone financing platform."
        breadcrumbs={[{ label: 'FAQ' }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mb-10">
            <button
              type="button"
              onClick={() => setSelectedCat('All')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                selectedCat === 'All'
                  ? 'bg-brand-deep text-white'
                  : 'bg-brand-surface text-brand-body border border-brand-border hover:border-brand-emerald'
              }`}
            >
              All Topics
            </button>
            {faqCategories.map((g) => (
              <button
                key={g.category}
                type="button"
                onClick={() => setSelectedCat(g.category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                  selectedCat === g.category
                    ? 'bg-brand-deep text-white'
                    : 'bg-brand-surface text-brand-body border border-brand-border hover:border-brand-emerald'
                }`}
              >
                {g.category}
              </button>
            ))}
          </div>

          <div className="space-y-10">
            {visibleGroups.map((group) => (
              <div key={group.category}>
                <h2 className="text-xl font-heading font-extrabold text-brand-deep mb-4">
                  {group.category}
                </h2>
                <Accordion items={group.items} defaultOpenIndex={0} />
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl bg-brand-surface border border-brand-border p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-heading font-extrabold text-brand-deep">
                Still Have Questions About {BRAND_NAME}?
              </h3>
              <p className="text-sm text-brand-body mt-1">
                Reach out to our onboarding team for a tailored product demonstration.
              </p>
            </div>
            <Button to="/contact" variant="primary" className="shrink-0">
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
