import { Mail, Phone, Clock, ShieldCheck, MapPin } from 'lucide-react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import InquiryForm from '../components/ui/InquiryForm';
import { BRAND_NAME, brandConfig } from '../config/brand';

export default function ContactPage() {
  return (
    <>
      <SEO
        title="Contact Us & Request Demo"
        description={`Contact ${BRAND_NAME} to schedule a product demonstration, inquire about digital activation keys, or discuss smartphone financing solutions.`}
        path="/contact"
      />

      <PageHero
        eyebrow="Get in Touch"
        title="Schedule a Product Demo or Business Inquiry"
        subtitle={`Speak with the ${BRAND_NAME} team about deploying EMI Management Software across your mobile stores, distribution territory, or lending operations.`}
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
          {/* Contact Information Sidebar */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl bg-brand-surface border border-brand-border p-6 space-y-5">
              <h2 className="text-xl font-heading font-extrabold text-brand-deep">
                Business Inquiries
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-brand-emeraldSoft text-brand-emerald flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-brand-deep">Phone</p>
                    <a
                      href={`tel:${brandConfig.contact.phone}`}
                      className="text-brand-body hover:text-brand-emerald transition-colors font-medium"
                    >
                      {brandConfig.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-brand-emeraldSoft text-brand-emerald flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-brand-deep">Email</p>
                    <p className="text-brand-body break-all">{brandConfig.contact.email}</p>
                    <p className="text-xs text-brand-muted mt-0.5 break-all">
                      Support: {brandConfig.contact.supportEmail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-brand-coralSoft text-brand-coral flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-brand-deep">Business Hours</p>
                    <p className="text-brand-body">{brandConfig.contact.businessHours}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-xl bg-brand-surfaceAlt text-brand-deep flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-brand-deep">Office Details</p>
                    <p className="text-xs text-brand-muted leading-relaxed">
                      {brandConfig.contact.address} (update verified corporate details in{' '}
                      <code>src/config/brand.js</code> prior to production release).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-brand-deep text-white p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-300 font-semibold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                Demo Preparation
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                Share your estimated monthly device count and role (Distributor, Retailer, or NBFC)
                so our team can tailor your live demonstration.
              </p>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl bg-white border border-brand-border shadow-card p-6 sm:p-9">
              <h2 className="text-2xl font-heading font-extrabold text-brand-deep mb-2">
                Send Us Your Requirements
              </h2>
              <p className="text-sm text-brand-muted mb-7">
                Fields marked with * are required so we can route your inquiry accurately.
              </p>
              <InquiryForm endpoint="/api/contact-inquiries" submitLabel="Submit Inquiry" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
