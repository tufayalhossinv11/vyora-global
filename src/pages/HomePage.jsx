import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Layers,
  ShieldCheck,
  Ship,
  Factory,
  ClipboardCheck,
  Truck,
  Sparkles,
  Leaf,
  Upload,
} from 'lucide-react';
import SEOHead from '../components/common/SEOHead';
import SectionHeader from '../components/common/SectionHeader';
import HeadToToeShowcase from '../components/home/HeadToToeShowcase';
import BangladeshMap from '../components/home/BangladeshMap';
import WorldMarketsMap from '../components/home/WorldMarketsMap';
import { TRUST_STRIP_ITEMS, WHY_VYORA_POINTS } from '../constants/company';
import { HOME_SERVICES, HOW_WE_WORK_STEPS } from '../constants/services';

const TRUST_ICONS = [Compass, Layers, ShieldCheck, Ship];
const SERVICE_ICONS = [Compass, Sparkles, Factory, ShieldCheck, ClipboardCheck, Truck];

const MAIN_CATEGORY_CARDS = [
  {
    title: 'Men',
    cta: "Explore Men's Collection",
    image: '/images/cat-men.jpg',
    to: '/products?category=Men',
  },
  {
    title: 'Women',
    cta: "Explore Women's Collection",
    image: '/images/cat-women.jpg',
    to: '/products?category=Women',
  },
  {
    title: 'Kids & Baby',
    cta: 'Explore Kids Collection',
    image: '/images/cat-kids.jpg',
    to: '/products?category=Kids',
  },
];

const SPECIALIZED_STRIP = ['Denim', 'Knit', 'Woven', 'Sweater', 'Activewear'];

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="Global Fashion Sourcing & Export Partner from Bangladesh"
        description="Vyora Global Ltd. connects international fashion buyers with vetted apparel manufacturing partners across Bangladesh — from product development and quality assurance to global export."
      />

      {/* SCREEN 01: FULL-SCREEN CINEMATIC HERO */}
      <section className="relative min-h-[820px] lg:min-h-[880px] flex items-center bg-vyora-black text-white overflow-hidden">
        <img
          src="/images/hero-main.jpg"
          alt="Vyora Global fashion sourcing from Bangladesh"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-vyora-black/90 via-vyora-black/60 to-vyora-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-vyora-black/80 via-transparent to-vyora-black/30" />

        <div className="container-vyora relative z-10 pt-28 pb-20 w-full">
          <div className="max-w-2xl">
            <span className="eyebrow mb-5">Global Fashion Sourcing From Bangladesh</span>
            <h1 className="font-display text-[42px] sm:text-6xl lg:text-[74px] font-extrabold uppercase leading-[1.03] tracking-[-0.025em] text-white">
              From Head To Toe.
              <br />
              From Bangladesh
              <br />
              <span className="text-vyora-gold">To The World.</span>
            </h1>
            <p className="mt-6 text-sm sm:text-base lg:text-lg text-white/80 max-w-xl leading-relaxed">
              We connect global fashion buyers with trusted manufacturing partners across
              Bangladesh — from product development and sampling to quality assurance and final
              shipment.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link to="/products" className="btn-primary">
                Explore Products
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact?type=buyer" className="btn-outline-light">
                Get a Quote
              </Link>
            </div>
          </div>

          <div className="mt-16 lg:mt-24 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-white/70">
              APPAREL &bull; SOURCING &bull; QUALITY &bull; EXPORT
            </p>
            <p className="text-xs text-white/60">
              Your Vision. Our Sourcing. Global Fashion.
            </p>
          </div>
        </div>
      </section>

      {/* SCREEN 02: TRUST STRIP */}
      <section className="bg-vyora-ivory border-b border-vyora-border">
        <div className="container-vyora py-10 lg:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_STRIP_ITEMS.map((item, index) => {
              const Icon = TRUST_ICONS[index];
              return (
                <div key={item.number} className="flex items-start gap-4">
                  <div className="p-2.5 rounded-card bg-white border border-vyora-border text-vyora-gold shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold tracking-[0.18em] text-vyora-gold">
                      {item.number}
                    </span>
                    <h3 className="font-display text-sm font-bold uppercase tracking-[0.06em] text-vyora-black mt-0.5">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-vyora-muted leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCREEN 03: WHO IS VYORA? */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-vyora">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-card overflow-hidden aspect-[4/4.6] bg-vyora-ivory">
                <img
                  src="/images/who-we-are.jpg"
                  alt="Vyora Global apparel sourcing atelier in Dhaka"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="eyebrow">Who We Are</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-extrabold uppercase leading-[1.06] text-vyora-black">
                Your Fashion.
                <br />
                Our Sourcing
                <br />
                Expertise.
              </h2>
              <p className="text-base text-vyora-muted leading-relaxed">
                Vyora Global Ltd. is a Bangladesh-based fashion sourcing and export company
                connecting international buyers with carefully selected manufacturing partners.
              </p>
              <p className="text-sm sm:text-base text-vyora-muted leading-relaxed">
                Built as a modern global sourcing partner — not a traditional garment buying house —
                we manage every stage from fabric sourcing, tech-pack translation, and fit sampling
                to inline quality control and seamless international export.
              </p>

              <div className="pt-2">
                <Link to="/about" className="btn-dark">
                  Discover Vyora
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 04: HEAD TO TOE (SIGNATURE SECTION) */}
      <HeadToToeShowcase />

      {/* SCREEN 05: PRODUCT CATEGORIES ("WHAT WE SOURCE") */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-vyora">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SectionHeader
              eyebrow="Product Portfolio"
              title="What We Source"
              description="Commercial-ready apparel programs across core wardrobe categories and specialized fabric constructions."
            />
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-vyora-black hover:text-vyora-gold transition-colors shrink-0"
            >
              View Full Catalogue
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MAIN_CATEGORY_CARDS.map((card) => (
              <Link
                key={card.title}
                to={card.to}
                className="group relative rounded-card overflow-hidden aspect-[4/5] bg-vyora-ivory block"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-white">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase">
                    {card.title}
                  </h3>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-vyora-gold group-hover:text-white transition-colors">
                    {card.cta}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Specialized Strip */}
          <div className="mt-8 rounded-card bg-vyora-ivory border border-vyora-border px-6 py-5 flex flex-wrap items-center justify-center gap-3 sm:gap-6">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-vyora-muted">
              Specialized:
            </span>
            {SPECIALIZED_STRIP.map((item, idx) => (
              <div key={item} className="flex items-center gap-3 sm:gap-6">
                <Link
                  to={`/products?category=${encodeURIComponent(item)}`}
                  className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-vyora-black hover:text-vyora-gold transition-colors"
                >
                  {item}
                </Link>
                {idx < SPECIALIZED_STRIP.length - 1 && (
                  <span className="text-vyora-border" aria-hidden="true">
                    |
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 06: OUR SERVICES ("FROM IDEA TO EXPORT") */}
      <section className="bg-vyora-green-dark text-white py-20 lg:py-28">
        <div className="container-vyora">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <SectionHeader
              dark
              eyebrow="Our Services"
              title="From Idea To Export."
              description="End-to-end technical merchandising, factory allocation, quality assurance, and export execution."
            />
            <Link to="/services" className="btn-outline-light shrink-0">
              All 8 Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HOME_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx];
              return (
                <Link
                  key={service.id}
                  to={`/services#${service.id}`}
                  className="group relative rounded-card border border-white/12 bg-white/[0.03] overflow-hidden p-7 flex flex-col justify-between min-h-[260px] transition-all duration-300 hover:border-vyora-gold"
                >
                  {/* Subtle hover background image */}
                  <img
                    src={service.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-display text-xs font-bold tracking-[0.2em] text-vyora-gold">
                      {service.number}
                    </span>
                    <div className="p-2 rounded-btn bg-white/5 text-vyora-gold">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="relative z-10 mt-8">
                    <h3 className="font-display text-xl font-bold uppercase text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-white/70 leading-relaxed">
                      {service.shortDesc}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-vyora-gold">
                      Explore Stage
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCREEN 07: HOW WE WORK */}
      <section className="bg-vyora-black text-white py-20 lg:py-24 border-t border-white/10">
        <div className="container-vyora">
          <SectionHeader
            dark
            eyebrow="How We Work"
            title="One Partner. One Clear Process."
            description="A disciplined 7-stage critical path that keeps sampling, bulk production, and export schedules predictable."
            className="mb-12"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
            {HOW_WE_WORK_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-card border border-white/12 bg-vyora-charcoal/70 p-5 flex flex-col justify-between hover:border-vyora-gold/60 transition-colors"
              >
                <div>
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-vyora-gold">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold uppercase text-white">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs text-white/65 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREEN 08: BANGLADESH SOURCING NETWORK */}
      <section id="sourcing-network" className="bg-white py-20 lg:py-28">
        <div className="container-vyora">
          <BangladeshMap />
        </div>
      </section>

      {/* SCREEN 09: QUALITY & CONTROL */}
      <section id="quality" className="bg-vyora-ivory py-20 lg:py-28 border-y border-vyora-border">
        <div className="container-vyora">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-card overflow-hidden aspect-[16/11] bg-vyora-charcoal shadow-editorial">
                <img
                  src="/images/quality-inspection.jpg"
                  alt="Garment quality inspection process"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="eyebrow">Quality &amp; Control</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold uppercase leading-[1.06] text-vyora-black">
                Quality Is Not A Checkpoint.
                <br />
                It&apos;s Our Process.
              </h2>
              <p className="text-sm sm:text-base text-vyora-muted leading-relaxed">
                Every order undergoes structured multi-point verification — catching fabric, fit,
                shade, and workmanship issues early so shipments pass final AQL inspection first
                time.
              </p>

              {/* 5-Stage Process Strip */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {['Fabric', 'Production', 'Inline', 'Final', 'Shipment'].map((stage, i) => (
                  <div key={stage} className="flex items-center gap-2">
                    <span className="rounded-btn bg-white border border-vyora-border px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-vyora-black">
                      {stage}
                    </span>
                    {i < 4 && <ArrowRight className="w-3.5 h-3.5 text-vyora-gold" />}
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link to="/services#quality-control" className="btn-dark">
                  Our Quality Approach
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/sustainability" className="btn-outline-dark">
                  <Leaf className="w-4 h-4 text-vyora-green" />
                  Sustainability
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 10: GLOBAL MARKETS */}
      <WorldMarketsMap />

      {/* SCREEN 11: WHY VYORA? */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-vyora">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <span className="eyebrow mb-3">Why Partner With Us</span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.02] text-vyora-black">
                Why
                <br />
                Vyora?
              </h2>
              <p className="mt-5 text-sm sm:text-base text-vyora-muted leading-relaxed">
                Designed around international buyer expectations: clarity, accountability, fabric
                fluency, and reliable delivery from Bangladesh.
              </p>
              <div className="mt-7">
                <Link to="/contact?type=buyer" className="btn-primary">
                  Start Your Order
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_VYORA_POINTS.map((point) => (
                <div
                  key={point.number}
                  className="rounded-card border border-vyora-border bg-vyora-ivory/50 p-6 hover:border-vyora-gold transition-colors"
                >
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-vyora-gold">
                    {point.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold uppercase text-vyora-black">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm text-vyora-muted leading-relaxed">{point.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SCREEN 12: FINAL CTA BANNER */}
      <section className="relative bg-vyora-black text-white py-24 lg:py-32 overflow-hidden">
        <img
          src="/images/export-logistics.jpg"
          alt="Global fashion export from Bangladesh"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-vyora-black/90 via-vyora-black/75 to-vyora-black/60" />

        <div className="container-vyora relative z-10 text-center max-w-3xl">
          <span className="eyebrow mb-4">Start Your Next Collection</span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.04]">
            Have A Product
            <br />
            In Mind?
          </h2>
          <p className="mt-5 text-sm sm:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
            Tell us what you want to make. Share your product requirements or tech pack and our
            Dhaka sourcing team will respond with next steps.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact?type=buyer" className="btn-primary">
              Start Your Order
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/contact?type=buyer#tech-pack" className="btn-outline-light">
              <Upload className="w-4 h-4" />
              Upload Tech Pack
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

