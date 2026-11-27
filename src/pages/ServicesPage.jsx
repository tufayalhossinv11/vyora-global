import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Factory,
  Gauge,
} from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import SectionHeader from '../components/common/SectionHeader';
import ProductionTracker from '../components/services/ProductionTracker';
import { ALL_SERVICES_DETAIL, HOW_WE_WORK_STEPS } from '../constants/services';
import { COMPANY_CONTACT } from '../constants/navigation';

export default function ServicesPage() {
  const sourcing = ALL_SERVICES_DETAIL[0];
  const dev = ALL_SERVICES_DETAIL[1];
  const fabrics = ALL_SERVICES_DETAIL[2];
  const factory = ALL_SERVICES_DETAIL[3];
  const sampling = ALL_SERVICES_DETAIL[4];
  const qc = ALL_SERVICES_DETAIL[5];
  const followup = ALL_SERVICES_DETAIL[6];
  const logistics = ALL_SERVICES_DETAIL[7];

  return (
    <>
      <SEOHead
        title="Apparel Sourcing & Export Services"
        description="End-to-end fashion sourcing services in Bangladesh: product development, fabric sourcing, factory allocation, sampling, quality control, production follow-up, and global export."
      />

      {/* SCREEN 01: SERVICES HERO */}
      <section className="relative pt-36 pb-24 lg:pt-44 lg:pb-28 bg-vyora-black text-white overflow-hidden">
        <img
          src="/images/quality-inspection.jpg"
          alt="Apparel sourcing and manufacturing services"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-vyora-black/95 via-vyora-black/80 to-vyora-black/50" />

        <div className="container-vyora relative z-10">
          <div className="max-w-3xl">
            <span className="eyebrow mb-4">What We Do</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-extrabold uppercase leading-[1.04]">
              From Concept
              <br />
              To Container.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
              Structured end-to-end apparel sourcing and export management built around transparent
              costing, multi-stage quality assurance, and reliable shipment schedules.
            </p>
          </div>
        </div>
      </section>

      {/* SCREEN 02: 8-PILLAR SERVICE OVERVIEW INDEX */}
      <section className="bg-vyora-ivory py-14 border-b border-vyora-border">
        <div className="container-vyora">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {ALL_SERVICES_DETAIL.map((srv) => (
              <a
                key={srv.id}
                href={`#${srv.id}`}
                className="rounded-card border border-vyora-border bg-white px-4 py-4 hover:border-vyora-gold transition-colors group"
              >
                <span className="font-display text-[11px] font-bold tracking-[0.2em] text-vyora-gold">
                  {srv.number}
                </span>
                <p className="mt-1 font-display text-xs sm:text-sm font-bold uppercase text-vyora-black group-hover:text-vyora-green">
                  {srv.title}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 03: PRODUCT SOURCING */}
      <section id="product-sourcing" className="bg-white py-20 lg:py-24">
        <div className="container-vyora grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-card overflow-hidden aspect-[16/11] bg-vyora-ivory">
              <img
                src="/images/who-we-are.jpg"
                alt="Product sourcing consultation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <span className="eyebrow">01 — {sourcing.title}</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-[1.08]">
              {sourcing.headline}
            </h2>
            <p className="text-sm sm:text-base text-vyora-muted leading-relaxed">
              {sourcing.description}
            </p>
            <ul className="space-y-2.5 pt-1">
              {sourcing.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm text-vyora-black">
                  <CheckCircle2 className="w-4 h-4 text-vyora-gold shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link to="/contact?type=buyer" className="btn-dark">
                Discuss Your Product
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 04: PRODUCT DEVELOPMENT & FABRIC/TRIMS + SAMPLING */}
      <section id="product-development" className="bg-vyora-ivory py-20 lg:py-24 border-y border-vyora-border">
        <div className="container-vyora space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
              <span className="eyebrow">02 — {dev.title}</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-[1.08]">
                {dev.headline}
              </h2>
              <p className="text-sm sm:text-base text-vyora-muted leading-relaxed">
                {dev.description}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {dev.steps.map((st, idx) => (
                  <div key={st} className="flex items-center gap-2">
                    <span className="rounded-btn bg-white border border-vyora-border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em]">
                      {st}
                    </span>
                    {idx < dev.steps.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-vyora-gold" />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="rounded-card overflow-hidden aspect-[16/11] bg-white">
                <img
                  src="/images/fabrics-swatch.jpg"
                  alt="Product development and textile swatches"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 03 Fabric & Trims + 05 Sampling Side-by-Side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div id="fabric-trims" className="rounded-card border border-vyora-border bg-white p-7 sm:p-8">
              <span className="eyebrow">03 — {fabrics.title}</span>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase text-vyora-black">
                {fabrics.headline}
              </h3>
              <p className="mt-3 text-sm text-vyora-muted leading-relaxed">{fabrics.description}</p>
              <ul className="mt-5 space-y-2">
                {fabrics.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-vyora-black">
                    <CheckCircle2 className="w-4 h-4 text-vyora-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div id="sampling" className="rounded-card border border-vyora-border bg-white p-7 sm:p-8">
              <span className="eyebrow">05 — {sampling.title}</span>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase text-vyora-black">
                {sampling.headline}
              </h3>
              <p className="mt-3 text-sm text-vyora-muted leading-relaxed">{sampling.description}</p>
              <ul className="mt-5 space-y-2">
                {sampling.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-vyora-black">
                    <CheckCircle2 className="w-4 h-4 text-vyora-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 05: FACTORY SELECTION */}
      <section id="factory-sourcing" className="bg-white py-20 lg:py-24">
        <div className="container-vyora">
          <SectionHeader
            eyebrow={`04 — ${factory.title}`}
            title={factory.headline}
            description={factory.description}
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {factory.pillars.map((pillar, i) => {
              const Icon = [Factory, ShieldCheck, Gauge][i];
              return (
                <div
                  key={pillar.title}
                  className="rounded-card border border-vyora-border bg-vyora-ivory/50 p-7"
                >
                  <div className="p-2.5 rounded-btn bg-white border border-vyora-border text-vyora-gold inline-flex mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase text-vyora-black">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-vyora-muted leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCREEN 06: QUALITY CONTROL */}
      <section id="quality-control" className="bg-vyora-green-dark text-white py-20 lg:py-28">
        <div className="container-vyora grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="eyebrow">06 — {qc.title}</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold uppercase leading-[1.06]">
              {qc.headline}
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">{qc.description}</p>

            <div className="pt-3 space-y-3">
              {qc.stages.map((st, idx) => (
                <div
                  key={st}
                  className="flex items-center gap-4 rounded-btn border border-white/12 bg-white/[0.04] px-4 py-3"
                >
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-vyora-gold">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-medium text-white">{st}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-card overflow-hidden aspect-[4/4.2] border border-white/15">
              <img
                src="/images/quality-inspection.jpg"
                alt="Quality control inspection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 07: PRODUCTION FOLLOW-UP (INTERACTIVE DASHBOARD) */}
      <section id="production-follow-up" className="bg-vyora-black text-white py-20 lg:py-28 border-t border-white/10">
        <div className="container-vyora grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="eyebrow">07 — {followup.title}</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase leading-[1.08]">
              {followup.headline}
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              {followup.description}
            </p>
            <p className="text-xs text-white/55 leading-relaxed">
              Click any milestone in the interactive tracker to inspect how Vyora Global reports
              floor progress to international buyers.
            </p>
          </div>
          <div className="lg:col-span-7">
            <ProductionTracker />
          </div>
        </div>
      </section>

      {/* SCREEN 08: EXPORT & LOGISTICS */}
      <section id="export-logistics" className="bg-white py-20 lg:py-24">
        <div className="container-vyora grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-card overflow-hidden aspect-[16/10] bg-vyora-ivory">
              <img
                src="/images/export-logistics.jpg"
                alt="Export container shipping from Bangladesh"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <span className="eyebrow">08 — {logistics.title}</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-[1.08]">
              {logistics.headline}
            </h2>
            <p className="text-sm sm:text-base text-vyora-muted leading-relaxed">
              {logistics.description}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
              {logistics.flow.map((item, idx) => (
                <div
                  key={item}
                  className="rounded-btn border border-vyora-border bg-vyora-ivory/60 px-3.5 py-3"
                >
                  <span className="text-[10px] font-bold tracking-[0.18em] text-vyora-gold">
                    0{idx + 1}
                  </span>
                  <p className="mt-0.5 text-xs font-bold uppercase tracking-[0.1em] text-vyora-black">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 09: COMPLETE PROCESS DIAGRAM */}
      <section className="bg-vyora-ivory py-16 lg:py-20 border-t border-vyora-border">
        <div className="container-vyora">
          <SectionHeader
            eyebrow="End-To-End Workflow"
            title="Complete Sourcing Process"
            className="mb-10"
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {HOW_WE_WORK_STEPS.map((st) => (
              <div key={st.step} className="rounded-card bg-white border border-vyora-border p-4">
                <span className="text-[11px] font-bold tracking-[0.18em] text-vyora-gold">
                  {st.step}
                </span>
                <p className="mt-1 font-display text-sm font-bold uppercase text-vyora-black">
                  {st.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICE CTA */}
      <section className="bg-vyora-black text-white py-20">
        <div className="container-vyora flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <span className="eyebrow mb-3">Ready To Source?</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase">
              Discuss Your Requirement.
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/contact?type=buyer" className="btn-primary">
              Get a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={COMPANY_CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="btn-outline-light"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

