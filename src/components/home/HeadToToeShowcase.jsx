import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { HEAD_TO_TOE_CATEGORIES } from '../../constants/products';

export default function HeadToToeShowcase() {
  const [active, setActive] = useState(HEAD_TO_TOE_CATEGORIES[4]); // Default highlight: DENIM

  return (
    <section className="relative bg-vyora-black text-white overflow-hidden py-20 lg:py-28">
      {/* Subtle Dynamic Ambient Backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 transition-all duration-700 scale-105"
        style={{ backgroundImage: `url(${active.image})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-vyora-black via-vyora-black/90 to-vyora-black/75" />

      <div className="container-vyora relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="eyebrow mb-3">Our World of Fashion</span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.02]">
              From Head
              <br />
              To Toe.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/70 max-w-md leading-relaxed">
            Hover or select any category to preview our multi-category sourcing breadth across
            apparel, denim, knitwear, woven tailoring, outerwear, and accessories.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Category Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-2 gap-3">
            {HEAD_TO_TOE_CATEGORIES.map((cat, idx) => {
              const isSelected = active.id === cat.id;
              return (
                <Link
                  key={cat.id}
                  to={`/products?category=${encodeURIComponent(cat.filter)}`}
                  onMouseEnter={() => setActive(cat)}
                  onFocus={() => setActive(cat)}
                  className={`group relative flex items-center justify-between rounded-card border px-4 py-4 sm:px-5 sm:py-5 transition-all duration-200 ${
                    isSelected
                      ? 'border-vyora-gold bg-white/10 text-white'
                      : 'border-white/12 bg-white/[0.03] text-white/80 hover:border-vyora-gold/60 hover:bg-white/[0.07]'
                  }`}
                >
                  <div>
                    <span className="block text-[10px] font-semibold tracking-[0.2em] text-vyora-gold mb-1">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-sm sm:text-base font-bold tracking-[0.06em] uppercase">
                      {cat.label}
                    </span>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isSelected
                        ? 'text-vyora-gold translate-x-0.5 -translate-y-0.5'
                        : 'text-white/40 group-hover:text-vyora-gold'
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Dynamic Editorial Preview Card */}
          <div className="lg:col-span-5">
            <div className="relative h-[400px] sm:h-[480px] lg:h-full min-h-[420px] rounded-card overflow-hidden border border-white/15 bg-vyora-charcoal">
              <img
                src={active.image}
                alt={active.label}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="eyebrow mb-2">Active Category</span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
                  {active.label}
                </h3>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">{active.subtitle}</p>
                <Link
                  to={`/products?category=${encodeURIComponent(active.filter)}`}
                  className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-vyora-gold hover:text-white transition-colors"
                >
                  Explore {active.label}
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

