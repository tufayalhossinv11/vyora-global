import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import SectionHeader from '../components/common/SectionHeader';
import { SUSTAINABILITY_PILLARS } from '../constants/company';

export default function SustainabilityPage() {
  return (
    <>
      <SEOHead
        title="Sustainability — Fashion With Responsibility"
        description="Vyora Global Ltd. promotes responsible apparel sourcing in Bangladesh through organic & recycled materials, ethical factory compliance, worker welfare, and green manufacturing."
      />

      {/* HERO */}
      <section className="relative pt-36 pb-24 lg:pt-44 lg:pb-28 bg-vyora-green-dark text-white overflow-hidden">
        <img
          src="/images/fabrics-swatch.jpg"
          alt="Sustainable textiles and organic fabrics"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-vyora-green-dark/95 via-vyora-green-dark/80 to-vyora-green-dark/55" />

        <div className="container-vyora relative z-10">
          <div className="max-w-3xl">
            <span className="eyebrow mb-4">Sustainability &amp; Ethics</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-extrabold uppercase leading-[1.04]">
              Fashion With
              <br />
              Responsibility.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
              Responsible sourcing is not a marketing slogan. We connect international buyers with
              lower-impact textiles and audited Bangladeshi manufacturing partners committed to
              people and planet.
            </p>
          </div>
        </div>
      </section>

      {/* 8 PILLARS GRID */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-vyora">
          <SectionHeader
            eyebrow="Our Sustainability Framework"
            title="Eight Pillars Of Responsible Sourcing"
            description="Practical, verifiable pathways to lower environmental footprint and safeguard worker welfare across your apparel supply chain."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUSTAINABILITY_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="rounded-card border border-vyora-border bg-vyora-ivory/50 p-6 hover:border-vyora-green transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-vyora-gold">
                    {pillar.number}
                  </span>
                  <Leaf className="w-4 h-4 text-vyora-green" />
                </div>
                <h3 className="font-display text-lg font-bold uppercase text-vyora-black">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm text-vyora-muted leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VERIFIED COMPLIANCE TRANSPARENCY */}
      <section className="bg-vyora-ivory py-20 border-t border-vyora-border">
        <div className="container-vyora">
          <div className="rounded-card border border-vyora-border bg-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-vyora-green">
                <ShieldCheck className="w-4 h-4" />
                Zero Greenwashing Policy
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-vyora-black">
                Verified Partner Documentation On Request
              </h2>
              <p className="text-sm sm:text-base text-vyora-muted leading-relaxed">
                We only reference genuine, authorized compliance audits and material transaction
                certificates (TC) held by our selected manufacturing partners. Tell us your
                brand&apos;s compliance matrix and we will match you with qualifying facilities.
              </p>
            </div>
            <Link to="/contact?type=buyer" className="btn-primary shrink-0">
              Discuss Sustainable Sourcing
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

