import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import ScrollToTop from './components/layout/ScrollToTop';

// Route-based code splitting for fast initial load
const HomePage = lazy(() => import('./pages/HomePage'));
const PlatformOverviewPage = lazy(() => import('./pages/PlatformOverviewPage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const DistributorSolutionsPage = lazy(() => import('./pages/DistributorSolutionsPage'));
const RetailerSolutionsPage = lazy(() => import('./pages/RetailerSolutionsPage'));
const NbfcSolutionsPage = lazy(() => import('./pages/NbfcSolutionsPage'));
const FeaturesPage = lazy(() => import('./pages/FeaturesPage'));
const MobileAppPage = lazy(() => import('./pages/MobileAppPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const BlogsPage = lazy(() => import('./pages/BlogsPage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BecomePartnerPage = lazy(() => import('./pages/BecomePartnerPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-full border-4 border-brand-emeraldSoft border-t-brand-emerald animate-spin" />
        <p className="text-xs font-semibold text-brand-muted">Loading workspace...</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <MainLayout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/platform" element={<PlatformOverviewPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/solutions/distributors" element={<DistributorSolutionsPage />} />
            <Route path="/solutions/retailers" element={<RetailerSolutionsPage />} />
            <Route path="/solutions/nbfc-lenders" element={<NbfcSolutionsPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/mobile-app" element={<MobileAppPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/resources" element={<BlogsPage />} />
            <Route path="/blog" element={<BlogsPage />} />
            <Route path="/resources/:slug" element={<BlogDetailPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/become-partner" element={<BecomePartnerPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
}
