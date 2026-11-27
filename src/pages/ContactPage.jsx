import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ShoppingBag,
  Factory,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import BuyerEnquiryForm from '../components/contact/BuyerEnquiryForm';
import SupplierPartnerForm from '../components/contact/SupplierPartnerForm';
import { COMPANY_CONTACT } from '../constants/navigation';

export default function ContactPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const typeParam = searchParams.get('type') === 'supplier' ? 'supplier' : 'buyer';
  const prefillCategory = searchParams.get('category') || '';
  const prefillProduct = searchParams.get('product') || '';

  const [activeRole, setActiveRole] = useState(typeParam);

  useEffect(() => {
    setActiveRole(searchParams.get('type') === 'supplier' ? 'supplier' : 'buyer');
  }, [searchParams]);

  const selectRole = (role) => {
    setActiveRole(role);
    const next = new URLSearchParams(searchParams);
    next.set('type', role);
    setSearchParams(next, { replace: true });
    const formEl = document.getElementById('enquiry-form-section');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SEOHead
        title="Contact & Request a Quote"
        description="Start an international buyer apparel sourcing enquiry or apply to join Vyora Global's verified Bangladesh manufacturing partner network."
      />

      {/* SCREEN 01: CONTACT HERO */}
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-24 bg-vyora-black text-white">
        <div className="container-vyora">
          <div className="max-w-2xl">
            <span className="eyebrow mb-4">Start The Conversation</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-extrabold uppercase leading-[1.04]">
              Let&apos;s Work
              <br />
              Together.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/75 leading-relaxed">
              Tell us what you&apos;re looking to source from Bangladesh — or partner your
              manufacturing facility with our international buyer desk.
            </p>
          </div>
        </div>
      </section>

      {/* SCREEN 02: BUYER / MANUFACTURER ROLE SELECTOR */}
      <section className="bg-vyora-ivory py-12 lg:py-16 border-b border-vyora-border">
        <div className="container-vyora">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
              type="button"
              onClick={() => selectRole('buyer')}
              className={`text-left rounded-card border-2 p-7 sm:p-8 transition-all ${
                activeRole === 'buyer'
                  ? 'border-vyora-gold bg-white shadow-editorial'
                  : 'border-vyora-border bg-white/70 hover:border-vyora-black/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-btn bg-vyora-black text-vyora-gold">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                {activeRole === 'buyer' && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-vyora-green">
                    <CheckCircle2 className="w-4 h-4" /> Selected
                  </span>
                )}
              </div>
              <h2 className="mt-5 font-display text-2xl font-extrabold uppercase text-vyora-black">
                I&apos;m A Buyer
              </h2>
              <p className="mt-2 text-sm text-vyora-muted leading-relaxed">
                I want to source apparel products from Bangladesh, request quotations, or submit a
                tech pack.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-vyora-gold">
                Start a Buyer Enquiry
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => selectRole('supplier')}
              className={`text-left rounded-card border-2 p-7 sm:p-8 transition-all ${
                activeRole === 'supplier'
                  ? 'border-vyora-gold bg-white shadow-editorial'
                  : 'border-vyora-border bg-white/70 hover:border-vyora-black/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-btn bg-vyora-green text-white">
                  <Factory className="w-5 h-5" />
                </div>
                {activeRole === 'supplier' && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-vyora-green">
                    <CheckCircle2 className="w-4 h-4" /> Selected
                  </span>
                )}
              </div>
              <h2 className="mt-5 font-display text-2xl font-extrabold uppercase text-vyora-black">
                I&apos;m A Manufacturer
              </h2>
              <p className="mt-2 text-sm text-vyora-muted leading-relaxed">
                Are you a garment manufacturer in Bangladesh? Partner with Vyora Global to connect
                with international buyers.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-vyora-gold">
                Become a Partner
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* SCREEN 03: ACTIVE FORM SECTION */}
      <section id="enquiry-form-section" className="bg-white py-16 lg:py-24 scroll-mt-24">
        <div className="container-vyora max-w-4xl">
          {activeRole === 'buyer' ? (
            <BuyerEnquiryForm
              prefillCategory={prefillCategory}
              prefillProduct={prefillProduct}
            />
          ) : (
            <SupplierPartnerForm />
          )}
        </div>
      </section>

      {/* SCREEN 04: CONTACT INFORMATION (3 COLUMNS) */}
      <section className="bg-vyora-ivory py-16 lg:py-20 border-t border-vyora-border">
        <div className="container-vyora">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-card border border-vyora-border bg-white p-7">
              <Mail className="w-5 h-5 text-vyora-gold mb-4" />
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-vyora-muted">
                Email
              </h3>
              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="mt-2 block font-display text-lg font-bold text-vyora-black hover:text-vyora-gold transition-colors"
              >
                {COMPANY_CONTACT.email}
              </a>
              <p className="mt-2 text-xs text-vyora-muted">
                For RFQs, tech packs &amp; commercial enquiries.
              </p>
            </div>

            <div className="rounded-card border border-vyora-border bg-white p-7">
              <MessageCircle className="w-5 h-5 text-vyora-gold mb-4" />
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-vyora-muted">
                WhatsApp Sourcing Desk
              </h3>
              <a
                href={COMPANY_CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block font-display text-lg font-bold text-vyora-black hover:text-vyora-gold transition-colors"
              >
                {COMPANY_CONTACT.whatsappDisplay}
              </a>
              <p className="mt-2 text-xs text-vyora-muted">
                Direct communication for international buyers.
              </p>
            </div>

            <div className="rounded-card border border-vyora-border bg-white p-7">
              <MapPin className="w-5 h-5 text-vyora-gold mb-4" />
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-vyora-muted">
                Dhaka Office
              </h3>
              <p className="mt-2 font-display text-lg font-bold text-vyora-black">
                {COMPANY_CONTACT.officeAddress}
              </p>
              <p className="mt-2 text-xs text-vyora-muted flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-vyora-gold shrink-0" />
                {COMPANY_CONTACT.businessHours}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 05: RESPONSE PROMISE */}
      <section className="bg-vyora-green text-white py-16 lg:py-20">
        <div className="container-vyora flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="eyebrow !text-vyora-gold mb-2">Service Commitment</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase">
              We&apos;ll Get Back To You.
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/80 max-w-xl">
              Every buyer enquiry is reviewed directly by our Dhaka merchandising team — typical
              initial response within {COMPANY_CONTACT.responsePromise}.
            </p>
          </div>
          <a
            href={COMPANY_CONTACT.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-primary shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* SCREEN 06: DHAKA LOCATION MAP */}
      <section className="bg-white py-16">
        <div className="container-vyora">
          <div className="rounded-card overflow-hidden border border-vyora-border bg-vyora-ivory">
            <iframe
              title="Vyora Global Ltd. Dhaka Bangladesh Location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=90.3950%2C23.7750%2C90.4350%2C23.8050&layer=mapnik&marker=23.7925%2C90.4078"
              className="w-full h-[340px] border-0 grayscale contrast-110"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

