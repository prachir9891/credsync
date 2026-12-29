import { useState, useMemo } from 'react';
import { Search, ArrowRight, CheckCircle2, Shield, BellRing, KeyRound } from 'lucide-react';
import SEO from '../components/ui/SEO';
import Button from '../components/ui/Button';
import WorkspacePreview from '../components/home/WorkspacePreview';
import { featureCategories } from '../data/platformData';
import { BRAND_NAME } from '../config/brand';

const categoryIcons = {
  'Device & Lifecycle Control': Shield,
  'Installment & Reminder Automation': BellRing,
  'Network, Keys & Governance': KeyRound,
};

export default function FeaturesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const allFeatures = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return featureCategories.flatMap((group) =>
      group.items
        .filter((item) => {
          const catMatch = selectedCategory === 'All' || group.category === selectedCategory;
          const queryMatch =
            !q ||
            item.name.toLowerCase().includes(q) ||
            item.detail.toLowerCase().includes(q) ||
            group.category.toLowerCase().includes(q);
          return catMatch && queryMatch;
        })
        .map((item) => ({ ...item, category: group.category }))
    );
  }, [selectedCategory, searchTerm]);

  return (
    <>
      <SEO
        title="Product Features"
        description={`Search and inspect every capability inside ${BRAND_NAME}'s EMI Locker App, Mobile Device Management, and automated payment reminder software.`}
        path="/features"
      />

      {/* 1. COMPACT EDITORIAL SPLIT HEADER WITH INSTANT SEARCH & FILTER */}
      <section className="bg-white border-b border-brand-border pt-12 pb-12 sm:pt-16 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-coralSoft text-brand-coral">
                Capability Matrix
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-brand-deep leading-[1.08]">
                Every Control Needed for Organized EMI Operations
              </h1>
              <p className="text-base sm:text-lg text-brand-body max-w-2xl">
                Filter our Mobile Device Management, digital key wallet, and reminder capabilities
                by operational domain or keyword.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-brand-surface border border-brand-border p-4 space-y-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-brand-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search features (e.g. QR, Key, Audit, Lock)..."
                    aria-label="Filter product features"
                    className="w-full rounded-xl border border-brand-border bg-white pl-10 pr-4 py-2.5 text-sm text-brand-deep focus:outline-none focus:border-brand-emerald"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('All')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      selectedCategory === 'All'
                        ? 'bg-brand-deep text-white'
                        : 'bg-white text-brand-body border border-brand-border hover:border-brand-emerald'
                    }`}
                  >
                    All ({featureCategories.reduce((acc, g) => acc + g.items.length, 0)})
                  </button>
                  {featureCategories.map((g) => (
                    <button
                      key={g.category}
                      type="button"
                      onClick={() => setSelectedCategory(g.category)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        selectedCategory === g.category
                          ? 'bg-brand-deep text-white'
                          : 'bg-white text-brand-body border border-brand-border hover:border-brand-emerald'
                      }`}
                    >
                      {g.category.split('&')[0].trim()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HAIRLINE ARCHITECTURAL FEATURE TABLE / MATRIX */}
      <section className="py-12 sm:py-16 bg-brand-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {allFeatures.length === 0 ? (
            <div className="rounded-3xl bg-white border border-brand-border p-10 text-center">
              <p className="font-heading font-bold text-lg text-brand-deep">
                No features match &ldquo;{searchTerm}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="mt-3 text-sm font-semibold text-brand-emerald hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="rounded-3xl bg-white border border-brand-border overflow-hidden shadow-sm">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0">
                {allFeatures.map((feat) => {
                  const CatIcon = categoryIcons[feat.category] || CheckCircle2;
                  const isConfigurable = feat.name.toLowerCase().includes('api');
                  return (
                    <div
                      key={feat.name}
                      className="p-6 sm:p-7 border-b border-brand-border md:odd:border-r lg:odd:border-r-0 lg:border-r lg:[&:nth-child(3n)]:border-r-0 hover:bg-brand-surface/60 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-emerald">
                            <CatIcon className="w-3.5 h-3.5" />
                            {feat.category}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              isConfigurable
                                ? 'bg-brand-coralSoft text-brand-coral'
                                : 'bg-brand-emeraldSoft text-brand-emerald'
                            }`}
                          >
                            {isConfigurable ? 'Enterprise Scoped' : 'Core'}
                          </span>
                        </div>
                        <h2 className="font-heading font-extrabold text-lg text-brand-deep">
                          {feat.name}
                        </h2>
                        <p className="mt-2 text-sm text-brand-body leading-relaxed">
                          {feat.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. EMBEDDED DEEP-TEAL WORKSPACE EXPLORER */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[32px] bg-brand-deep text-white p-6 sm:p-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Interactive Preview
                </span>
                <h2 className="mt-1 text-2xl sm:text-3xl font-heading font-extrabold text-white">
                  Experience the {BRAND_NAME} Workspace Screens
                </h2>
              </div>
              <Button to="/contact" variant="coral" size="sm" className="shrink-0">
                Book Feature Demo
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
            <WorkspacePreview />
          </div>
        </div>
      </section>
    </>
  );
}
