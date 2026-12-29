import { Link } from 'react-router-dom';
import { Mail, Phone, Clock, ShieldCheck } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import { BRAND_NAME, brandConfig } from '../../config/brand';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-deep text-slate-200 border-t border-brand-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo size="md" showTagline={true} inverted={true} />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {BRAND_NAME} unifies EMI payment management, Mobile Device Management, and partner key
              allocation into one dependable platform for smartphone financing businesses.
            </p>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={`tel:${brandConfig.contact.phone}`}
                  className="hover:text-white transition-colors font-medium"
                >
                  {brandConfig.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-coral shrink-0" />
                <span>{brandConfig.contact.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{brandConfig.contact.businessHours}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Emergency calling preserved on managed devices</span>
              </div>
            </div>
          </div>

          {/* Platform Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/platform" className="hover:text-white transition-colors">
                  Platform Overview
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-white transition-colors">
                  Product Features
                </Link>
              </li>
              <li>
                <Link to="/mobile-app" className="hover:text-white transition-colors">
                  Mobile Application
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions Links */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/solutions/distributors" className="hover:text-white transition-colors">
                  Distributor Solutions
                </Link>
              </li>
              <li>
                <Link to="/solutions/retailers" className="hover:text-white transition-colors">
                  Retailer Solutions
                </Link>
              </li>
              <li>
                <Link to="/solutions/nbfc-lenders" className="hover:text-white transition-colors">
                  NBFC &amp; Lending Partners
                </Link>
              </li>
              <li>
                <Link to="/become-partner" className="hover:text-brand-coral transition-colors font-medium">
                  Become a Partner →
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-heading font-bold uppercase tracking-wider text-white">
              Company &amp; Resources
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-white transition-colors">
                  Blogs &amp; Resources
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Demo Inquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {BRAND_NAME}. All rights reserved. Smartphone Financing &amp; Digital Device Management.
          </p>
          <p>
            Product visuals show illustrative demonstration workflows, not live customer accounts.
          </p>
        </div>
      </div>
    </footer>
  );
}
