import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Layers,
  GitBranch,
  ShieldCheck,
  Smartphone,
  Building2,
  Store,
  Landmark,
} from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import Button from '../ui/Button';
import { brandConfig } from '../../config/brand';

const subIcons = {
  '/platform': Layers,
  '/how-it-works': GitBranch,
  '/features': ShieldCheck,
  '/mobile-app': Smartphone,
  '/solutions/distributors': Building2,
  '/solutions/retailers': Store,
  '/solutions/nbfc-lenders': Landmark,
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header ref={navRef} className="sticky top-0 z-50 pt-3 px-3 sm:px-6 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl border transition-all duration-200 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-brand-border shadow-card-hover'
            : 'bg-white/92 backdrop-blur-sm border-brand-border/80 shadow-card'
        }`}
      >
        <div className="px-4 sm:px-5 h-16 flex items-center justify-between gap-4">
          {/* Compact Left Logo */}
          <Link to="/" aria-label="Home" className="shrink-0 focus:outline-none">
            <BrandLogo size="sm" showTagline={false} />
          </Link>

          {/* Center Floating Pill Nav */}
          <nav
            className="hidden lg:flex items-center gap-0.5 bg-brand-surface border border-brand-border/80 rounded-xl p-1"
            aria-label="Primary"
          >
            {brandConfig.navigation.map((item) =>
              item.items ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenDropdown(openDropdown === item.label ? null : item.label)
                    }
                    aria-expanded={openDropdown === item.label}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      openDropdown === item.label
                        ? 'bg-white text-brand-emerald shadow-sm'
                        : 'text-brand-deep hover:text-brand-emerald hover:bg-white/70'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        openDropdown === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full pt-2.5 w-80">
                      <div className="rounded-2xl bg-white border border-brand-border shadow-card-hover p-2 space-y-1">
                        {item.items.map((sub) => {
                          const SubIcon = subIcons[sub.to] || Layers;
                          return (
                            <NavLink
                              key={sub.to}
                              to={sub.to}
                              className={({ isActive }) =>
                                `flex items-start gap-3 rounded-xl px-3.5 py-2.5 transition-colors ${
                                  isActive
                                    ? 'bg-brand-emeraldSoft text-brand-emerald'
                                    : 'hover:bg-brand-surface text-brand-deep'
                                }`
                              }
                            >
                              <span className="w-8 h-8 rounded-lg bg-brand-surfaceAlt text-brand-emerald flex items-center justify-center shrink-0 mt-0.5">
                                <SubIcon className="w-4 h-4" />
                              </span>
                              <div>
                                <div className="text-sm font-heading font-bold leading-snug">
                                  {sub.label}
                                </div>
                                <div className="text-xs text-brand-muted mt-0.5">{sub.desc}</div>
                              </div>
                            </NavLink>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      isActive
                        ? 'bg-white text-brand-emerald shadow-sm'
                        : 'text-brand-deep hover:text-brand-emerald hover:bg-white/70'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <NavLink
              to="/become-partner"
              className={({ isActive }) =>
                `text-xs font-bold px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'text-brand-emerald bg-brand-emeraldSoft/60'
                    : 'text-brand-deep hover:text-brand-emerald'
                }`
              }
            >
              Become a Partner
            </NavLink>
            <Button to="/contact" variant="secondary" size="sm" className="rounded-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-coral" />
              Schedule Demo
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-xl border border-brand-border bg-brand-surface text-brand-deep hover:bg-brand-surfaceAlt transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer inside Floating Bar */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-brand-border px-4 py-4 space-y-2 max-h-[75vh] overflow-y-auto">
            {brandConfig.navigation.map((item) =>
              item.items ? (
                <div
                  key={item.label}
                  className="rounded-xl border border-brand-border/70 bg-brand-surface/60"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                    }
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-heading font-bold text-brand-deep"
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileExpanded === item.label && (
                    <div className="px-3 pb-3 space-y-1">
                      {item.items.map((sub) => (
                        <NavLink
                          key={sub.to}
                          to={sub.to}
                          className={({ isActive }) =>
                            `block rounded-lg px-3 py-2 text-sm font-medium ${
                              isActive
                                ? 'bg-brand-emeraldSoft text-brand-emerald'
                                : 'text-brand-body hover:bg-white'
                            }`
                          }
                        >
                          {sub.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-xl text-sm font-heading font-bold ${
                      isActive
                        ? 'bg-brand-emeraldSoft text-brand-emerald'
                        : 'text-brand-deep hover:bg-brand-surface'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}

            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-brand-border">
              <Button to="/become-partner" variant="outline" className="w-full">
                Become a Partner
              </Button>
              <Button to="/contact" variant="secondary" className="w-full">
                Schedule Demo
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
