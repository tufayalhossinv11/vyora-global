import { useState } from 'react';
import { Globe2 } from 'lucide-react';
import { GLOBAL_MARKETS } from '../../constants/company';

export default function WorldMarketsMap() {
  const [activeMarket, setActiveMarket] = useState(GLOBAL_MARKETS[2]); // Europe default

  return (
    <section className="bg-vyora-black text-white py-20 lg:py-28">
      <div className="container-vyora">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="eyebrow mb-3">Global Markets</span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold uppercase leading-[1.08]">
              From Bangladesh
              <br />
              To Global Markets.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/70 max-w-md leading-relaxed">
            Export-ready apparel programs engineered for international sizing standards, testing
            protocols, and port-to-port trade documentation across six global regions.
          </p>
        </div>

        {/* Interactive Stylized World Map */}
        <div className="relative rounded-card border border-white/12 bg-vyora-charcoal/80 p-5 sm:p-8 overflow-hidden">
          <div className="relative w-full aspect-[16/8.2] min-h-[260px]">
            <svg
              viewBox="0 0 100 52"
              className="w-full h-full"
              role="img"
              aria-label="Global export routes from Bangladesh to international markets"
            >
              {/* Subtle minimalist landmass grid silhouettes */}
              <g fill="#FFFFFF" fillOpacity="0.07" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="0.25">
                {/* North America */}
                <path d="M8,10 L27,9 L31,18 L24,25 L16,26 L12,20 Z" />
                {/* South America */}
                <path d="M23,29 L31,31 L29,45 L24,47 L21,36 Z" />
                {/* Europe & UK */}
                <path d="M44,10 L58,10 L59,19 L46,20 L43,15 Z" />
                {/* Africa */}
                <path d="M45,22 L57,23 L59,36 L52,44 L46,35 Z" />
                {/* Middle East & Asia */}
                <path d="M58,12 L86,12 L89,26 L75,31 L62,27 L58,20 Z" />
                {/* Australia */}
                <path d="M78,34 L89,35 L90,44 L80,44 Z" />
              </g>

              {/* Origin: Bangladesh (x=70, y=24) */}
              {GLOBAL_MARKETS.map((m) => {
                const mx = m.x;
                const my = m.y * 0.52;
                const isSelected = activeMarket.id === m.id;
                return (
                  <g key={m.id}>
                    <path
                      d={`M 70 24 Q ${(70 + mx) / 2} ${Math.min(24, my) - 7} ${mx} ${my}`}
                      fill="none"
                      stroke="#B99A5B"
                      strokeWidth={isSelected ? '0.65' : '0.3'}
                      strokeDasharray={isSelected ? 'none' : '1.2 1.2'}
                      opacity={isSelected ? '1' : '0.45'}
                    />
                    <g
                      onClick={() => setActiveMarket(m)}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <circle cx={mx} cy={my} r="2.8" fill="#B99A5B" fillOpacity="0.3" />
                      )}
                      <circle
                        cx={mx}
                        cy={my}
                        r={isSelected ? '1.45' : '1.0'}
                        fill={isSelected ? '#B99A5B' : '#FFFFFF'}
                      />
                    </g>
                  </g>
                );
              })}

              {/* Origin Dot: Dhaka / Bangladesh */}
              <circle cx="70" cy="24" r="2.6" fill="#3D5145" fillOpacity="0.5" />
              <circle cx="70" cy="24" r="1.4" fill="#B99A5B" stroke="#FFFFFF" strokeWidth="0.4" />
            </svg>
          </div>

          {/* Active Region Info Bar */}
          <div className="mt-6 pt-5 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-btn bg-vyora-gold/15 text-vyora-gold">
                <Globe2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-vyora-gold">
                  {activeMarket.name}
                </p>
                <p className="text-sm text-white/85 mt-0.5">{activeMarket.focus}</p>
              </div>
            </div>
            <span className="text-[11px] uppercase tracking-[0.18em] text-white/50">
              Origin: Dhaka &amp; Chattogram, Bangladesh
            </span>
          </div>
        </div>

        {/* Region Filter Strip */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {GLOBAL_MARKETS.map((m) => {
            const isSelected = activeMarket.id === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveMarket(m)}
                className={`rounded-btn py-3 px-3 text-xs font-semibold uppercase tracking-[0.14em] border transition-colors ${
                  isSelected
                    ? 'border-vyora-gold bg-vyora-gold text-vyora-black'
                    : 'border-white/15 bg-white/[0.03] text-white/75 hover:border-vyora-gold/60 hover:text-white'
                }`}
              >
                {m.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

