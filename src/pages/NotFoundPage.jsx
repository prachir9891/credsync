import { ArrowLeft, Home } from 'lucide-react';
import SEO from '../components/ui/SEO';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" path="/404" />
      <section className="py-24 sm:py-32 bg-brand-surface min-h-[70vh] flex items-center">
        <div className="max-w-xl mx-auto px-4 text-center">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-coralSoft text-brand-coral mb-5">
            Error 404
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-brand-deep">
            Page Not Found
          </h1>
          <p className="mt-4 text-base text-brand-body leading-relaxed">
            The link you followed may have moved or is no longer available. Return to the homepage
            or explore our platform overview.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button to="/" variant="primary">
              <Home className="w-4 h-4" />
              Go to Homepage
            </Button>
            <Button to="/platform" variant="outline">
              <ArrowLeft className="w-4 h-4" />
              Platform Overview
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
