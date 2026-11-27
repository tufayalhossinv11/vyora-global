import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, FileCheck2, Building2, Award, Linkedin } from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import SectionHeader from '../components/common/SectionHeader';
import BangladeshMap from '../components/home/BangladeshMap';
import { CORE_VALUES, TEAM_MEMBERS } from '../constants/company';

const STORY_TIMELINE = [
  { step: '01', label: 'Vision', desc: 'Founded to bring modern fashion fluency and corporate transparency to Bangladesh apparel sourcing.' },
  { step: '02', label: 'Sourcing', desc: 'Built multi-category merchandising capability across Knit, Woven, Denim, Sweater, and Outerwear.' },
  { step: '03', label: 'Partners', desc: 'Curated a vetted network of specialized, compliant manufacturing partners across key export clusters.' },
  { step: '04', label: 'Global Expansion', desc: 'Serving international fashion brands and retailers across North America, Europe, UK, Middle East, Asia & Australia.' },
];

const CREDENTIALS = [
  {
    icon: Building2,
    title: 'Company Registration',
    status: 'Incorporated in Bangladesh',
    detail: 'Registered limited liability entity operating under Bangladesh corporate & export trade law.',
  },
  {
    icon: FileCheck2,
    title: 'Trade & Export Licensing',
    status: 'Export-Ready Documentation',
    detail: 'Trade License, Export Registration Certificate (ERC), and commercial LC/TT banking readiness.',
  },
  {
    icon: ShieldCheck,
    title: 'Partner Factory Compliance',
    status: 'Verified Upon Buyer Request',
    detail: 'Audit reports and compliance documentation from selected manufacturing partners shared under NDA.',
  },
  {
    icon: Award,
    title: 'Quality & Testing Standards',
    status: 'AQL 2.5 / International Lab Ready',
    detail: 'Structured inline & final inspections with third-party lab testing coordination (SGS, Intertek, BV).',
  },
];

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Vyora Global Ltd."
        description="Learn about Vyora Global Ltd. — a Bangladesh-based fashion sourcing and export partner connecting international buyers with trusted apparel manufacturers."
      />

      {/* SCREEN 01: ABOUT HERO */}
      <section className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 bg-vyora-black text-white overflow-hidden">
        <img
          src="/images/about-team.jpg"
          alt="Vyora Global sourcing studio"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-vyora-black/95 via-vyora-black/80 to-vyora-black/50" />

        <div className="container-vyora relative z-10">
          <div className="max-w-3xl">
            <span className="eyebrow mb-4">About Vyora</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[64px] font-extrabold uppercase leading-[1.04]">
              Connecting Fashion
              <br />
              With Opportunity.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/80 max-w-xl leading-relaxed">
              A Bangladesh-based fashion sourcing and export partner built for global buyers seeking
              product expertise, transparent manufacturing access, and dependable execution.
            </p>
          </div>
        </div>
      </section>

      {/* SCREEN 02: OUR STORY (2-COLUMN TIMELINE + NARRATIVE) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-vyora">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="eyebrow mb-2">Our Evolution</span>
              {STORY_TIMELINE.map((item, idx) => (
                <div
                  key={item.step}
                  className="relative pl-12 pb-6 last:pb-0 border-l border-vyora-border ml-3"
                >
                  <span className="absolute -left-[15px] top-0 w-7 h-7 rounded-full bg-vyora-black text-vyora-gold text-[11px] font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <h3 className="font-display text-base font-bold uppercase tracking-[0.06em] text-vyora-black">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-sm text-vyora-muted leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="eyebrow">Our Story</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase leading-[1.1] text-vyora-black">
                Built To Bridge Global Fashion Brands With Bangladesh&apos;s Best Craftsmanship.
              </h2>
              <p className="text-base text-vyora-muted leading-relaxed">
                Vyora Global Ltd. was established with a clear purpose: to elevate how international
                fashion buyers source apparel from Bangladesh. While Bangladesh is one of the
                world&apos;s strongest apparel manufacturing powerhouses, overseas brands often face
                fragmented communication, inconsistent quality oversight, and opaque vendor
                matching.
              </p>
              <p className="text-base text-vyora-muted leading-relaxed">
                We solve that gap by operating as your dedicated on-the-ground sourcing and
                merchandising office in Dhaka — combining fashion sensibility with rigorous
                production discipline. From head to toe, across Men&apos;s, Women&apos;s, and
                Kids&apos; collections, we align every order with the right specialized factory,
                fabric mill, and quality protocol.
              </p>
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-vyora-border">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-vyora-black">
                    10+
                  </p>
                  <p className="text-xs text-vyora-muted uppercase tracking-[0.1em] mt-1">
                    Apparel Categories
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-vyora-black">
                    6 Hubs
                  </p>
                  <p className="text-xs text-vyora-muted uppercase tracking-[0.1em] mt-1">
                    Bangladesh Clusters
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-vyora-black">
                    6-Stage
                  </p>
                  <p className="text-xs text-vyora-muted uppercase tracking-[0.1em] mt-1">
                    QC Verification
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 03: MISSION */}
      <section className="bg-vyora-ivory py-20 lg:py-28 border-y border-vyora-border">
        <div className="container-vyora">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <span className="eyebrow mb-4">Our Mission</span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold uppercase leading-[1.03] text-vyora-black">
                Making Global Sourcing From Bangladesh Simpler.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-lg text-vyora-muted leading-relaxed">
                We aim to make product sourcing, development, manufacturing coordination, and
                international export simpler, smarter, and more reliable for fashion businesses
                around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 04: VISION */}
      <section className="relative bg-vyora-black text-white py-24 lg:py-32 overflow-hidden">
        <img
          src="/images/export-logistics.jpg"
          alt="Global export vision"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-vyora-black/95 via-vyora-black/75 to-vyora-black/50" />
        <div className="container-vyora relative z-10">
          <span className="eyebrow mb-4">Our Vision</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.04] max-w-3xl">
            Building Trust.
            <br />
            Delivering Fashion.
            <br />
            <span className="text-vyora-gold">Globally.</span>
          </h2>
          <p className="mt-6 text-base text-white/75 max-w-xl leading-relaxed">
            To become a benchmark global fashion sourcing partner from Bangladesh — recognized for
            design understanding, ethical manufacturing partnerships, and consistent on-time
            delivery.
          </p>
        </div>
      </section>

      {/* SCREEN 05: CORE VALUES */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-vyora">
          <SectionHeader
            eyebrow="What Guides Us"
            title="Our Core Values"
            description="Six non-negotiable standards governing every buyer quotation, factory partnership, and shipment."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className="rounded-card border border-vyora-border bg-vyora-ivory/40 p-7 hover:border-vyora-gold transition-colors"
              >
                <span className="font-display text-xs font-bold tracking-[0.2em] text-vyora-gold">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold uppercase text-vyora-black">
                  {val.title}
                </h3>
                <p className="mt-2.5 text-sm text-vyora-muted leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 06: THE PEOPLE BEHIND THE PRODUCT */}
      <section className="bg-vyora-ivory py-20 lg:py-28 border-t border-vyora-border">
        <div className="container-vyora">
          <SectionHeader
            eyebrow="Leadership & Merchandising"
            title="The People Behind The Product."
            description="Experienced merchandising, technical QA, and export professionals dedicated to your supply chain in Dhaka."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="rounded-card border border-vyora-border bg-white p-6 flex flex-col justify-between shadow-editorial"
              >
                <div>
                  <div className="w-14 h-14 rounded-full bg-vyora-black text-vyora-gold font-display font-bold text-lg flex items-center justify-center mb-5">
                    {member.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <h3 className="font-display text-lg font-bold text-vyora-black">{member.name}</h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-vyora-gold mt-1">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm text-vyora-muted leading-relaxed">{member.bio}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-vyora-border/70">
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-vyora-black hover:text-vyora-gold transition-colors"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    LinkedIn
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 07: OUR SOURCING NETWORK */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-vyora">
          <SectionHeader
            eyebrow="Manufacturing Footprint"
            title="Our Sourcing Network"
            description="Strategically positioned across Bangladesh's specialized knit, woven, denim, sweater, and maritime export hubs."
            className="mb-12"
          />
          <BangladeshMap compact />
        </div>
      </section>

      {/* SCREEN 08: VERIFIED CREDENTIALS */}
      <section className="bg-vyora-ivory py-20 lg:py-24 border-t border-vyora-border">
        <div className="container-vyora">
          <SectionHeader
            eyebrow="Governance & Compliance"
            title="Verified Credentials"
            description="We publish only genuine, verifiable corporate credentials and partner compliance standards."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CREDENTIALS.map((cred) => {
              const Icon = cred.icon;
              return (
                <div
                  key={cred.title}
                  className="rounded-card border border-vyora-border bg-white p-6"
                >
                  <div className="p-2.5 rounded-btn bg-vyora-ivory text-vyora-gold inline-flex mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-base font-bold uppercase text-vyora-black">
                    {cred.title}
                  </h3>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-vyora-green">
                    {cred.status}
                  </p>
                  <p className="mt-3 text-xs text-vyora-muted leading-relaxed">{cred.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCREEN 09: ABOUT CTA */}
      <section className="bg-vyora-black text-white py-20 lg:py-24">
        <div className="container-vyora flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <span className="eyebrow mb-3">Partner With Us</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase">
              Let&apos;s Build Something Great.
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/contact?type=buyer" className="btn-primary">
              Work With Vyora
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact?type=supplier" className="btn-outline-light">
              Become a Manufacturing Partner
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

