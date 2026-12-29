import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { HeroStagger } from '../animations/MotionPrimitives';

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbs = [],
  actions,
  rightSlot,
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-surface via-white to-white pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-brand-border/70">
      <div className="absolute inset-0 bg-grid-fintech opacity-60 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-brand-emerald/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-brand-coral/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-brand-muted mb-6">
            <Link to="/" className="hover:text-brand-emerald transition-colors">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-brand-muted/60" />
                {crumb.to && idx !== breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:text-brand-emerald transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-brand-deep font-medium">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className={`grid gap-10 items-center ${rightSlot ? 'lg:grid-cols-12' : ''}`}>
          <HeroStagger className={rightSlot ? 'lg:col-span-7' : 'max-w-3xl'}>
            {eyebrow && (
              <span
                data-hero-item
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-emeraldSoft text-brand-emerald border border-brand-emerald/20 mb-4"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-brand-coral" />
                {eyebrow}
              </span>
            )}
            <h1
              data-hero-item
              className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-brand-deep leading-[1.12]"
            >
              {title}
            </h1>
            {subtitle && (
              <p data-hero-item className="mt-5 text-base sm:text-lg text-brand-body leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
            {actions && (
              <div data-hero-item className="mt-7 flex flex-wrap items-center gap-3.5">
                {actions}
              </div>
            )}
          </HeroStagger>

          {rightSlot && <div className="lg:col-span-5">{rightSlot}</div>}
        </div>
      </div>
    </section>
  );
}
